# lingoapp

![lingoapp Banner](assets/images/thumbnail.jpg)

---

<p align="center">
  <a href="https://expo.dev/"><img src="https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo"></a>
  <a href="https://reactnative.dev/"><img src="https://img.shields.io/badge/React_Native-61DAFB?style=for-the-badge&logo=reactnative&logoColor=black" alt="React Native"></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"></a>
  <a href="https://expo.github.io/router/"><img src="https://img.shields.io/badge/Expo_Router-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo Router"></a>
  <a href="https://reactnavigation.org/"><img src="https://img.shields.io/badge/React_Navigation-6E40C9?style=for-the-badge&logoColor=white" alt="React Navigation"></a>
  <a href="https://supabase.com/"><img src="https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=black" alt="Supabase"></a>
  <a href="https://openrouter.ai/"><img src="https://img.shields.io/badge/OpenRouter-7C3AED?style=for-the-badge&logoColor=white" alt="OpenRouter"></a>
  <br>
  <a href="https://pnpm.io/"><img src="https://img.shields.io/badge/pnpm-F69220?style=for-the-badge&logo=pnpm&logoColor=black" alt="pnpm"></a>
  <a href="https://eslint.org/"><img src="https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white" alt="ESLint"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js"></a>
  <a href="https://www.postgresql.org/"><img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL"></a>
  <a href="https://deno.com/"><img src="https://img.shields.io/badge/Deno-000000?style=for-the-badge&logo=deno&logoColor=white" alt="Deno"></a>
