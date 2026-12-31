# release-sandbox

A test copy of the [webdriverio/cddl](https://github.com/webdriverio/cddl) release flow.
`main` requires a PR, and no bot, token or GitHub App can push to it.

Two packages copy the cddl layout: `rs-cddl` (like `cddl`) and `rs-cddl2ts`
(like `cddl2ts`, it depends on `rs-cddl` with `workspace:*`). The repository
variable `NPM_DRY_RUN=true` makes the publish a `pnpm publish --dry-run`, and
the tag stands in for "the version is on npm". cddl does not set it.

## Release flow

1. Actions → **Prepare Release** → select `package` (one or `all`) and `releaseType`.
2. The workflow bumps `packages/<pkg>/package.json`, commits under your name on
   `release/<run number>`, opens the version PR, and starts **Test** on it.
   (A PR that `GITHUB_TOKEN` opens starts no workflow by itself.)
3. Review the PR. Squash merge it when `unit (24.x)` passes.
4. The merge starts **NPM Publish** on the merge commit. Its `approve` job waits
   for a reviewer of the `release` environment.
5. Click **Review deployments → Approve and deploy**.
6. For each package (`rs-cddl` first), the job makes the release notes, builds,
   tests, publishes, pushes the tag `<pkg>-v<version>`, and creates the GitHub release.

If a step fails, use **Re-run failed jobs**. Each step skips itself when it is already done.

## Settings this flow needs

| Setting | Where | Value |
|---|---|---|
| Ruleset "Main" | Settings → Rules | PR required, squash only, check `unit (24.x)`, no bypass for apps or bots |
| Actions can create PRs | Settings → Actions → General | "Allow GitHub Actions to create and approve pull requests" on |
| Environment `release` | Settings → Environments | Deployments from `main` only, required reviewers |
| Variable `NPM_DRY_RUN` | Settings → Secrets and variables → Actions | `true` (sandbox only) |
