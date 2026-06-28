# KaizenPayApp

A React Native mobile app for personal finance — credit score tracking, messaging, and profile management.

## Features

- **Onboarding** — Welcome flow with illustration
- **Login** — Phone, name, and email registration with validation
- **Home** — Credit score gauge, quick actions, score history chart, and credit factors
- **Messages** — Searchable message list with grouped conversations
- **Profile** — User settings, security toggles, notifications, and logout

## Tech Stack

- React Native 0.86
- TypeScript
- React Navigation (native stack + bottom tabs)
- react-native-svg
- react-native-safe-area-context

## Project Structure

```
src/
├── assets/images/     # App images and icons
├── components/        # Reusable UI components
├── navigation/        # Root navigator and tab bar
├── screens/           # Screen UI (tsx) + logic hooks (ts)
│   ├── onboarding/
│   ├── login/
│   ├── home/
│   ├── messages/
│   └── profile/
├── theme/             # Colors and typography
└── utils/             # Responsive helpers
```

## Prerequisites

- Node.js >= 22.11.0
- Xcode (for iOS)
- Android Studio (for Android)
- CocoaPods (for iOS)

See the [React Native environment setup guide](https://reactnative.dev/docs/set-up-your-environment).

## Getting Started

### 1. Install dependencies

```sh
npm install
```

### 2. iOS — install CocoaPods

```sh
cd ios
bundle install        # first time only
bundle exec pod install
cd ..
```

### 3. Start Metro

```sh
npm start
```

### 4. Run the app

```sh
# iOS
npm run ios

# Android
npm run android
```

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm start`     | Start Metro bundler      |
| `npm run ios`   | Run on iOS simulator     |
| `npm run android` | Run on Android emulator |
| `npm run lint`  | Run ESLint               |
| `npm test`      | Run Jest tests           |

## License

Private — All rights reserved.
