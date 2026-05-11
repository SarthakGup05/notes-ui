# LuxeNotes 📝✨

A premium, experiential note-taking application built with **React Native** and **Expo**. Designed with a focus on rich aesthetics, smooth transitions, and a modern, high-end user interface.

![LuxeNotes UI Concept](./assets/notes%20ui.jpeg)

## ✨ Key Features

### 💎 Premium Design System
- **Glassmorphic UI**: Uses `expo-blur` and custom opacity layers for a sophisticated, layered look.
- **Dynamic Theming**: Seamless switching between Deep Navy Dark Mode and Slate Light Mode, with persistent state across the entire app.
- **Cinematic Transitions**: Hover effects and press animations tailored for a native feel.

### 🏠 All Notes Dashboard
- **Interactive Search**: Real-time filtering of your thoughts with a sleek search bar.
- **Visual Categorization**: Color-coded category dots for quick identification.
- **Smart Cards**: Note snippets with metadata like dates and author initials (JD).
- **Responsive Layout**: Optimized for both phones and tablets with adaptive grid systems.

### ✍️ Immersive Editor
- **Distraction-Free Writing**: A clean, focused interface for capturing ideas.
- **Floating Toolbar**: Contextual actions (Images, Lists, Styling, Sharing) housed in a beautiful blurred toolbar that docks above the keyboard.
- **Auto-Focus Workflow**: Seamless navigation between title and body inputs.
- **Cross-Platform Precision**: Pixel-perfect padding and margin handling for both iOS and Android, respecting hardware safe areas and home indicators.

## 🛠️ Tech Stack

- **Framework**: [Expo SDK](https://expo.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: `StyleSheet.compose` & `useWindowDimensions` for adaptive layouts.
- **Icons**: [Feather Icons](https://feathericons.com/) & [Ionicons](https://ionicons.com/)
- **Components**: [React Native Safe Area Context](https://github.com/th3rdwave/react-native-safe-area-context) for notch/dynamic island support.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or newer)
- Expo Go app on your [iOS](https://apps.apple.com/app/expo-go/id982107779) or [Android](https://play.google.com/store/apps/details?id=host.exp.exponent) device.

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/SarthakGup05/notes-ui.git
   cd notes-ui
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npx expo start
   ```

4. **Launch the App**
   Scan the QR code in your terminal or browser using the Expo Go app to see the magic happen!

## 🔧 Recent Refactors & Fixes

- **Theme Persistence**: Lifted the `isDarkMode` state to the root `App` component to ensure your visual preference remains constant when switching between the list and editor views.
- **Z-Index Layering**: Resolved touch-event blocking caused by overflowing background decorative elements.
- **Safe Area Optimization**: Implemented `useSafeAreaInsets` for dynamic toolbar padding, ensuring perfect spacing on devices with different notch/bezel sizes.

---
Built with ❤️ by [SarthakGup05](https://github.com/SarthakGup05)
