# Releasing

A release is a version tag. Pushing the tag makes GitHub Actions build the Mac app, sign it and have Apple notarize it, build the Windows app and sign it, and upload both to one draft release. Publishing the draft is what makes installed apps update.

Copies from the Mac App Store and the Microsoft Store are built and submitted separately; see [The app stores](#the-app-stores).

## How updates reach people

The app looks at the project's GitHub releases when it starts and every six hours (`src/main/updates`). What happens next depends on how the running build was signed:

| Build                           | When a new version is published                                                                        |
| ------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Mac, signed with a Developer ID | Downloads it in the background, then shows "Update ready". It installs on the next restart.            |
| Mac, unsigned                   | Shows "Update available" with a Download button that opens the release page.                           |
| Windows, signed or not          | Downloads the new installer in the background, then shows "Update ready". It runs on the next restart. |

macOS only lets an app replace itself with an update signed by the same developer. That is why an unsigned Mac build can announce an update but not install one. An unsigned build has a second problem: macOS warns everyone who downloads it and makes them approve it in System Settings before it opens.

Windows lets an unsigned app update itself. A signed one checks that each update is signed by the same publisher, and refuses it otherwise. Releases are signed as **Monstar Lab Pte Ltd** from 0.7.1 on, so every later release has to be too; the workflow fails rather than build an unsigned installer. Copies older than 0.7.1 are unsigned and update to a signed version like any other.

Signing puts the company's name on the installer. It does not end SmartScreen's warning at once: that goes away as more people download and run the signed files.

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

The installer is signed by **Azure Artifact Signing** (formerly Trusted Signing). Microsoft holds the key and renews the certificate, and electron-builder signs through it with the options in `electron-builder.signed.yml`. Nothing secret is stored in GitHub: for each run, GitHub vouches that it is this repository's release workflow, and Azure lets that run sign.

This is set up already. To do it again, for a fork or another company:

1. **The certificate.** In Azure, create an Artifact Signing account, pass the identity check of the company, and create a certificate profile of the type Public Trust. Put its names in `electron-builder.signed.yml`, with the certificate's common name as `publisherName`, and in the workflow's signature check.
2. **The GitHub environment.** Under Settings → Environments, create `release` and limit it to tags that match `v*`. Only release tags can sign then, not branches or pull requests.
3. **The identity.** In Microsoft Entra ID, register an app without a client secret. Under Certificates & secrets → Federated credentials, add one with the issuer `https://token.actions.githubusercontent.com`, the audience `api://AzureADTokenExchange`, and as its subject the repository's prefix followed by `:environment:release`. This prints the prefix:

   ```bash
   gh api repos/OWNER/REPO/actions/oidc/customization/sub --jq .sub_claim_prefix
   ```

4. **The permission.** On the certificate profile, under Access control (IAM), give that app the role **Artifact Signing Certificate Profile Signer**.
5. **The workflow.** Put the app's client ID and the tenant ID in the "Sign in to Azure" step of `.github/workflows/release.yml`. Neither is secret.

The Windows build carries Microsoft's C++ runtime for llama.cpp. `node scripts/vc-runtime.mjs` copies it from the Visual Studio installed on the build machine into `build/vcruntime`, for that machine's processor or the ones you name (`x64`, `arm64`); the workflow runs it before packaging. To build the installer yourself, unsigned, run it first, on Windows:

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
   - the Windows installer, `MonstarX-Studio-win-x64.exe`, which is also what the Windows updater downloads, with its block map and `latest.yml`;
   - the same for Windows on ARM: `MonstarX-Studio-win-arm64.exe`, its block map and `latest-arm64.yml`. `latest.yml` must not name this installer, because older copies take the first one it lists.

   The `.dmg` and the installer have the same names in every release, so [one link](https://github.com/saadkamal/monstarx-studio/releases/latest/download/MonstarX-Studio-mac-arm64.dmg) always downloads the newest Mac version and [another](https://github.com/saadkamal/monstarx-studio/releases/latest/download/MonstarX-Studio-win-x64.exe) the newest Windows version. One job uploads every file, so the release is never split into two drafts.
3. Write the release notes and click **Publish release**.

Installed apps find the new version at their next check.

## The app stores

MonstarX Studio is also built for the Mac App Store and the Microsoft Store. The listings, field by field, are in [store-listing.md](store-listing.md). A store copy differs from the copies on GitHub in a few ways, all of them required by the stores:

- **It ships its engine.** A store app may not download programs, so the engine goes inside the package. The Mac App Store copy carries the pinned MLX engine with a Python of its own (`scripts/bundle-mlx.mjs`), every module compiled ahead of time, as the signed bundle is read-only. The Microsoft Store package carries the pinned llama.cpp build (`scripts/bundle-llama.mjs`): Vulkan, which also runs on the processor when there is no graphics card. Neither installs another engine, so the few models that need an engine of their own, Inkling 2 today, are left out of the Mac App Store copy's list.
- **Its store updates it.** It never looks for updates on GitHub, and Settings say the store keeps it up to date.
- **On a Mac, it runs in Apple's sandbox.** It may read only its own container and what the user picks in an Open dialog, and it keeps a security-scoped bookmark of each pick so the choice holds after a restart (`src/main/sandbox.ts`). Its models folder is in its container unless the user picks another. `e2e/sandbox.mjs` runs it sandboxed to check that loading, the local API and sharing still work, and CI runs that on every push.
- **On Windows, Windows starts it at login.** Its package declares a startup task, off until the user turns it on in Settings, under Apps › Startup; the app's Settings open that page.

Both stores ask for a privacy policy ([PRIVACY.md](../PRIVACY.md)) and for a way to report what a model produced. Under each reply, **Report this reply** opens an email to support@monstarx.com, the address in `ABOUT.supportEmail` (`src/shared/about.ts`).

### Microsoft Store

The app is the product **9NPLVMKKNPCS** in the company's [Partner Center](https://partner.microsoft.com/dashboard) account, an MSIX app, with both names reserved: **MonstarX Studio: Local AI** for the listing and **MonstarX Studio** for the package (see [store-listing.md](store-listing.md#name)). Its identity, from **Product management › Product identity**, is in `electron-builder.msstore.yml`. Its Store page will be https://apps.microsoft.com/detail/9NPLVMKKNPCS.

To build the package, on Windows:

```bash
npm run dist:msstore
```

It runs `scripts/vc-runtime.mjs x64` and `scripts/bundle-llama.mjs win-x64`, then builds `dist/MonstarX-Studio-<version>-x64.appx`. CI builds the same package on every push, as the `windows-store-package` artifact, after running the app end to end with the llama.cpp it ships. The package is not signed: Microsoft signs it when the submission passes.

To submit, create a submission in Partner Center:

- **Packages:** upload the `.appx`.
- **Store listings:** paste the fields from [store-listing.md](store-listing.md#microsoft-store), and add the screenshots. The **Store screenshots** workflow, run by hand from the Actions tab, takes them on Windows with a real model (`e2e/store-screenshots.mjs`) and keeps them with the run.
- **Properties:** the category, the privacy policy URL, the support contact and the system requirements.
- **Product declarations:** declare that the app uses generative AI.
- **Age ratings:** fill in the questionnaire.
- **Notes for certification:** from store-listing.md.

Each new version needs a higher version number than the last submission, which `npm version` gives.

### Mac App Store

One-time setup, in the Apple Developer account of the team that signs the app (`5X6Q328GUD`):

1. **The app record.** In [App Store Connect](https://appstoreconnect.apple.com), under Apps, add a macOS app named **MonstarX Studio: Local AI**, with the bundle ID `com.monstarx.studio` and English (U.S.) as its primary language. If the bundle ID is not offered, register it first under Certificates, Identifiers & Profiles › Identifiers, as an explicit App ID.
2. **Two certificates.** Under Certificates, Identifiers & Profiles › Certificates, create a **Mac App Distribution** certificate and a **Mac Installer Distribution** certificate. Creating them revokes nothing. The Mac-only kind leaves the team's Apple Distribution certificates, which its other apps share, alone.
3. **The provisioning profile.** Under Profiles, create a **Mac App Store Connect** profile for `com.monstarx.studio` with the Mac App Distribution certificate. Download it and save it as `build/mas.provisionprofile`, which git ignores. Make it readable by everyone (`chmod 644 build/mas.provisionprofile`): it is copied into the app with its permissions, and App Store Connect refuses a package with files only their owner can read.

An App Store Connect API key with Admin access does all three through the API, and so did on 2026-12-12; a Developer key may not.

To build, on a Mac:

```bash
npm run dist:mas
```

It runs `scripts/bundle-mlx.mjs`, then builds the app into `dist/mas-arm64`, signs it with the Mac App Distribution certificate and the sandbox entitlements in `build/entitlements.mas*.plist`, and wraps it in `dist/mas-arm64/MonstarX-Studio-<version>-mas.pkg`, signed with the installer certificate. An afterPack step (`scripts/store-pack.mjs`) first takes out what agents run on, as the stores do not allow an app to run commands, and makes every file readable by everyone: the store installs the app as root, and App Store Connect refuses a package with files only their owner can read (ITMS-90255). Certificates that are not in the keychain can be given as files: `CSC_LINK` and `CSC_KEY_PASSWORD` for the Mac App Distribution certificate, and `CSC_INSTALLER_LINK` and `CSC_INSTALLER_KEY_PASSWORD` for the installer one.

Before uploading, run the sandbox test against an unsigned build of the same code:

```bash
npx electron-builder --mac mas --arm64 --config e2e/electron-builder.sandbox.yml
MXS_E2E_MODEL=/path/to/small-mlx-model node e2e/sandbox.mjs
```

Upload the `.pkg` with Apple's [Transporter](https://apps.apple.com/app/transporter/id1450874784) app, or through the App Store Connect API's build uploads (`/v1/buildUploads`), which need no Xcode; version 0.4.0 went up that way. Once App Store Connect has processed it, add it to a new version of the app, fill in the listing from [store-listing.md](store-listing.md#mac-app-store) with the screenshots, App Privacy, the age rating and the notes for App Review, and submit it for review.

Each upload needs a version Apple has not seen, which `npm version` gives.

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
