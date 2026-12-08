# Cloud sync setup (about 10 minutes, free)

Goal: sign in with Google on any device and keep the same progress, notes and streak everywhere.
Everything below is done in your browser. You do not need a credit card (the free "Spark" plan is plenty).

## 1. Create the Firebase project
1. Go to https://console.firebase.google.com and sign in with the Google account you want to use.
2. **Create a project** → name it (for example `design-atelier`) → you can turn Google Analytics **off** → Create.

## 2. Turn on Google sign-in
1. Left menu → **Build → Authentication → Get started**.
2. **Sign-in method** tab → **Google** → Enable → pick a support email → Save.

## 3. Create the database
1. Left menu → **Build → Firestore Database → Create database**.
2. Choose a location near you → start in **production mode** → Create.
3. Open the **Rules** tab, replace everything with the rules below, and press **Publish**:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```
These rules mean: only the signed-in person can read or write their own record. Nobody else can see your data, even though the app's code is public.

## 4. Register the web app and copy its config
1. Project settings (gear icon, top left) → **General** → scroll to **Your apps** → click the web icon **`</>`**.
2. Nickname `atelier` → Register app (skip Firebase Hosting).
3. You will see a `firebaseConfig = { ... }` block. Copy it.
4. Open `js/firebase-config.js` in this folder and fill it like this (use your own values):

```js
window.DW_FIREBASE = {
  apiKey: "...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  appId: "..."
};
```
These values are identifiers, not passwords. It is normal and safe for them to be in a public repo because the Firestore rules above do the protecting.

## 5. Test on your laptop
Run `start.command`, open http://localhost:8080, go to **Settings → Cloud sync → Sign in with Google**. `localhost` is allowed by Firebase automatically.

## 6. Put it on GitHub Pages
1. Create a GitHub repository (it must be public on a free account) and upload everything in this folder. You can leave out `data/BRIEF*.md`, `data/SCHEMA.md` and the validate scripts.
2. Repo **Settings → Pages** → Source: **Deploy from a branch** → branch `main`, folder `/ (root)` → Save.
3. After a minute your link appears: `https://<your-username>.github.io/<repo-name>/`.
4. **Important:** back in Firebase → **Authentication → Settings → Authorized domains → Add domain** → add `<your-username>.github.io`. Without this, sign-in on the live site is refused.

## 7. On your phone and iPad
- Open the GitHub Pages link, then add it to your home screen (iPhone/iPad: Safari → Share → Add to Home Screen; Android: Chrome menu → Install app).
- Open **Settings → Cloud sync** and sign in **inside the installed app**. On iPhone and iPad, the home-screen app and Safari do not share storage, so sign in in whichever you use.
- If the Google pop-up does not appear on iOS, the app automatically falls back to a redirect sign-in.

## How syncing behaves
- Works offline. Changes save on the device and upload when you are back online.
- Opening the app, regaining connection, or returning to the tab triggers a sync. Changes from another device appear within seconds while the app is open.
- If two devices disagree: best quiz scores and passed days are kept, the newest note or star rating wins, and streak days from both are combined.
- Appearance and pace-lock settings stay per device.
- **Reset** while signed in also erases your cloud copy.
