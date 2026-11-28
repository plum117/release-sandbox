# release-sandbox

A test project to learn how a release workflow pushes a version commit to a
protected `main` branch. It copies the release flow of
[webdriverio/cddl](https://github.com/webdriverio/cddl), but it does not
publish to npm (`npm.publish: false` in `.release-it.json`).

## The problem

`release-it` changes `package.json` and `CHANGELOG.md`, makes a commit and a
tag, and pushes them to `main`. When `main` requires pull requests, the push
from `GITHUB_TOKEN` (`github-actions[bot]`) is refused. You cannot add
`GITHUB_TOKEN` to a ruleset bypass list in a safe way: each workflow on each
branch has that token.

## The solution: four parts

| Part | Where | What it does |
|---|---|---|
| 1. Ruleset "Main" | Settings → Rules → Rulesets | Requires a PR and the `unit` check on `main`. Blocks force push and deletion. |
| 2. GitHub App | Your profile → Settings → Developer settings → GitHub Apps | A dedicated identity for the release. It has **Contents: Read and write** only. |
| 3. Bypass actor | Ruleset "Main" → Bypass list | The app can push directly to `main` (mode **Always**). Nothing else can. |
| 4. Environment `release` | Settings → Environments | Keeps the app key. Only runs dispatched from `main` can read it. |

During a release (`.github/workflows/release.yml`):

1. `actions/create-github-app-token` uses the app key to get a token that is
   valid for 1 hour, for this repository only.
2. `actions/checkout` saves that token in the git credentials.
3. `release-it` pushes the commit and the tag with the app token. The ruleset
   lets the push go through because the app is a bypass actor.
4. `release-it` creates the GitHub release with `GITHUB_TOKEN`. A release is
   not a push to `main`, so the ruleset does not apply.

## Setup

1. Create the GitHub App:
   - Profile → Settings → Developer settings → GitHub Apps → New GitHub App.
   - Homepage URL: this repository URL. Webhook: clear **Active**.
   - Repository permissions: **Contents: Read and write**. No other permission.
   - Where can this app be installed: **Only on this account**.
   - After you create it, copy the **Client ID** and generate a private key
     (a `.pem` file is downloaded).
   - Install App → only select repository `release-sandbox`.
2. Put the app values in the `release` environment:
   ```sh
   gh variable set RELEASE_APP_CLIENT_ID --env release -R plum117/release-sandbox --body "<client id>"
   gh secret set RELEASE_APP_PRIVATE_KEY --env release -R plum117/release-sandbox < path/to/key.pem
   ```
   Then delete the `.pem` file from your disk.
3. Ruleset "Main" → Bypass list → Add bypass → select the app → mode **Always**.

## Tests to do

| Test | Expected result |
|---|---|
| `git push origin main` with a local commit | Refused: changes must be made through a pull request. |
| Open a PR, wait for `unit`, squash merge | Merged. |
| Run "Release" from `main` before setup step 3 | `git push` fails in the Release step. |
| Run "Release" from `main` after setup | Commit `chore: release v0.0.1` and tag `v0.0.1` on `main`, plus a GitHub release. |
| Run "Release" from a different branch | The job stops: the `release` environment only accepts `main`. |
