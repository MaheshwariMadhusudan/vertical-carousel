# Vertical Carousel (React Native)

This repository contains a single-screen React Native experience inspired by the “stories” style vertical carousel. Each card renders either a looping image/video surrogate or a solid color, animates its copy the first time it comes into focus, and drives its own CTA theme.

## Requirements

- Node.js 18+
- Yarn (Corepack auto-installs Yarn 3 when you run `yarn install`)
- React Native CLI prerequisites for the platforms you plan to run (Xcode + iOS Simulator and/or Android Studio + Android Emulator)

## Setup & Run

```bash
yarn install
```

### iOS

```bash
cd ios && pod install
cd ..
yarn ios
```

### Android

```bash
yarn android
```

`yarn start` launches Metro in its own terminal if you prefer to attach a running simulator/device manually.

## Features

- **Native video playback:** Cards can stream high-resolution clips via `react-native-video`, while the custom `VideoManager` pools a maximum of three native players so memory usage stays predictable.
- **Graceful fallbacks:** Every video card renders an immediate poster/thumbnail before the decoder is ready, and color/image cards still work without any additional dependencies.
- **High-FPS vertical carousel:** `Animated.FlatList` uses `snapToInterval`, tight virtualization settings, and cached layouts to keep scroll performance near 60/120 FPS even with rich media.
- **Per-card CTA theming:** The docked CTA section inherits palette + copy from the active card to keep the interaction bespoke.
- **First-entry text choreography:** Labels, titles, and descriptions animate only the first time a card becomes visible, adding a subtle narrative reveal.
- **Subtle depth cues:** Scale and translate interpolations ensure the focused card feels foregrounded while its neighbors recede.

## Performance Optimizations

- **Video slot pooling:** `VideoManager.shared` enforces a three-player limit and reuses instances across cards, eliminating runaway decoder allocations during long scrolls.
- **Viewport-aware playback:** Only the active card and its immediate neighbors can acquire a video slot; off-screen clips pause instantly to preserve CPU/GPU time.
- **Throttled viewability tracking:** `onViewableItemsChanged` is debounced with `requestAnimationFrame` and `InteractionManager` so `activeIndex` updates never block scroll.
- **Virtualized FlatList:** `initialNumToRender`, `maxToRenderPerBatch`, and `windowSize` are tuned for full-screen cards, ensuring we render the bare minimum while still feeling snappy.
- **Poster placeholders:** Posters (optionally per-card) render immediately while videos buffer, preventing blank cards and reducing perceived latency.

## Trade-offs & Notes

- The project depends on the third-party `react-native-video` package (an intentional exception to the original “no external deps” rule). Remember to run `pod install` after `yarn install` so iOS picks up the native module.
- Because the screen uses remote media URLs, offline runs fall back to the poster overlay. Ship static assets inside `src` for fully offline behavior.
- The repo is intentionally lean—no Redux, navigation, or other scaffolding—so it focuses solely on the carousel and remains easy to review.

## Project Structure

```
src/
└── verticalCarousel
    ├── VerticalCarouselScreen.tsx   # Screen/container + CTA dock
    ├── components/
    │   ├── BackgroundRenderer.tsx   # Handles color/image/video sources
    │   └── CarouselCard.tsx         # Card layout + per-card animations
    ├── data/cards.ts                # Sample dataset + CTA themes
    ├── types.ts                     # Shared TypeScript contracts
    └── video/VideoManager.ts        # Shared pool for react-native-video instances
```

## Testing & Verification

Automated tests are not included for this prototype. Please run `yarn ios` or `yarn android` on your local simulator/emulator to experience the carousel and verify performance.
