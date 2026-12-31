import ts from 'typescript';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

function sourceFiles(directory, optional = true) {
  let entries;
  try {
    entries = readdirSync(directory, { withFileTypes: true });
  } catch (error) {
    // Only the two top-level source trees may be absent during bootstrap.
    if (optional && error.code === 'ENOENT') return [];
    throw error;
  }
  return entries.flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return sourceFiles(path, false);
    return /\.[cm]?tsx?$/u.test(entry.name) ? [path] : [];
  });
}

function compilerOptions(root, app) {
  // Use the importing app's paths, inherited settings and module resolution mode.
  for (const path of [join(app, 'tsconfig.json'), join(root, 'tsconfig.base.json')]) {
    if (!ts.sys.fileExists(path)) continue;
    const parsed = ts.getParsedCommandLineOfConfigFile(
      path,
      {},
      {
        ...ts.sys,
        onUnRecoverableConfigFileDiagnostic: failConfig,
      },
    );
    // Our scanner selects files independently of include and exclude.
    for (const diagnostic of parsed.errors) {
      if (diagnostic.code !== 18003) failConfig(diagnostic);
    }
    return parsed.options;
  }
  return { moduleResolution: ts.ModuleResolutionKind.Bundler };
}

function failConfig(diagnostic) {
  throw new Error(ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'));
}

function resolveImport(root, source, specifier, options) {
  const resolved = ts.resolveModuleName(specifier, source, options, ts.sys).resolvedModule;
  if (resolved) return resolved.resolvedFileName;
  // Private workspace packages may not yet have exports or node_modules links.
  const workspace = /^@novara\/(api|web)(?:\/(.*))?$/u.exec(specifier);
  if (workspace) return join(root, 'apps', workspace[1], workspace[2] ?? '');
}

// The layer is the first component after the module name, including a terminal directory.
function moduleLayer(path) {
  return /^apps\/api\/src\/modules\/[^/]+\/([^/]+)(?:\/|$)/u.exec(path)?.[1];
}

function violationsFor(file, specifier, target) {
  const web = file.startsWith('apps/web/');
  const layer = moduleLayer(file);
  const targetLayer = moduleLayer(target);
  // Check literal package identities as well as alias destinations.
  const names = [specifier, target];
  const nest = names.some((name) => /(?:^|\/)@nestjs(?:\/|$)/u.test(name));
  const prisma = names.some((name) => /(?:^|\/)@?prisma(?:\/|$)/u.test(name));
  const database = names.some((name) =>
    /(?:^|\/)(?:database|db|persistence|repositories|repository)(?:[./]|$)/u.test(name),
  );
  const driver =
    /^(?:pg|postgres)(?:\/|$)/u.test(specifier) ||
    /(?:^|\/)node_modules\/(?:pg|postgres)\//u.test(target);
  // Shared infrastructure can live outside modules. Inside a module only its layer counts.
  const sharedInfrastructure = !targetLayer && /(?:^|\/)infrastructure(?:\/|$)/u.test(target);
  const infrastructure =
    targetLayer === 'infrastructure' || sharedInfrastructure || driver || prisma;
  const delivery = targetLayer === 'delivery';
  const failures = [];
  if (web && (/^apps\/api(?:\/|$)/u.test(target) || /^@novara\/api(?:\/|$)/u.test(specifier)))
    failures.push('web cannot import API implementation files');
  if (!web && (/^apps\/web(?:\/|$)/u.test(target) || /^@novara\/web(?:\/|$)/u.test(specifier)))
    failures.push('API cannot import web implementation files');
  if (web && prisma) failures.push('web cannot import Prisma packages');
  if (web && nest && names.some((name) => /dto|application/iu.test(name)))
    failures.push('web cannot import NestJS application DTOs');
  if (web && (database || driver)) failures.push('web cannot access database infrastructure');
  if (layer === 'domain') {
    if (nest) failures.push('domain cannot import NestJS');
    if (prisma) failures.push('domain cannot import Prisma');
    if (infrastructure && !prisma) failures.push('domain cannot import infrastructure');
    if (delivery) failures.push('domain cannot import delivery');
    if (targetLayer === 'application') failures.push('domain cannot import application services');
  }
  if (layer === 'application' && delivery) failures.push('application cannot import delivery');
  if (layer === 'application' && infrastructure)
    failures.push('application cannot depend on concrete infrastructure implementations');
  if (layer === 'delivery' && infrastructure)
    failures.push('delivery cannot import concrete infrastructure implementations');
  return failures;
}

function moduleLiteral(node) {
  if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) return node.moduleSpecifier;
  if (ts.isImportTypeNode(node) && ts.isLiteralTypeNode(node.argument))
    return node.argument.literal;
  if (ts.isExternalModuleReference(node)) return node.expression;
  if (ts.isCallExpression(node)) {
    const callee = node.expression;
    if (
      callee.kind === ts.SyntaxKind.ImportKeyword ||
      (ts.isIdentifier(callee) && callee.text === 'require')
    )
      return node.arguments[0];
  }
}

/** Check direct TypeScript imports and throw diagnostics with source lines for forbidden edges. */
export function checkImports(root = process.cwd()) {
  const absoluteRoot = resolve(root);
  const local = (path) => relative(absoluteRoot, path).split(sep).join('/');
  const errors = [];
  for (const name of ['api', 'web']) {
    const app = join(absoluteRoot, 'apps', name);
    const files = sourceFiles(join(app, 'src'));
    if (!files.length) continue;
    const options = compilerOptions(absoluteRoot, app);
    for (const source of files) {
      const tree = ts.createSourceFile(
        source,
        readFileSync(source, 'utf8'),
        ts.ScriptTarget.Latest,
        true,
      );
      function visit(node) {
        const literal = moduleLiteral(node);
        if (literal && ts.isStringLiteralLike(literal)) {
          const target = resolveImport(absoluteRoot, source, literal.text, options);
          for (const violation of violationsFor(
            local(source),
            literal.text,
            target ? local(target) : '',
          )) {
            const { line } = tree.getLineAndCharacterOfPosition(node.getStart());
            errors.push(
              local(source) + ':' + (line + 1) + ': ' + violation + ' (' + literal.text + ')',
            );
          }
        }
        ts.forEachChild(node, visit);
      }
      visit(tree);
    }
  }
  if (errors.length) throw new Error(errors.join('\n'));
  return errors;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    checkImports();
    console.log('Architecture boundaries passed.');
  } catch (error) {
    console.error(error instanceof Error ? error.message : 'Architecture boundary check failed.');
    process.exitCode = 1;
  }
}
