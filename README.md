# FriendFizz — Best Friend Quiz

FriendFizz is a responsive React web application for creating, sharing, and playing best-friend quizzes. Quiz creators write their own questions, publish a unique quiz link, and friends receive a shareable results page when they finish.

The app works in two modes:

- **Firebase mode** — quizzes and result attempts are stored in Cloud Firestore, so links work across browsers and devices.
- **Local mode** — when Firebase environment variables are blank, data is stored in the current browser’s local storage. This is useful for UI testing but is not suitable for sharing with other people.

## Features

- Create unlimited quizzes with a title, description, and four answer choices per question.
- Save drafts, publish quizzes, edit existing quizzes, and delete quizzes.
- Share a published quiz using its unique `/quiz/:id` URL.
- Animated quiz-taking experience with progress, back, next, and skip controls.
- Save every completed attempt and generate a unique result URL.
- Copy or use the device’s native share sheet for a persistent result URL.
- Review correct and incorrect answers on the results page.
- Dashboard statistics, search, and sort controls.
- Responsive glassmorphism interface with dark/light theme support.
- Friendly in-app confirmations and accessible modal dialogs.

## Technology

- React 19 and Vite
- React Router
- Firebase Firestore
- Framer Motion
- React Hot Toast
- React Confetti
- React Icons
- CSS Modules and CSS custom properties

## Open and run the project

1. Open the folder in VS Code

2. Open VS Code’s integrated terminal with **Ctrl + `**.

3. Install packages. If your Node.js version is 22.12, use pnpm 9 because newer pnpm releases require Node 22.13 or newer:

   ```powershell
   npm install --global pnpm@9 --prefix "$env:LOCALAPPDATA\pnpm"
   $env:Path += ";$env:LOCALAPPDATA\pnpm"
   pnpm install
   ```

4. Start the local development server:

   ```powershell
   pnpm dev
   ```

5. Open the displayed URL, usually:

   ```text
   http://localhost:5173/
   ```

### Useful commands

```powershell
pnpm dev       # Start the development server
pnpm build     # Create an optimized production build in dist/
pnpm preview   # Serve the production build locally
```

## Firebase setup

Firebase is required for real sharing. Without it, quizzes and results only exist in one browser.

### 1. Create a Firebase project

1. Go to [Firebase Console](https://console.firebase.google.com/).
2. Select **Create a project** and name it, for example `friendfizz-quiz`.
3. Analytics is optional.
4. When the project is ready, choose **+ Add app**.
5. Select **Web**, give it a nickname such as `FriendFizz Web`, and select **Register app**.

### 2. Add environment variables

Copy the example file:

```powershell
Copy-Item .env.example .env
```

Firebase displays a `firebaseConfig` object after web-app registration. Copy each value into `.env`:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=1234567890
VITE_FIREBASE_APP_ID=1:1234567890:web:abcdef
```

Restart `pnpm dev` after changing `.env`.

### 3. Create Firestore

1. In Firebase, select **Databases & Storage → Firestore Database**.
2. Choose **Create database**.
3. Select **Standard edition**.
4. Pick a location close to your users. This cannot be changed later.
5. Choose test mode for the first setup, then create the database.

### 4. Firestore rules for development

Open **Firestore Database → Rules**, replace the rules, and click **Publish**:

```js
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /quizzes/{quizId} {
      allow read, write: if true;
    }

    match /quizResults/{resultId} {
      allow read, write: if true;
    }
  }
}
```

> **Important:** These open rules are only for development. Anyone who knows your Firebase project can read and modify this data. Before public deployment, add Firebase Authentication and restrict writes to the quiz creator. See [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started).

## How sharing works

### Quiz link

Once published, the Dashboard’s copy icon sends a link like:

```text
https://your-domain.com/quiz/quiz-id
```

Friends use this link to take the quiz.

### Result link

When a friend finishes, their answers are stored as a separate `quizResults` document. Their results page has a unique link:

```text
https://your-domain.com/result/quiz-id/result-id
```

The **Copy link** and **Share** buttons on the result page use this result link. The recipient can open it later and see the same score and answer breakdown.

## Project structure

```text
src/
├── components/       Reusable UI: buttons, cards, modal, navigation, result UI
├── context/          Theme and quiz data providers
├── firebase/         Firebase initialization and quiz/result persistence service
├── hooks/            Reusable React hooks
├── layouts/          Shared page shell
├── pages/            Home, Create Quiz, Quiz, Result, Dashboard, About, Not Found
├── router/           Lazy-loaded routes
├── styles/           Global variables, base styles, and animations
└── utils/            Validation, score calculation, constants, and helpers
```

## Data collections

Firestore stores two collections:

| Collection | Purpose |
| --- | --- |
| `quizzes` | Quiz metadata, questions, publishing status, and timestamps |
| `quizResults` | A completed attempt’s `quizId`, answers, and completion timestamp |

## Troubleshooting

### `pnpm` is not recognized

Use the user-level pnpm installation shown in **Open and run the project**, then restart VS Code’s terminal if necessary.

### Corepack reports `Cannot find matching keyid`

This is a Corepack signature issue in some Node installations. Do not use `corepack enable`; install pnpm 9 directly with the `npm install --global pnpm@9 --prefix ...` command above.

### Saving or publishing shows an error

Check all of the following:

1. `.env` exists and the Firebase values are correct.
2. Firestore Database was created.
3. Firestore rules allow both `quizzes` and `quizResults`.
4. The dev server was restarted after changing `.env` or Firebase rules.

## Production checklist

- Replace the open development Firestore rules with authenticated, owner-only rules.
- Add Firebase Authentication before allowing public quiz creation or editing.
- Add rate limiting or server-side validation for public deployments.
- Verify Firestore location, billing plan, and quota limits.
- Add your production domain to Firebase Hosting.
- Never commit `.env` files containing project credentials or private configuration.
