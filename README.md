# YouTube Clone (React + Tailwind CSS)

A modern, responsive YouTube Clone application built using **React**, **TypeScript**, **Vite**, and **Tailwind CSS**. This application features a dynamic video feed, video playback, recommended videos, and a fully functional Dark/Light theme toggle.

## 🚀 Features

*   **Home Feed**: Fetches and displays popular videos based on categories (Gaming, Sports, Tech, etc.).
*   **Video Player**: Plays videos using the YouTube Embed API.
*   **Video Details**: Displays video title, channel info, view counts, likes, and description.
*   **Comments Section**: Lists top comments for the video.
*   **Recommended Videos**: Shows related videos in the sidebar.
*   **Responsive Sidebar**: Auto-collapses on mobile devices and video pages; toggleable on desktop.
*   **Dark/Light Mode**: Persistent theme switching with instant UI updates.
*   **State Management**: Centralized state using **Zustand** for a cleaner codebase.

## 🛠️ Tech Stack

*   **Frontend Framework**: React 19
*   **Language**: TypeScript
*   **Build Tool**: Vite
*   **Styling**: Tailwind CSS v4
*   **State Management**: Zustand
*   **Routing**: React Router DOM
*   **API**: YouTube Data API v3

## ⚙️ Installation & Setup

Follow these steps to get the project running on your local machine.

### 1. Clone the Repository
```bash
git clone <repository-url>
cd youtube-clone
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory and add your YouTube Data API key:

```env
VITE_YOUTUBE_API_KEY=your_api_key_here
VITE_YOUTUBE_API_BASE_URL=https://www.googleapis.com/youtube/v3
```

> **Note**: You can get an API key from the [Google Cloud Console](https://console.cloud.google.com/).

### 4. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) to view the app.

---

## 🎨 Tailwind CSS Setup

This project uses **Tailwind CSS v4**. Here is how it is configured:

1.  **Installation**: Tailwind is installed via npm.
    ```bash
    npm install tailwindcss @tailwindcss/vite
    ```

2.  **Configuration**:
    *   **`vite.config.ts`**: Includes the `@tailwindcss/vite` plugin.
    *   **`src/index.css`**: Imports Tailwind directly.
        ```css
        @import "tailwindcss";
        @variant dark (&:where(.dark, .dark *));
        ```
        *   `@variant dark ...`: This line explicitly defines the dark variant to ensure reliable class-based dark mode switching.

3.  **Tailwind Config (`tailwind.config.js`)**:
    We enabled class-based dark mode to control it manually via React state.
    ```js
    export default {
      darkMode: 'class',
      // ...
    };
    ```

---

## 🌓 Dark Mode & Light Mode

The application supports a fully functional theme toggle.

### How it Works
1.  **State**: The theme state (`'light'` | `'dark'`) is managed in the **Zustand** store (`useAppStore.ts`).
2.  **Toggle**: The `Navbar` component has a button that calls `toggleTheme()`.
3.  **Application**: An `useEffect` hook in `App.tsx` listens for theme changes.
    *   If **Dark**: It adds the `dark` class to the `<html>` element.
    *   If **Light**: It removes the `dark` class.
4.  **Styling**: We use Tailwind's `dark:` modifier to style elements for dark mode.
    *   *Example*: `bg-white dark:bg-gray-900` (White background in light mode, dark gray in dark mode).

### Usage
Click the **Moon 🌙** or **Sun ☀️** icon in the top-right corner of the Navbar to switch themes.
