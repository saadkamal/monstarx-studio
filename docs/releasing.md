# Releasing

A release is a version tag. Pushing the tag makes GitHub Actions build the Mac app, sign it, have Apple notarize it and upload it to a draft release. Publishing the draft is what makes installed apps update.

## How updates reach people

The app looks at the project's GitHub releases when it starts and every six hours (`src/main/updates`). What happens next depends on how the running build was signed:

| Build                      | When a new version is published                                                             |
| -------------------------- | ------------------------------------------------------------------------------------------- |
| Signed with a Developer ID | Downloads it in the background, then shows "Update ready". It installs on the next restart. |
| Unsigned                   | Shows "Update available" with a Download button that opens the release page.                |

macOS only lets an app replace itself with an update signed by the same developer. That is why an unsigned build can announce an update but not install one. An unsigned build has a second problem: macOS warns everyone who downloads it and makes them approve it in System Settings before it opens.

People can turn the automatic check off in Settings.

## One-time setup: Apple signing

You need a paid Apple Developer Program membership. An individual or a company account both work; the name on the account is the name macOS shows as the developer.

1. **Create the certificate.** In Xcode, open Settings → Accounts → Manage Certificates, click +, and choose **Developer ID Application**. You can also create it at developer.apple.com → Certificates.
2. **Export it.** In Keychain Access, find "Developer ID Application: …", right-click it, choose Export, and save a `.p12` file with a password.
3. **Create an app-specific password** for notarization at account.apple.com → Sign-In and Security → App-Specific Passwords.
4. **Find your Team ID** at developer.apple.com → Membership.
5. **Add five secrets** to the GitHub repository, under Settings → Secrets and variables → Actions:

| Secret                        | Value                                                                  |
| ----------------------------- | ---------------------------------------------------------------------- |
| `MAC_CERTIFICATE`             | The `.p12` file, base64-encoded: `base64 -i certificate.p12 \| pbcopy` |
| `MAC_CERTIFICATE_PASSWORD`    | The password you set when exporting it                                 |
| `APPLE_ID`                    | The Apple ID email of the developer account                            |
| `APPLE_APP_SPECIFIC_PASSWORD` | The app-specific password from step 3                                  |
| `APPLE_TEAM_ID`               | The Team ID from step 4                                                |

Until the secrets exist, the release workflow still runs and uploads an unsigned build, with a warning in its log.

## Cut a release

```bash
npm version patch        # or minor / major: updates package.json and creates the tag
git push --follow-tags
```

Then:

1. Wait for the **Release** workflow to finish. It refuses to build when the tag and the version in `package.json` disagree.
2. Open the draft release on GitHub. It holds the `.dmg` people download, and the `.zip` and `latest-mac.yml` the updater reads.
3. Write the release notes and click **Publish release**.

Installed apps find the new version at their next check.

## Build a signed app on your own Mac

With the Developer ID certificate in your keychain, electron-builder finds it by itself:

```bash
APPLE_ID=you@example.com \
APPLE_APP_SPECIFIC_PASSWORD=xxxx-xxxx-xxxx-xxxx \
APPLE_TEAM_ID=XXXXXXXXXX \
npm run dist:mac
```

Leave the three variables out to sign without notarizing. Check the result with:

```bash
codesign --verify --deep --strict --verbose=2 "dist/mac-arm64/MonstarX Studio.app"
spctl --assess --type execute --verbose "dist/mac-arm64/MonstarX Studio.app"
```

## Test the update flow without a release

`e2e/update.mjs` serves a pretend release from this computer and checks that a packaged build notices it:

```bash
npm run build && npx electron-builder --mac --dir
MXS_E2E_APP="dist/mac-arm64/MonstarX Studio.app/Contents/MacOS/MonstarX Studio" node e2e/update.mjs
```

The app reads updates from another address when `MONSTARX_STUDIO_UPDATE_FEED` is set, which is how the test works.
