# Git workflow

Run commands from the repository root. Review changes and stage explicit paths so local artifacts and unrelated work do not enter a commit.

```bash
git status --short
git diff --check
git diff -- README.md docs/
git add -- README.md docs/
git diff --cached --stat
git commit -m "docs: organize project documentation"
git push origin HEAD
```

Use a `codex/` prefix for new implementation branches. Open a pull request against `main` for review when appropriate. Run checks suitable for the change; documentation-only moves need reference checks, while application changes need the relevant source, regression, and build checks.

The active main-branch ruleset blocks force pushes and branch deletion. Normal authorized pushes remain available; pull requests and status checks are not currently required by that ruleset. Never use a force push to work around a rejected update.

Hostinger's existing integration deploys changes to `main`. Treat a push to that branch as a release action and verify the deployment separately. A successful Git push alone does not establish that a deployment succeeded.

## Hostinger-only deployment

`vercel.json` sets `git.deploymentEnabled` to `false` for every branch and silences Vercel GitHub comments. This uses [Vercel's supported Git configuration](https://vercel.com/docs/project-configuration/git-configuration). Hostinger's existing Git integration is independent of this file and remains active. Existing failed Vercel checks are historical and are not rewritten by this setting.

The retired Vercel configuration previously declared `/api/commerce/worker` at `17 3 * * *` and `/api/ebooks/worker` at `22 3 * * *`. Those declarations were removed because Vercel is not the production host. This change does not provision or verify a Hostinger scheduler; configure an authenticated scheduler separately if those worker endpoints require periodic execution. Storage integrations using `@vercel/blob` are separate from Vercel application hosting and remain in place.
