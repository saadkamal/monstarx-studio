# Releasing

A release is a version tag. Pushing the tag makes GitHub Actions build the Mac app, sign it and have Apple notarize it, build the Windows app and sign it, and upload both to one draft release. Publishing the draft is what makes installed apps update.

## How updates reach people

The app looks at the project's GitHub releases when it starts and every six hours (`src/main/updates`). What happens next depends on how the running build was signed:

| Build                           | When a new version is published                                                                        |
| ------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Mac, signed with a Developer ID | Downloads it in the background, then shows "Update ready". It installs on the next restart.            |
| Mac, unsigned                   | Shows "Update available" with a Download button that opens the release page.                           |
| Windows, signed or not          | Downloads the new installer in the background, then shows "Update ready". It runs on the next restart. |

macOS only lets an app replace itself with an update signed by the same developer. That is why an unsigned Mac build can announce an update but not install one. An unsigned build has a second problem: macOS warns everyone who downloads it and makes them approve it in System Settings before it opens.

Windows lets an unsigned app update itself. A signed one checks that each update is signed by the same publisher. An unsigned installer has the same second problem as on a Mac: SmartScreen warns before it runs, until enough people have run that exact file.

People can turn the automatic check off in Settings.

## One-time setup: Apple signing

You need a paid Apple Developer Program membership. An individual or a company account both work; the name on the account is the name macOS shows as the developer.

1. **Create the certificate.** In Xcode, open Settings → Accounts → Manage Certificates, click +, and choose **Developer ID Application**. You can also create it at developer.apple.com → Certificates.
2. **Export it.** In Keychain Access, find "Developer ID Application: …", right-click it, choose Export, and save a `.p12` file with a password.
3. **Create a notarization key.** In App Store Connect, open Users and Access → Integrations → App Store Connect API → Team Keys, and generate a key with Developer access. Download the `.p8` file, which Apple offers only once, and note the key ID and the issuer ID shown on that page.
4. **Add five secrets** to the GitHub repository, under Settings → Secrets and variables → Actions:

| Secret                     | Value                                                                  |
| -------------------------- | ---------------------------------------------------------------------- |
| `MAC_CERTIFICATE`          | The `.p12` file, base64-encoded: `base64 -i certificate.p12 \| pbcopy` |
| `MAC_CERTIFICATE_PASSWORD` | The password you set when exporting it                                 |
| `APPLE_API_KEY`            | The contents of the `.p8` file                                         |
| `APPLE_API_KEY_ID`         | The key ID                                                             |
| `APPLE_API_ISSUER`         | The issuer ID                                                          |

Until the secrets exist, the release workflow still runs and uploads an unsigned build, with a warning in its log.

## One-time setup: Windows signing

A Windows installer is signed with a code-signing certificate. Since 2023 the private key of a new certificate has to live in hardware or a cloud service, so it cannot be exported as a file. There are two ways to sign in CI:

- **Azure Artifact Signing** (formerly Trusted Signing): Microsoft holds the key, and electron-builder signs through it with `win.azureSignOptions`. It needs an Azure account and an identity check of the company.
- **A certificate in a cloud key store** from a certificate authority, used through its signing tool.

An older certificate that can still be exported as `.pfx` works through two secrets:

| Secret                     | Value                           |
| -------------------------- | ------------------------------- |
| `WIN_CERTIFICATE`          | The `.pfx` file, base64-encoded |
| `WIN_CERTIFICATE_PASSWORD` | Its password                    |

Without a certificate the workflow builds an unsigned installer, with a warning in its log.

The Windows build carries Microsoft's C++ runtime for llama.cpp. `node scripts/vc-runtime.mjs` copies it from the Visual Studio installed on the build machine into `build/vcruntime`; the workflow runs it before packaging. To build the installer yourself, run it first, on Windows:

```bash
npm run build
node scripts/vc-runtime.mjs
npx electron-builder --win
```

## Cut a release

```bash
npm version patch        # or minor / major: updates package.json and creates the tag
git push --follow-tags
```

Then:

1. Wait for the **Release** workflow to finish. It refuses to build when the tag and the version in `package.json` disagree.
2. Open the draft release on GitHub. It holds:
   - the `.dmg` people download, and the `.zip` and `latest-mac.yml` the Mac updater reads;
   - the Windows installer, `MonstarX-Studio-win-x64.exe`, which is also what the Windows updater downloads, with its block map and `latest.yml`.

   The `.dmg` and the installer have the same names in every release, so [one link](https://github.com/saadkamal/monstarx-studio/releases/latest/download/MonstarX-Studio-mac-arm64.dmg) always downloads the newest Mac version and [another](https://github.com/saadkamal/monstarx-studio/releases/latest/download/MonstarX-Studio-win-x64.exe) the newest Windows version. One job uploads every file, so the release is never split into two drafts.
3. Write the release notes and click **Publish release**.

Installed apps find the new version at their next check.

## Build a signed app on your own Mac

With the Developer ID certificate in your keychain, electron-builder finds it by itself. Point it at the notarization key as well:

```bash
APPLE_API_KEY="$HOME/keys/AuthKey_XXXXXXXXXX.p8" \
APPLE_API_KEY_ID=XXXXXXXXXX \
APPLE_API_ISSUER=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx \
npm run dist:mac
```

Leave the three variables out to sign without notarizing. A certificate that is not in the keychain can be given as a file instead, with `CSC_LINK=certificate.p12` and `CSC_KEY_PASSWORD`. Check the result with:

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
