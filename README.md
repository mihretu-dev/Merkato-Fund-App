# Merkato Fund Member App

The Merkato Fund Member App is an Expo prototype. Demo authentication provides access to the app with empty member, wallet, ticket, deposit, winner, and notification data.

## Run locally

```bash
npm install
npm start
```

Use the development build or Expo development environment to run the app. Local development builds allow the fixed demo account while `__DEV__` is true:

- Phone: `0911 123 456`
- Password: `Merkato123`

## Build an Android preview APK

The EAS `preview` profile sets `EXPO_PUBLIC_APP_ENV=preview` and `EXPO_PUBLIC_ENABLE_DEMO_AUTH=true`, which enables the same demo account in the preview build:

```bash
npx eas-cli build --platform android --profile preview
```

## Production builds

The EAS `production` profile sets `EXPO_PUBLIC_APP_ENV=production` and `EXPO_PUBLIC_ENABLE_DEMO_AUTH=false`. The production environment explicitly blocks demo authentication, even if the enable flag is accidentally set to `true`.

## Current limitations

Backend authentication, payments, deposits, and live draw operations are not connected. The demo account does not create member records or simulate financial transactions or draw results.
