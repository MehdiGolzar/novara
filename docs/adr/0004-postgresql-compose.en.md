# 0004 — Local PostgreSQL with Docker Compose

[فارسی](0004-postgresql-compose.md)

I0.1.9 implementation decision on 2027-01-01, accepted after independent review

## Context and version

Following [decision 0001](0001-project-workspace-and-runtime.en.md), developers need a reproducible database for connection and persistence tests. API and web run on the host. Compose runs only PostgreSQL. The official `postgres:17.12-bookworm` image pins the minor version and distribution. The [PostgreSQL release list](https://www.postgresql.org/support/versioning/) shows support for branch 17 through 2029-11-08. The [official image list](https://github.com/docker-library/official-images/blob/master/library/postgres) includes this tag. The tested image digest was `sha256:b05ed042e6779f57c6a9b67eb475035c254a7ac8b6dfb1280491aa5bd83da3b8`. The tag is fixed but rebuilding the base image can change the digest.

[Prisma ORM 7](https://www.prisma.io/docs/orm/v7/reference/supported-databases) lists version 17. [Prisma ORM 8](https://www.prisma.io/docs/orm/supported-databases) announces general PostgreSQL support. Branch 17 has an established data layout and documented support. Choose Prisma and test the actual NestJS driver connection in I0.3. This step tested PostgreSQL and psql alone.

## Execution and consequences

[Configuration](../../compose.yaml) uses one service on the default novara project network and the named volume `novara_postgres_data`. The path `/var/lib/postgresql/data` matches the [official branch 17 image](https://github.com/docker-library/postgres/blob/master/17/bookworm/Dockerfile) and its PGDATA and VOLUME. Publish only on local IPv4 `127.0.0.1`. [Docker port publishing](https://docs.docker.com/engine/network/port-publishing/) explains limitations before 28.0.0. Tests used Engine 29.7.2 and Compose 5.5.0. The container is unprivileged. Manual start and `restart: 'no'` prevent automatic startup with Docker. Health checks use psql over TCP and SELECT 1 to validate connection and credentials. Startup allowance is 15 seconds, interval 5 seconds. Initialization sets [SCRAM-SHA-256](https://www.postgresql.org/docs/17/auth-password.html) for TCP.

[Setup and troubleshooting](../backend.en.md) explains local settings and access limits. The first check failed because compose.yaml was absent. After implementation, default and custom settings, rejection of empty or missing passwords, storage path and API URL were checked. A separate temporary project and fresh volume isolated testing from future development data.

### Authentication correction

The first negative test succeeded with a wrong password over TCP inside the container. The default initdb loopback rule preceded the entrypoint's general rule. `POSTGRES_INITDB_ARGS: --auth-host=scram-sha-256` also set initial host rules to SCRAM. `POSTGRES_HOST_AUTH_METHOD` sets the general rule. These settings apply only at initialization. For an existing volume check pg_hba.conf rules and order with appropriate permission. Local socket access inside the container is separate from TCP testing.

### Runtime evidence

In isolated project `novara-i019-ad823505` with a new volume, checks confirmed healthy status, server 17.12, data path, psql TCP access to novara_dev, SELECT 1 returning 1, wrong password rejection with exit 2 and SCRAM for every host rule. Inspect, port and the host's PostgreSQL protocol response confirmed publication only on 127.0.0.1:5432. Authenticated access was tested inside the container.

A synthetic row was written to a dedicated on-disk table. After stop and up with force-recreate the container ID changed while volume and row persisted. Restart of the same container preserved health and row. Only the row and its empty dedicated table were removed. Both test containers stopped and volumes were retained. Avoid the first test volume `novara-i019-9f70e756_postgres_data` for development because its initial rules differ. The regular project is novara.

## Upgrade and rollback

For minor versions check security releases, compatibility and digest. After backup and restore testing, repeat installation, connectivity and persistence tests. Before support ends align major upgrades with driver version, storage path and migration guidance. Branch 18 changes the [official image](https://github.com/docker-library/docs/blob/master/postgres/README.md) layout. Never attach branch 17 data to another major version by changing the tag alone. Use tested migration to a separate volume with pg_upgrade or logical dump and restore. Retain the old version until recovery is confirmed.

Stop the service with stop, revert only this step's differences and regenerate CSVs from the reconciled registry. Keep volume and local settings. No business data migration is involved.
