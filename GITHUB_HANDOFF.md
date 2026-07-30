# GitHub bootstrap handoff

Status: bootstrap complete with temporary public visibility
Target owner: `3mmaruto`
Target repository: `qidmu-web`
Target visibility: private
Current visibility: public (founder-authorized temporary exception)

## Temporary visibility exception

On 2026-07-30, GitHub recognized the connected account as `3mmaruto` but
offered only **Public** visibility because private-repository services are
restricted on this account under GitHub trade controls.

The founder then explicitly created `3mmaruto/qidmu-web` as a public repository
and authorized the initial bootstrap to continue. This is a temporary exception
to the private-repository decision, not a change to the target architecture.

Required follow-up:

1. Convert the repository to **Private** as soon as GitHub enables that option.
2. Until then, assume every pushed source file is publicly readable.
3. Do not enable Pages or any deployment workflow.

## Bootstrap result

- Complete local history pushed to `origin/main`.
- Local `main` tracks `origin/main`.
- GitHub Actions CI completed successfully.
- GitHub Pages remains disabled.
- Squash merge is available and merged head branches are deleted automatically.
- `main` is protected from force-push and deletion without requiring pull
  requests, reviews, or status checks from the solo founder.
- No GitHub Pages, Sites, Cloudflare, GCP, or other deployment was created.

## Decisions

- Remote: `https://github.com/3mmaruto/qidmu-web.git`
- Description:
  `QIDMU company platform — identity, narrative, systems, docs, and launch infrastructure.`
- Default branch: `main`
- Preserve the complete local Git history.
- Create the remote empty: no generated README, license, or `.gitignore`.
- Do not enable GitHub Pages.
- Do not deploy Sites, Cloudflare, GCP, or any public target.
- After a QIDMU GitHub organization exists, transfer the repository to
  `weareqidmu/qidmu-web` if that organization name is owned and approved.

## Validation before creation

1. Read `PROJECT_STATE.md`, `ARCHITECTURE.md`, `LAUNCH_STRATEGY.md`, and
   `DIGITAL_PRESENCE.md`.
2. Confirm `git status -sb` is clean or that every intended change belongs to
   this QIDMU cycle.
3. Confirm the current branch is `main` and inspect recent history.
4. Run `npm run lint` and `npm run build`.
5. Check tracked and staged files for credentials, tokens, private keys,
   `.env` files, and other secrets without printing secret values.
6. Confirm through the GitHub connector that the authenticated account is
   `3mmaruto` and that `3mmaruto/qidmu-web` does not already exist.

## Remote bootstrap

1. Create `3mmaruto/qidmu-web` as a private, empty repository. The founder
   approved a temporary public exception on 2026-07-30 because GitHub did not
   offer private repositories for the account.
2. If GitHub requests OTP, 2FA, or credential confirmation, stop safely and ask
   the founder to complete it. Never request a secret in chat.
3. Add exactly one local remote:

   ```text
   origin = https://github.com/3mmaruto/qidmu-web.git
   ```

4. Verify the URL before pushing.
5. Push local `main` and set upstream tracking.
6. Verify that remote `main` points to the expected local commit.
7. Verify the CI workflow started and that no Pages deployment exists.

This initial bootstrap goes directly to `main`; do not create a pull request for
it. Future changes should normally use focused branches and pull requests.

## Repository settings after the first push

- Prefer squash merge.
- Delete merged branches.
- Prevent force-push and deletion of `main` where available.
- Do not create a rule that blocks the solo founder from normal operation.
- Keep deployment out of CI during stealth.

## Required report

Return:

- repository URL
- pushed commit SHA
- remote visibility
- lint and build result
- CI run status
- confirmation that Pages is disabled
- any remaining founder-only action