</p>

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Setup Guide](#setup-guide)
  - [1. Clone the Repository](#1-clone-the-repository)
  - [2. Install Dependencies](#2-install-dependencies)
  - [3. Configure Environment Variables](#3-configure-environment-variables)
  - [4. Set Up Supabase](#4-set-up-supabase)
  - [5. Configure Auth Redirects](#5-configure-auth-redirects)
  - [6. Run the App](#6-run-the-app)
- [Development](#development)
  - [Available Scripts](#available-scripts)
  - [Code Quality](#code-quality)
- [Architecture](#architecture)
  - [Frontend (Expo + Expo Router)](#frontend-expo--expo-router)
  - [Backend (Supabase Edge Functions)](#backend-supabase-edge-functions)
  - [Data Layer](#data-layer)
  - [State Management](#state-management)
- [Curriculum](#curriculum)
- [Premium Features](#premium-features)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

**lingoapp** is a mobile-first, AI-powered language learning application focused on **spoken lingoapp Chinese**. It combines a structured curriculum with interactive listening and speaking exercises, and real-time roleplay conversations powered by large language models (LLMs).

Users sign in with **passwordless magic links**, complete a **personalized onboarding flow**, practise across a **12-chapter, 86-lesson curriculum**, track their **speaking and listening minutes**, and unlock **premium features** such as custom AI-generated conversation scenarios.

The app is built with **Expo (React Native)**, **TypeScript**, **Expo Router**, **Supabase** (Auth, Postgres, Edge Functions), **OpenRouter** (LLM provider), and **Expo AV/Speech** for audio recording and text-to-speech.

---

## Features

| Category                  | Feature                        | Description                                                               |
| ------------------------- | ------------------------------ | ------------------------------------------------------------------------- |
| 📱 **Platform**           | Cross-platform iOS & Android   | Built with Expo and Expo Router for a single, unified codebase            |
| 🔐 **Authentication**     | Passwordless magic links       | Secure sign-in via Supabase Auth with deep-link support                   |
| 🧭 **Onboarding**         | Personalized setup             | Users select their level, motivation, and interests                       |
| 📚 **Curriculum**         | 12 chapters, 86 lessons        | Structured lingoapp content covering greetings to advanced topics         |
| 🎧 **Listening Practice** | Audio playback & comprehension | Listen to native-speaker audio and answer multiple-choice questions       |
| 🎙️ **Speaking Practice**  | Voice recording & AI feedback  | Record your voice, get it transcribed, and receive pronunciation feedback |
| 💬 **AI Roleplay**        | Real-time conversations        | Chat with AI characters in scenario-based roleplays                       |
| ✨ **Custom Scenarios**   | AI-generated conversations     | Premium feature: create custom roleplay scenarios with any topic          |
| 📈 **Progress Tracking**  | Stats & completion             | Track speaking/listening minutes and lesson completion with star ratings  |
| 💳 **Monetization**       | In-app paywall                 | Premium subscription with a 7-day free trial                              |

---

## Tech Stack

### Core Technologies

| Layer                | Technology                                                                                                                                                            |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Framework**        | [Expo](https://expo.dev/) (React Native)                                                                                                                              |
| **Language**         | [TypeScript](https://www.typescriptlang.org/)                                                                                                                         |
| **Navigation**       | [Expo Router](https://expo.github.io/router/) (file-based routing)                                                                                                    |
| **UI**               | React Native components, [Expo Vector Icons](https://docs.expo.dev/guides/icons/), [Expo Linear Gradient](https://docs.expo.dev/versions/latest/sdk/linear-gradient/) |
| **Animations**       | [React Native Reanimated](https://docs.swm.cc/react-native-reanimated/)                                                                                               |
| **Audio**            | [Expo AV](https://docs.expo.dev/versions/latest/sdk/av/) (recording), [Expo Speech](https://docs.expo.dev/versions/latest/sdk/speech/) (TTS)                          |
| **Storage**          | [Async Storage](https://github.com/react-native-async-storage/async-storage), [Expo Secure Store](https://docs.expo.dev/versions/latest/sdk/securestore/)             |
| **Backend**          | [Supabase](https://supabase.com/) — Auth, Postgres, Edge Functions                                                                                                    |
| **AI Provider**      | [OpenRouter](https://openrouter.ai/) (Google Gemini model)                                                                                                            |
| **State Management** | React Context API + custom hooks                                                                                                                                      |
| **UI Feedback**      | [sonner-native](https://github.com/nandor-halasz/sonner-native) (toasts)                                                                                              |
| **Package Manager**  | [pnpm](https://pnpm.io/) (workspace support)                                                                                                                          |

---

## Project Structure

```
mandarin-language-learning-app/
├── app/                          # Expo Router app directory (file-based routing)
│   ├── _layout.tsx               # Root layout: auth gating, font loading, deep linking
│   ├── index.tsx                 # Entry point → redirects to /lessons
│   ├── onboarding.tsx            # Personalized onboarding flow (name, level, interests)
│   ├── conversation.tsx          # Conversation screen wrapper (scenario loader)
│   ├── practise.tsx              # Lesson practice screen wrapper
│   ├── modal.tsx                 # Example modal screen
│   └── (tabs)/                   # Tab navigator
│       ├── _layout.tsx           # Tab bar configuration (Lessons, Conversations, Profile)
│       ├── lessons.tsx           # Chapter/lesson browser with progress tracking
│       ├── conversations.tsx     # Scenario browser + custom scenario creation
│       └── profile.tsx           # User profile, stats, premium, settings
├── components/                   # Reusable UI components
│   ├── auth/                     # Authentication screens
│   │   ├── IntroScreen.tsx       # Landing screen with video background & login options
│   │   └── EmailAuth.tsx         # Magic link email form
│   ├── conversation/
│   │   └── ConversationMode.tsx  # Full conversation UI (chat, voice, TTS, confetti)
│   ├── lesson/                   # Lesson-related components
│   │   ├── LessonContent.tsx     # Main lesson engine (question types, recording, feedback)
│   │   ├── VocabularyIntroScreen.tsx  # Flashcard-based vocabulary study
│   │   ├── AudioPrompt.tsx       # Audio playback & recording controls
│   │   ├── AudioWaveform.tsx     # Animated waveform visualization
│   │   ├── FeedbackView.tsx      # Pronunciation feedback & retry logic
│   │   ├── Flashcard.tsx         # Flip animation flashcards
│   │   ├── LessonCompleteScreen.tsx  # Results screen with confetti
│   │   ├── ListeningMultipleChoiceMode.tsx  # Listening comprehension UI
│   │   ├── MultipleChoiceMode.tsx  # Multiple choice selection UI
│   │   ├── ProgressHeader.tsx    # Progress bar & exit confirmation
│   │   ├── SentenceBreakdownCard.tsx  # Expandable sentence analysis
│   │   └── SingleResponseMode.tsx  # Single-response speaking prompt
│   ├── subscription/
│   │   └── Paywall.tsx           # Premium subscription paywall modal
│   ├── ui/                       # Shared UI primitives
│   │   ├── Collapsible.tsx       # Expandable/collapsible section
│   │   ├── ConfirmDialog.tsx     # Confirmation modal dialog
│   │   ├── icon-symbol.tsx       # Cross-platform icon (Material on Android/web)
│   │   └── icon-symbol.ios.tsx   # SF Symbols on iOS
│   ├── external-link.tsx         # External link handler (in-app browser)
│   ├── haptic-tab.tsx            # Haptic feedback for tab presses
│   ├── hello-wave.tsx            # Waving hand animation
│   ├── parallax-scroll-view.tsx  # Parallax scrolling container
│   ├── themed-text.tsx           # Theme-aware Text component
│   └── themed-view.tsx           # Theme-aware View component
├── constants/
│   ├── CourseData.ts             # TypeScript interfaces & course data loader
│   └── theme.ts                  # Color palette & font definitions
├── ctx/
│   └── AuthContext.tsx           # Auth context (session, profile, premium status)
├── providers/
│   └── AuthProvider.tsx          # Auth provider (session management, profile loading)
├── hooks/
│   ├── use-color-scheme.ts       # Color scheme hook (platform-specific)
│   ├── use-color-scheme.web.ts   # Web color scheme hook
│   ├── use-theme-color.ts        # Theme color resolver
│   ├── useDeepLinking.ts         # Deep link handler for magic link auth
│   └── useSpeakingListeningStats.ts  # Speaking/listening stats hook
├── lib/
│   ├── customScenarios.ts        # Local storage for custom scenarios (AsyncStorage)
│   ├── lessonProgress.ts         # Local lesson progress tracking
│   └── speakingListeningStats.ts # Speaking/listening time tracking
├── utils/
│   └── supabase.ts               # Supabase client with encrypted storage
├── supabase/
│   ├── functions/                # Edge Functions (Deno)
│   │   ├── chat-completion/      # LLM conversation engine
│   │   ├── transcribe-audio/     # Audio-to-pinyin transcription
│   │   ├── scenario-generate/    # Custom scenario generation
│   │   └── start-trial/          # Premium trial activation
│   └── migrations/
│       └── 20260116134234_profile_migration.sql  # Profiles table schema
├── assets/
│   ├── data/
│   │   └── course_content.json   # Full curriculum (12 chapters, 86 lessons, 4 scenarios)
│   ├── fonts/
│   │   └── SpaceMono-Regular.ttf
│   ├── images/                   # Icons, splash, thumbnails
│   └── videos/
│       └── broll.mp4             # Background video for intro screen
├── scripts/
│   └── reset-project.js          # Project reset utility
├── eslint.config.js              # ESLint configuration
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Dependencies & scripts
├── pnpm-workspace.yaml           # pnpm workspace config
└── app.json                      # Expo app configuration
```

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or later)
- **pnpm** (recommended) or **npm**
- **Expo CLI** (optional, for global commands)
- **Supabase CLI** — for local development and deployment of Edge Functions
- **Android Studio** (for Android emulation) or **Xcode** (for iOS simulation)
- An **OpenRouter API key** — for LLM-powered conversations and transcription
- A **Supabase project** — for authentication, database, and Edge Functions

---

## Setup Guide

### 1. Clone the Repository

```bash
git clone https://github.com/GiorgiKavtaradze-prog/lingoapp.git
cd lingoapp
```

### 2. Install Dependencies

Using **pnpm** (recommended):

```bash
pnpm install
```

Or with **npm**:

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```bash
touch .env
```

Add your Supabase credentials:

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_project_url
EXPO_PUBLIC_SUPABASE_KEY=your_supabase_anon_key
```

> **Note:** The `EXPO_PUBLIC_` prefix makes these variables available at runtime in the client. Never commit your `.env` file — it is already listed in `.gitignore`.

### 4. Set Up Supabase

#### Login and Link Your Project

```bash
npx supabase login
npx supabase link --project-ref YOUR_PROJECT_REF
```

#### Apply Database Migrations

```bash
npx supabase db push
```

This creates the `profiles` table with row-level security (RLS) policies for user data.

#### Deploy Edge Functions

Deploy all four Edge Functions:

```bash
npx supabase functions deploy chat-completion
npx supabase functions deploy transcribe-audio
npx supabase functions deploy scenario-generate
npx supabase functions deploy start-trial
```

#### Set Required Function Secrets

```bash
npx supabase secrets set OPENROUTER_API_KEY=your_openrouter_api_key
npx supabase secrets set SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

> **Security Note:** The `SUPABASE_SERVICE_ROLE_KEY` is only used in the `start-trial` function to bypass RLS for premium status updates. Never expose it in client code.

### 5. Configure Auth Redirects

In your Supabase project dashboard, navigate to **Authentication → URL Configuration** and add the following redirect URL:

```
convo://
```

This enables deep-link authentication for magic links on mobile devices.

### 6. Run the App

Start the Expo development server:

```bash
pnpm start
```

Then choose your target:

| Command        | Description               |
| -------------- | ------------------------- |
| `pnpm start`   | Start the Expo dev server |
| `pnpm ios`     | Run on iOS simulator      |
| `pnpm android` | Run on Android emulator   |
| `pnpm web`     | Run in web browser        |

---

## Development

### Available Scripts

All scripts are defined in `package.json`:

| Script      | Command              | Description                                                                 |
| ----------- | -------------------- | --------------------------------------------------------------------------- |
| **Start**   | `pnpm start`         | Launch the Expo development server                                          |
| **iOS**     | `pnpm ios`           | Build and run on iOS simulator                                              |
| **Android** | `pnpm android`       | Build and run on Android emulator                                           |
| **Web**     | `pnpm web`           | Run in a web browser                                                        |
| **Lint**    | `pnpm lint`          | Run ESLint to check code quality                                            |
| **Reset**   | `pnpm reset-project` | Reset the project to a blank state (moves existing files to `app-example/`) |

### Code Quality

The project uses **ESLint** with the `eslint-config-expo` configuration. Run the linter before committing:

```bash
pnpm lint
```

**TypeScript** is configured in strict mode (`tsconfig.json`) with path aliases (`@/*` maps to the project root).

---

## Architecture

### Frontend (Expo + Expo Router)

The app uses **Expo Router** for file-based routing with a **tab-based navigation** structure:

```
app/
├── _layout.tsx          ← Root layout (auth gating, fonts, deep linking)
├── index.tsx            ← Redirects to /(tabs)/lessons
├── onboarding.tsx       ← 4-step onboarding flow
├── conversation.tsx     ← Conversation screen (scenario loader)
├── practise.tsx         ← Lesson practice screen
├── modal.tsx            ← Example modal
└── (tabs)/
    ├── _layout.tsx      ← Tab bar (Lessons, Conversations, Profile)
    ├── lessons.tsx      ← Chapter browser with progress
    ├── conversations.tsx ← Scenario browser + custom creation
    └── profile.tsx      ← User profile, stats, premium, settings
```

**Key architectural decisions:**

- **Auth gating** is handled in `_layout.tsx` — unauthenticated users see the `IntroScreen`, authenticated users without completed onboarding are redirected to `/onboarding`, and authenticated users with completed onboarding see the tab navigator.
- **Deep linking** is handled by `useDeepLinking.ts` — when a magic link is clicked, the URL is parsed and a Supabase session is created.
- **State management** uses React Context (`AuthContext`) for global auth state, and local component state for UI interactions.

### Backend (Supabase Edge Functions)

Four Deno-based Edge Functions handle server-side logic:

| Function              | Purpose                  | Key Logic                                                                                                                 |
| --------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| **chat-completion**   | LLM conversation engine  | Sends conversation history + scenario to OpenRouter, returns JSON with Hanzi, Pinyin, English, and completion status      |
| **transcribe-audio**  | Audio transcription      | Sends recorded audio to OpenRouter, returns Pinyin transcription for pronunciation comparison                             |
| **scenario-generate** | Custom scenario creation | Generates a roleplay scenario (title, description, goal, tasks, phrasebook) from user-provided role and scene description |
| **start-trial**       | Premium trial activation | Uses the service role key to set `is_premium = true` and `premium_expires_at` to 7 days from now                          |

All functions:

- Validate the user's JWT token
- Check premium status for gated features
- Use CORS headers for cross-origin requests
- Return structured JSON responses

### Data Layer

| Layer              | Technology                           | Purpose                                                                |
| ------------------ | ------------------------------------ | ---------------------------------------------------------------------- |
| **Course Data**    | `assets/data/course_content.json`    | Static JSON with 12 chapters, 86 lessons, and 4 conversation scenarios |
| **User Data**      | Supabase Postgres (`profiles` table) | Stores user profile, premium status, onboarding state                  |
| **Local Progress** | AsyncStorage                         | Lesson completion counts, speaking/listening stats, custom scenarios   |
| **Secure Storage** | Expo Secure Store + AES encryption   | Encrypted session tokens                                               |

### State Management

- **Global Auth State**: `AuthContext` + `AuthProvider` — manages session, user, profile, premium status, and provides `refreshProfile()`
- **Local UI State**: React `useState` / `useFocusEffect` for component-level state
- **Custom Hooks**: `useSpeakingListeningStats`, `useDeepLinking`, `useThemeColor`, `useColorScheme`

---

## Curriculum

The app ships with a comprehensive **12-chapter curriculum** containing **86 lessons** and **4 conversation scenarios**:

| Chapter | Title                   | Focus                                                       |
| ------- | ----------------------- | ----------------------------------------------------------- |
| 1       | Greetings & Basics      | Hello, goodbye, introductions                               |
| 2–12    | _(Additional chapters)_ | Progressive topics from daily life to advanced conversation |

### Lesson Types

Each lesson contains multiple question types:

1. **Single Response** — Listen to audio, then record your response in Mandarin
2. **Multiple Choice** — Choose the correct Mandarin response from options
3. **Listening Multiple Choice** — Listen to audio and select the correct English meaning

### Conversation Scenarios

| Scenario               | Difficulty   | Free/Premium |
| ---------------------- | ------------ | ------------ |
| Ordering Street Food   | Beginner     | ✅ Free      |
| Checking into a Hotel  | Beginner     | 🔒 Premium   |
| Shopping for Souvenirs | Intermediate | 🔒 Premium   |
| Asking for Directions  | Beginner     | 🔒 Premium   |

---

## Premium Features

lingoapp offers a **7-day free trial** with two billing options:

| Plan        | Price      | Billing                  |
| ----------- | ---------- | ------------------------ |
| **Annual**  | 799.00 kr. | Billed yearly (Save 40%) |
| **Monthly** | 199.00 kr. | Billed monthly           |

### What's Included

- ✅ Advanced curriculum access
- ✅ Custom AI-generated scenarios (Free Talk)
- ✅ All conversation scenarios (not just the free one)
- ✅ Personalized mistake targeting
- ✅ Progress reports & analytics
- ✅ Cancel anytime

### How It Works

1. After onboarding, the paywall is shown
2. User selects annual or monthly plan
3. `start-trial` Edge Function sets `is_premium = true` and `premium_expires_at` to 7 days from now
4. Premium features are unlocked immediately
5. After 7 days, the subscription renews (handled by your payment provider)

---

## Troubleshooting

### Common Issues

| Problem                             | Solution                                                                                             |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------- |
| **Magic link doesn't open the app** | Ensure `convo://` is added as a redirect URL in Supabase Auth settings                               |
| **Audio recording not working**     | Check microphone permissions in app settings; ensure `RECORD_AUDIO` permission is granted on Android |
| **OpenRouter API errors**           | Verify `OPENROUTER_API_KEY` is set in Supabase secrets; check your OpenRouter account balance        |
| **Supabase connection errors**      | Verify `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY` in `.env`                           |
| **App stuck on loading**            | Clear AsyncStorage: uninstall and reinstall the app, or run `pnpm reset-project`                     |
| **TypeScript errors**               | Run `pnpm lint` to check for issues; ensure all dependencies are installed                           |

### Getting Help

- Join the [Discord community](https://www.andreastrolle.com/)
- Check the [Supabase docs](https://supabase.com/docs)
- Review [Expo documentation](https://docs.expo.dev/)

---

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feat/your-feature`)
3. Make your changes
4. Run `pnpm lint` to ensure code quality
5. Commit your changes (`git commit -m "feat: your feature"`)
6. Push to your branch (`git push origin feat/your-feature`)
7. Open a Pull Request

### Development Guidelines

- Use **TypeScript** for all new code
- Follow the existing **code style** (2-space indentation, double quotes)
- Use **path aliases** (`@/` prefix) instead of relative imports
- Add **type definitions** for new data structures
- Test on both **iOS and Android** before submitting

---

## License

This project is licensed under the **MIT License** — see the [LICENSE.md](LICENSE.md) file for details.

---

## Acknowledgements

- [Expo](https://expo.dev/) — The React Native framework that makes cross-platform development seamless
- [Supabase](https://supabase.com/) — Open-source Firebase alternative for auth, database, and serverless functions
- [OpenRouter](https://openrouter.ai/) — Unified API for LLM providers
- [React Navigation](https://reactnavigation.org/) — Navigation library for React Native
- [React Native Reanimated](https://docs.swm.cc/react-native-reanimated/) — Smooth animations
- [sonner-native](https://github.com/nandor-halasz/sonner-native) — Toast notifications

---

_Made with ❤️ for Mandarin learners worldwide._
