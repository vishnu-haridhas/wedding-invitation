# Athul Jyothi & Abhijith — Wedding Invitation

A luxury, interactive wedding invitation web application built with **React.js** and **Vite**, featuring traditional Kerala Kasavu styling, temple door reveal animation, chibi couple animations, countdown timer, event schedules, and Google Maps integration.

## ✨ Features

- **Interactive Temple Doors Reveal**: Tap or press Enter/Space to unseal the doors, reveal the couple, and open the royal invitation.
- **Animated Chibi Couple Stage**: Handcrafted running chibi animations for the groom and bride meeting with a heartwarming hug and floating hearts (tap to replay anytime).
- **Kerala Kasavu Motif**: Elegant Kasavu gold borders and royal deep theme with Cinzel, Cormorant Garamond, and Italianno typography.
- **Event Switcher / Query Param Support**:
  - `?type=all`: Shows both the **Wedding Ceremony (Muhurtham)** at White Rose Convention Centre and the **Wedding Reception** at RV Palace, Ponnani.
  - `?type=ceremony` (or `?type=whr`): Shows the Wedding Ceremony only.
  - `?type=reception` (or `?type=cv`): Shows the Wedding Reception only.
  - Includes an interactive floating view pill (`View: All | Ceremony | Reception`) to preview modes instantly.
- **Real-Time Countdown**: Vintage torn-paper flip cards counting down in real-time to December 19, 2026.
- **Venue & Google Maps**: Direct one-click location links to venues on Google Maps.
- **RSVP & Contact**: One-tap phone call button to RSVP.
- **SEO & Social Share Ready**: Open Graph meta tags and description configured for rich link previews when shared on WhatsApp, Instagram, or messaging apps.

## 🚀 Getting Started

### 1. Install dependencies:
```bash
npm install
```

### 2. Run local development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) or [http://localhost:3000/?type=all](http://localhost:3000/?type=all) in your browser.

### 3. Build for production:
```bash
npm run build
```
The optimized production build will be generated in the `dist/` directory, ready to deploy.

## 🌐 Deployment

### Deploying to Vercel (Recommended)
1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com) and import the repository.
3. Framework Preset: **Vite**
4. Click **Deploy**! (Pre-configured `vercel.json` handles SPA routing automatically).

### Deploying to Netlify
1. Push to GitHub and import into Netlify.
2. Build command: `npm run build`
3. Publish directory: `dist`

### Deploying to GitHub Pages
The `vite.config.js` uses `base: './'`, allowing direct deployment to GitHub Pages.
Run `npm run build` and deploy the `dist/` directory via `gh-pages` or GitHub Actions.

## 📁 Project Structure

```
├── public/
│   ├── assets/
│   │   ├── groom_transparent.png
│   │   ├── bride_transparent.png
│   │   ├── couple_transparent.png
│   │   ├── boy_chibi.png
│   │   ├── girl_chibi.png
│   │   └── couple_hug_chibi.png
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Petals.jsx           # Floating golden petals background
│   │   ├── IntroEnvelope.jsx    # Temple doors opening animation
│   │   ├── CoupleStage.jsx      # Animated groom & bride chibi running and hugging
│   │   ├── Hero.jsx             # Hero section with couple stage, names & date
│   │   ├── Families.jsx         # Groom & bride family details
│   │   ├── Events.jsx           # Muhurtham ceremony & reception cards
│   │   ├── Countdown.jsx        # Real-time torn-paper flip countdown
│   │   ├── RSVPFooter.jsx       # Call to RSVP and calligraphy footer
│   │   └── ModeTogglePill.jsx   # Floating view mode toggle pill
│   ├── data/
│   │   └── weddingData.js       # Complete configuration & wedding details
│   ├── App.jsx                  # Main application orchestrator
│   ├── index.css                # Royal Kerala Kasavu aesthetics & animations
│   └── main.jsx                 # React root entrypoint
├── index.html
├── vite.config.js
├── vercel.json
└── package.json
```
