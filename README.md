# Naufal Farma Native

Android-first pharmacy POS built with **React Native CLI** (no Expo runtime/tooling), TypeScript, native Gradle and a standalone JavaScript bundle.

- Local-first SQLite database; CSV import/export.
- Standalone APK must run without Metro.
- Lightweight dependency policy; measure APK size (target <25 MB, not assumed).
- Compact operational UI guided by Unslop (Damir Sokolovsky, CC BY 4.0).
- Legacy Capacitor repository remains untouched.

## Development
- Node.js 20+
- JDK 17
- Android SDK / Android Studio
- `npm install`
- `npm run android`

The Android native project is scaffolded with React Native Community CLI. No Expo CLI, Expo Router, Expo modules, EAS, or Expo Prebuild are used.
