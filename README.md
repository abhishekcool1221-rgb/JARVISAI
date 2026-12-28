# JARVIS — Standalone Progressive Web App (PWA)

A zero-build, installable Tony Stark inspired personal AI voice assistant PWA with:
- Glowing blue animated Arc Reactor HUD reacting live to microphone volume
- Animated launch splash screen and custom PNG / maskable app icons
- Offline caching via Service Worker (`sw.js`)
- Live clock, date, battery, and online/offline telemetry
- Voice input (Web Speech API) and deep male voice output (SpeechSynthesis, default `pitch: 0.72`, `rate: 0.94`)
- Full English (`EN`), Hindi (`हिन्दी`), and Maithili (`मैथिली`) support
- Local conversation history (`localStorage`) with search, language filters, replay, copy, and delete
- Mobile-responsive bottom navigation + tablet/desktop side navigation rail

> **Note:** Open-ended AI chat currently uses clearly labeled sample responses because Firebase setup was declined. Replace `AiService.reply` in `app.js` if you connect a live Gemini/Firebase backend later.

## Free Deployment (Pick Any)

Because this folder is pure static HTML/CSS/JS, no build step or paid server is needed.

### Option 1: Netlify Drop (Fastest — 1 minute)
1. Download/export the project and locate the `web-pwa/` folder.
2. Open [https://app.netlify.com/drop](https://app.netlify.com/drop).
3. Drag and drop the `web-pwa/` folder onto the page.
4. Copy the generated `https://*.netlify.app` link.

### Option 2: GitHub Pages (Free forever)
1. Push the contents of `web-pwa/` to a GitHub repository.
2. Open **Settings → Pages → Build and deployment**.
3. Set Source to **Deploy from a branch** (`main` / `/ (root)`).
4. Save and open your `https://<username>.github.io/<repo>/` URL.

### Option 3: Vercel
1. Import the repository at [https://vercel.com/new](https://vercel.com/new).
2. Set **Root Directory** to `web-pwa` and leave Build Command empty.
3. Click **Deploy**.

## Install on Your Android Phone

1. Open your deployed **HTTPS** URL in **Google Chrome** on Android.
2. Tap the **INSTALL** button in the JARVIS header (or tap Chrome's menu **⋮ → Add to Home screen / Install app**).
3. Confirm **Install**.
4. **Jarvis** will appear on your home screen with the glowing arc reactor icon, launch with the animated splash screen in fullscreen standalone mode, and cache its core HUD for offline use.

> **Voice Tip:** Speech recognition works best in Chrome over HTTPS with microphone permission allowed. On Android, install **Hindi (India)** under **Settings → System → Languages / Text-to-speech** for crisp offline Hindi & Maithili voices.
