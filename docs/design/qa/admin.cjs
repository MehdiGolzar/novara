const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const html=fs.readFileSync(path.join(__dirname,'../prototype/Novara-Integrated-5.4-R1.html'),'utf8');
const els={}, get=id=>els[id]??={value:'',innerHTML:'',textContent:'',focus(){}};
const ctx=vm.createContext({document:{getElementById:get},location:{hash:''},window:{scrollTo(){},addEventListener(){}},console,process,assert,ev:{preventDefault(){}}});
vm.runInContext(html.split('<script>')[1].split('</script>')[0],ctx);
vm.runInContext(`
const submit=v=>{el('field').value=v;authenticate(ev)},page=()=>el('root').innerHTML;
submit('123');assert.equal(phone,'');assert.ok(el('error').textContent);submit('۰۹۱۲۰۰۰۰۰۰۲');submit('000000');assert.equal(role,'');assert.match(el('error').textContent,/اشتباه/);console.log('PASS unknown phone and wrong code');
submit('۱۲۳۴۵۶');assert.equal(role,'عملیات');assert.equal(visible().length,6);assert.equal(match('desk').length,4);assert.doesNotMatch(page(),/سطوح دسترسی|۱۴۰۴۸۵|۱۴۰۴۸۴/);console.log('PASS operations queue and role navigation');
render('order-140482');assert.match(page(),/NV-01-01-01/);assert.match(page(),/۶٬۱۲۰٬۰۰۰/);console.log('PASS R7 order 140482');
go('orders'); el('q').value='۱۴۰۴۸۲';el('state').value='pack';update();assert.equal(match('orders').length,1);render('order-140482');render(from);assert.equal(search,'140482');assert.equal(filter,'pack');console.log('PASS Persian search, status and return');
for(const k of ['access','finance','order-140485','order-140484']){render(k);assert.match(page(),/دسترسی ندارید/);assert.doesNotMatch(page(),/۱۴۰۴۸۵|۱۴۰۴۸۴/)}
console.log('PASS restricted routes');
out();render('access');assert.match(page(),/شماره موبایل/);submit('09120000001');submit('123456');assert.ok(admin());assert.match(page(),/سطوح دسترسی/);console.log('PASS sign out and manager login');
go('desk');assert.equal(visible().length,8);assert.equal(match('desk').length,6);go('finance');assert.equal(match('finance').length,2);render('order-140485');assert.match(page(),/متوقف است/);console.log('PASS manager queue and payment hold');
`,ctx)


vm.runInContext(`go('catalog');assert.match(page(),/همهٔ محصولات فروشگاه/);assert.ok(publicItems().every(p=>p.variants.every(v=>v.limit>=1&&!('cost' in v))));console.log('PASS public catalog and limits')`,ctx);

vm.runInContext(`
globalThis.localStorage={setItem(k,v){JSON.parse(v)}};
el('productDialog').close=()=>{};
el('treeSearch').nextElementSibling={};
for(let i=-1;i<30;i++)el('node'+i).scrollIntoView=()=>{};
go('taxonomy');
assert.match(page(),/جست‌وجوی دسته/);
saveNode(-1,17,'ورزشی');
saveNode(-1,24,'توگوشی');
assert.equal(pathTitle(25),'فناوری / صوتی و تصویری / هدفون / ورزشی / توگوشی');
saveNode(17,25,'حلقه');
assert.equal(nodeById(17).parent,16);
saveNode(-1,24,'توگوشی');
assert.equal(nodes.length,26);
saveNode(17,2,'هدفون جدید');
assert.equal(pathTitle(25),'فناوری / هدفون جدید / ورزشی / توگوشی');
assert.equal(catalogItems.find(p=>p.id===1).category,pathTitle(17));
assert.ok(!canRemove(17));
assert.match(selectedLevels(25),/توگوشی/);
role='عملیات';go('taxonomy');assert.match(page(),/دسترسی ندارید/);
console.log('PASS nested categories, parent changes, duplicate and cycle checks, role guard');
`,ctx);

vm.runInContext(`
assert.ok(!modelFields().match(/name="label"[^>]+required/));
assert.ok(featureFields().includes('name=filterable'));
assert.ok(contentEditor({},'intro','intro','').includes('textarea'));
assert.ok(contentEditor({},'description','description','').includes('addStoryPhoto'));
assert.ok(publicItems().find(p=>p.id===1).introImages.length);
console.log('PASS content controls, optional label, feature flags and public images');
`,ctx)

vm.runInContext(`
role='مدیر';user='مدیر فروشگاه';
globalThis.FormData=class{constructor(v){this.v=v}get(k){return this.v[k]}has(k){return k in this.v}};
function advance(action,values={},id=140482){
 const o=orders.find(o=>o.id===id);
 changeOrder({preventDefault(){},submitter:{value:action},currentTarget:{address:o.address,agent:user,...values}},id,o.status)
}
advance('supply',{source0:1,source1:0,eta:'2'});
assert.equal(clientOrder(140482).status,'supply');
advance('pack',{source0:1,source1:0});
assert.equal(clientOrder(140482).status,'supply');
advance('pack',{source0:2,source1:0});
advance('ready',{source0:2,source1:0});
advance('sent');assert.equal(clientOrder(140482).status,'ready');
advance('sent',{tracking:'۱۲۳۴',carrier:'پست'});assert.equal(clientOrder(140482).tracking,'1234');
advance('done');assert.equal(clientOrder(140482).status,'done');
advance('sent',{},140485);assert.equal(clientOrder(140485).status,'wait');
assert.match(extraFields({}),/پیش‌نویس/);assert.match(modelFields(),/قیمت ویژه/);
console.log('PASS sourcing, readiness, tracking, delivery and payment hold');
`,ctx);

vm.runInContext(`
globalThis.localStorage={getItem(){return JSON.stringify(flow)},setItem(k,v){JSON.parse(v)}};
function resolve7(id,action,fields={}){
 const current=clientOrder(id);
 caseAction({preventDefault(){},submitter:{value:action},currentTarget:fields},id,current.status)
}
resolve7(140485,'follow',{ref:'X1'});
assert.equal(clientOrder(140485).status,'wait');
assert.ok(!detail(exampleWait).includes('چاپ برچسب'));
resolve7(140485,'success',{ref:'X1'});
assert.equal(clientOrder(140485).status,'wait');
resolve7(140485,'success',{ref:'X2'});
assert.equal(clientOrder(140485).status,'pack');
resolve7(140484,'advance');
assert.equal(clientOrder(140484).status,'receive');
resolve7(140484,'advance');
resolve7(140484,'failed',{ref:'F1',method:'gateway'});
assert.equal(clientOrder(140484).claim.stage,'failed');
resolve7(140484,'paid',{ref:'F2',method:'bank'});
assert.equal(clientOrder(140484).status,'refund');
resolve7(140484,'paid',{ref:'F2',method:'bank',verified:'on'});
resolve7(140484,'paid',{ref:'F3',method:'bank',verified:'on'});
assert.equal(clientOrder(140484).claim.ref,'F2');
assert.equal(clientOrder(140484).status,'returned');
assert.ok(customerRequest(140426,[0],'wrong color'));
assert.equal(clientOrder(140426).claim.amount,3360000);
resolve7(140426,'reject',{decision:'reason'});
assert.equal(clientOrder(140426).status,'done');
assert.ok(customerRequest(140483,null,'cancel')===false);
console.log('PASS payment hold, follow-up, rejection, partial return, failed retry, receipt verification and repeated submission');
`,ctx);
