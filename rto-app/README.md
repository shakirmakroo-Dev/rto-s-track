# RTO Kashmir S-Track 3D Reverse Simulator (Android)

Fully offline: Three.js, Tailwind CSS and fonts are bundled. Edit `src/index.html` to change the game.

## Easiest: build online (no installs)
1. Create a free GitHub account, make a new repository, upload ALL files in this folder (keep the `.github` folder).
2. Open the repo > Actions tab > "Build APK" > wait ~5 min.
3. Open the finished run > Artifacts > download `RTO-Kashmir-S-Track-apk`, unzip, install `app-debug.apk` on your phone (allow "install unknown apps").

## Or build on Windows
Install Node 20+, JDK 17 and Android Studio, then:
    npm install
    npm run sync
    cd android && gradlew assembleDebug
APK: android/app/build/outputs/apk/debug/app-debug.apk
