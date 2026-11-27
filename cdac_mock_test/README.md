# CDAC Project Engineer Mock Test

## Included
- Responsive installable PWA (works in modern mobile and desktop browsers)
- 2,000 distinct practice-question records
- English questions with Malayalam question text and explanations where supplied
- Practice mode, timed mode, final score, accuracy, review, bookmarks
- Local device progress storage
- Android packaging instructions using Capacitor

## Run locally
From the `www` folder, start a static server, for example:
`python -m http.server 8080`
Then open `http://localhost:8080`.

Do not open `index.html` directly as `fetch()` requires a web server.

## Install on Android
Deploy the `www` folder to HTTPS hosting, open the URL in Chrome on Android, then use
Chrome menu > Install app / Add to Home screen. This provides an installable PWA.
For a native Android project, use Capacitor:
1. Install Node.js and Android Studio.
2. `npm install @capacitor/core @capacitor/cli`
3. `npx cap init "CDAC Mock Test" "in.example.cdacmock"`
4. Set `webDir` to `www` in capacitor.config.
5. `npx cap add android`
6. `npx cap sync android`
7. `npx cap open android` and build the APK in Android Studio.

## Important content note
The bank contains 2,000 unique records generated from structured practice templates and foundational CS facts.
It is a practice bank, not an official CDAC question paper or a verified official syllabus.
Some template families intentionally test the same underlying skill with different values/scenarios.
Review question quality before using it as a high-stakes assessment. The admit card pattern is represented in the app, but the actual official detailed domain syllabus was not supplied.
