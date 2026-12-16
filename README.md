# Pilot Flashcard Studio

An offline-first spaced-repetition (SM-2) flashcard app for pilots. It runs entirely in the browser: cards and progress are stored on the device, and nothing is uploaded.

Live web version: https://sundogmsg.github.io/Flashcard-App/

## Features

- Study by deck or tag with Again / Hard / Good / Easy grading and a "review everything before" date
- Build card sets on the device from PDF, Word (.docx) or text files
- Import cards from CSV or pasted text, or load a ready-made card pack (.json)
- Back up and merge progress between devices with a single file
- Installable to the Home Screen and works offline

## Card packs

Card packs are plain JSON files that you load from **Create and Import > Load a card pack**. Keep your own packs out of this repository: any file with `PRIVATE` in its name, and anything in a `private/` folder, is git-ignored.

## Third-party libraries

Vendored in `lib/`: [pdf.js](https://github.com/mozilla/pdf.js) (Apache 2.0) and [mammoth.js](https://github.com/mwilliamson/mammoth.js) (BSD 2-Clause). Their licences are in `lib/`.

## iOS app

The same `index.html` is wrapped as a native iOS app with [Capacitor](https://capacitorjs.com). The web version above is unchanged by this: GitHub Pages still serves the files in the repository root.

- `npm run sync` copies the web files into `www/` and updates the Xcode project in `ios/`.
- In the app, grading a card gives a small haptic tap and backups open the iOS share sheet (save to Files, AirDrop, Mail and so on). In a browser these are skipped.
- `.github/workflows/ios.yml` builds the app on a GitHub macOS runner. Every push compiles it unsigned as a check. Running the workflow by hand (Actions > iOS build > Run workflow) signs it and uploads it to TestFlight, using these repository secrets: `APPLE_TEAM_ID`, `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8`.
