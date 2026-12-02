# Naufal Farma Native

Android-first pharmacy POS built with React Native CLI, TypeScript, and native Gradle.

## Project status

This repository currently contains the native application foundation and navigation shell. SQLite persistence, CSV import/export, barcode scanning, sales, stock operations, reports, and backup/restore are planned modules and are not yet implemented.

## Architecture

- Android-only standalone application.
- React Native Community CLI and TypeScript.
- Native Gradle build; release bundle must run without Metro.
- Local-first data architecture with SQLite planned as the device database.
- CSV is the data exchange format.
- Lightweight dependency policy; APK size target is under 25 MB and must be measured.
- Legacy Capacitor repository remains untouched as a fallback.

## Development

- Node.js 20+
- JDK 17
- Android SDK / Android Studio
- `npm install`
- `npm run android`

The Android project scaffold is generated with React Native Community CLI by the current build workflow.
