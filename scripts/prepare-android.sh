#!/usr/bin/env bash
set -euo pipefail
rm -rf .rn-scaffold
npx --yes @react-native-community/cli@20 init NaufalFarmaNative --version 0.81.5 --package-name com.wryoualdi.naufalfarma --directory .rn-scaffold --skip-install
cp -R .rn-scaffold/android ./android
cp .rn-scaffold/gradle.properties ./gradle.properties
cp .rn-scaffold/settings.gradle ./settings.gradle
cp .rn-scaffold/build.gradle ./build.gradle
cp .rn-scaffold/gradlew ./gradlew
cp .rn-scaffold/gradlew.bat ./gradlew.bat
cp -R .rn-scaffold/gradle ./gradle
chmod +x ./gradlew
rm -rf .rn-scaffold
