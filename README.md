# React Native Posts Search

A small Expo + TypeScript app that fetches posts from JSONPlaceholder, supports live search with persisted history via AsyncStorage, and handles loading/error/empty states.

## Features
- Fetch and display posts (`title`, `body`) in a FlatList
- Live, case-insensitive search by title
- Search text persisted with AsyncStorage and restored on app start
- Error message for network/API failures
- Empty state message when no results match
- Pull-to-refresh and loading indicator
- Reusable `PostCard` component and simple folder structure (components, hooks, services, theme)

## Tech Stack
- React Native / Expo (SDK 51)
- TypeScript
- AsyncStorage (`@react-native-async-storage/async-storage`)

## Getting Started
1. Install dependencies
   ```bash
   npm install
   ```
2. Run the app (choose a platform)
   ```bash
   npm run start
   # or npm run android
   # or npm run ios
   # or npm run web
   ```
3. In the Expo CLI output, open on a device/emulator or in the web preview.

## Notes for Submission
- React Native version: 0.74 (via Expo SDK 51)
- Additional libraries: `@react-native-async-storage/async-storage`, `react-native-safe-area-context`
- Bonus items included: loading indicator, pull-to-refresh, reusable `PostCard`

## Project Structure
```
src/
  components/PostCard.tsx
  hooks/usePosts.ts
  screens/HomeScreen.tsx
  services/api.ts
  theme/colors.ts
  types/post.ts
App.tsx
```
