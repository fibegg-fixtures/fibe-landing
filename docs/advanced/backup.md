---
title: Data Backup
description: Export and import workspace resources on Enterprise, and back up or restore a complete Community or Enterprise installation.
slug: /advanced/backup
sidebar_position: 14
image: /img/og/advanced-backup.png
keywords: [backup, restore, data transfer, SQLite, PostgreSQL, installation]
---

Fibe separates **workspace resource transfers** (Enterprise-only JSONL export/import for a Personal or Team workspace) from **full installation backups** (performed by the operator while the installation is stopped).

## Export and import workspace resources

:::info[Enterprise]
**Profile → Data Backup** is Enterprise-only. Community installations back up and restore the entire `/data` directory or Docker volume instead (see [Back up a Community installation](#back-up-a-community-installation)).
:::

Select the Personal or Team workspace first. Data Backup transfers workspace resource definitions; it is not a full installation backup and does not capture container volumes or files on Hosts.

### Export selected resources

1. Open **Profile → Data Backup** and select the **Export** tab.
2. Choose the resource families to include: ENV packs, Repositories, Hosts, Specs, Agents, Playgrounds, Templates, Secrets, and webhook endpoints.
3. Optionally check **Email me when finished** and click **Start export**.
4. Track progress on the **History** tab and click **Download archive** once completed (or download completed exports directly in **Fibe Agents → Settings → Backup and restore**). Finished exports remain downloadable for 24 hours.

When a worker restarts, History can briefly show no resource name. The next progress update names the resource the worker is processing.

The archive uses a bounded JSONL transfer format. Secret Vault values are never exported—Secret entries carry names and descriptions only. Exports omit user profile and session records, API keys, Audit Logs, Host container data, and external Git or registry contents.

<figure className="screenshot">
  <img src="/img/screens/enterprise/transfer.jpg" alt="Data Backup history with a completed export and a Download archive button" loading="lazy" />
  <figcaption>Profile → Data Backup → History: download a completed export.</figcaption>
</figure>

### Import an archive

1. Open **Profile → Data Backup** and select the **Import** tab.
2. Choose the resource families to import and select the archive file. Check the maximum upload size shown under **Archive**. Workspace archive imports accept up to **50 MiB** per upload and **5,000** records per import.
3. Choose a conflict strategy: **Skip existing resources** leaves matching destination records unchanged; **Merge existing resources** updates matching records where supported.
4. Click **Start import** and monitor progress on the **History** tab. An active transfer can be cancelled, and a completed import that reports itself rollbackable offers **Rollback import** in History.

Rollback keeps resources that have changed since import or are still in use. Review the warnings before retrying. After a successful retry, History keeps the earlier warnings and clears the active error.

Imported Secrets contain metadata with no secret value—enter usable values in **Secret Vault** before running workloads that depend on them. Imported resources stay bound to the selected workspace and never transfer authority from the source workspace.

If an imported Playground lacks a repair policy, Fibe creates one using the importing member’s authority in the destination workspace. Check the Host and credentials before the first **Rollout**. Once the Playground is running, inspect `docker.playguard` in [Debug](/operate/automatic-recovery/) to verify that Playguard can repair it. A later policy change or a recorded check can affect whether the import can be rolled back.

When you import Team Agents created from a preset, check **History** for warnings about missing preset inputs. Open each affected Agent and re-enter the listed ENV or MCP setting before starting it. If you merged into an existing Agent, check the value already saved in the destination.

### Logical workspace transfer CLI (Enterprise)

For operator-driven moves of a Personal or Team workspace between Enterprise installations—including optional encrypted secrets, access rules, and cross-workspace remapping—use the `fibe-enterprise operator transfer` CLI:

- **Export:** `fibe-enterprise operator transfer export` writes an encrypted archive (up to **256 MiB**) paired with a separate 32-byte key file. Add `--include-access` to include workspace membership/access definitions or `--include-secrets` to include encrypted Secret Vault values when both operators intend to migrate secrets.
- **Import:** `fibe-enterprise operator transfer import` runs as a **dry run by default** so you can inspect conflicts and `--mappings` before passing `--apply`. Imports execute as tracked Enterprise **Tasks**. Imported Playground definitions arrive in `imported_definition` state rather than auto-starting on Hosts—verify Host bindings and secrets, then bring them live with `fibe pg rollout`.

## Back up a Community installation

Fibe Community stores its SQLite database, installation identity, encryption keys, SSH state, and local files (`/data/files/blobs`) in a single `/data` directory or Docker volume (default `fibe-community-data`). Community uses built-in local storage only and does not use S3.

Always take a complete stopped backup before upgrading images:

1. Stop the Fibe container so no process holds `/data/installation.lock` or writes to SQLite:

   ```sh
   docker compose stop fibe
   docker compose ps fibe   # confirm the fibe service has exited
   ```

2. Archive the entire `/data` directory (or Docker volume) in one consistent snapshot, keeping the SQLite database, any WAL files, installation identity, encryption keys, and `/data/files/blobs` together:

   ```sh
   docker compose run --rm --entrypoint sh fibe -c 'tar -czf - -C /data .' > fibe-community-backup-$(date -u +%Y%m%d).tar.gz
   ```

3. Start the service again (`docker compose start fibe`).

To roll back an upgrade, stop `fibe`, restore the complete pre-upgrade `/data` backup preserving file permissions and ownership, and start the previous image. Changing to an older image alone does not reverse forward schema migrations.

## Back up an Enterprise installation

Fibe Enterprise stores state across PostgreSQL, S3-compatible object storage (`FIBE_S3_URL` / `FIBE_S3_URL_FILE`), the persistent installation identity directory (`/installation/identity`), and—when using bundled private Gitea—both Gitea volumes (`gitea-data` and `gitea-credential`).

1. Stop all Fibe roles (`api` and `worker`) and stop writes to bundled `gitea` if enabled.
2. Export the PostgreSQL database using PostgreSQL's own dump or snapshot tools, back up the matching S3 bucket, and archive both `gitea-data` and `gitea-credential` together at the same stopped point.
3. Preserve the installation identity directory, encryption keys, and private service input files alongside the database, S3, and Gitea backups.

To restore or roll back, import the PostgreSQL export, restore the matching S3 snapshot and paired Gitea volumes, and start Fibe with the original installation identity, keys, and service inputs before restarting the target image. A missing or mismatched Gitea database paired with a retained `gitea-credential` admin token intentionally blocks Gitea startup so a lost volume never silently becomes a fresh provider.

## Data outside the control plane

On both editions, Host workload containers and Docker volumes, external Git repositories, and container registries live outside Fibe's control-plane storage. Back those systems up separately according to their own retention policies.

## Related

- [Self-hosted operation](/concepts/self-hosted/): installation layout, upgrades, and operator responsibilities.
- [Hosts](/concepts/hosts/): workload machines and their persistent volumes.
- [Secret Vault & Job ENV](/advanced/secrets/) (Enterprise): re-entering secret values omitted from workspace exports.
