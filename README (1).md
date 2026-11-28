# Sarkari Saathi 🇮🇳

**Your Voice. Your Rights. Your Benefits.**

Sarkari Saathi is a voice-first, multilingual prototype that helps people find government welfare schemes that may be relevant to them.

## 🚀 Quick Start (Docker)

You need Docker with Docker Compose. No API keys and no `.env` file are required.

```bash
git clone https://github.com/iamabirdas/Sarkari-Saathi.git
cd Sarkari-Saathi
docker compose up --build
```

Then open **http://localhost:3000**.

To stop the app, press `Ctrl+C`, then run `docker compose down`.

> The app opens in Bengali. Use the language menu to switch to English, Hindi or Bhojpuri.

## ❓ The Problem

Many people miss out on government benefits because of complex eligibility rules, language barriers and limited awareness.

## ✨ Features

| Feature | What it does |
|---|---|
| Voice or text input | Describe your situation by speaking or typing |
| Four languages | English, Bengali, Hindi and Bhojpuri |
| Profile detection | Picks up relevant details from your description |
| Follow-up questions | Asks up to five questions about missing information |
| Rule-based matching | Compares your answers with each scheme's conditions |
| Eligibility breakdown | Shows condition-by-condition checks |
| Application guidance | Lists documents to prepare and how to apply |
| Official links | Points to government portals for verification |
| Sample profiles | Fictional examples for a quick demo |

## 🧪 Try It in One Minute

1. Select **English** from the language menu.
2. Type: `I live in West Bengal. I am a farmer and I own cultivable land.`
3. Click **Find my schemes**.
4. Answer the questions, or click **Show my results**.

You can also pick a sample profile instead of typing.

## 🔍 How It Works

```text
Voice / text  →  Profile detection  →  Follow-up questions  →  Rule engine  →  Results
```

Matching is done by rules written in JavaScript. It runs in the browser and needs no AI API key.

## 🏛️ Schemes Covered

| Central Government | West Bengal Government |
|---|---|
| PM-KISAN Samman Nidhi | Krishak Bandhu (Natun) |
| Pradhan Mantri Ujjwala Yojana | Annapurna Yojana |
| Atal Pension Yojana | Kanyashree Prakalpa |
| Pradhan Mantri Fasal Bima Yojana | Jai Johar Old Age Pension |
| PM Street Vendor's AtmaNirbhar Nidhi | Swasthya Sathi |

## 🛠️ Tech Stack

React · Vite · JavaScript · CSS · Web Speech API · Docker

## 💻 Run Without Docker

You need Node.js 22 (the version used in the Docker image) and npm.

```bash
npm install
npm run dev
```

Open the URL shown in the terminal, usually http://localhost:5173.

## 📁 Project Structure

```text
Sarkari-Saathi/
├── Dockerfile
├── docker-compose.yml
├── index.html
├── package.json
├── public/
└── src/
    ├── App.jsx                    # Screens, languages, voice input
    ├── App.css
    ├── main.jsx
    ├── components/
    │   ├── DemoProfiles.jsx
    │   └── EligibilityBreakdown.jsx
    ├── data/
    │   ├── schemes.js             # Scheme details and rules
    │   └── schemeTranslations.js
    └── utils/
        └── schemeEngine.js        # Eligibility matching
```

## 🎙️ Voice Input Notes

- Voice input depends on your browser's speech recognition support. If it is unavailable, type instead.
- Allow microphone access when the browser asks.
- Bhojpuri voice input uses Hindi speech recognition.

## 🔐 Privacy

- No account or login is required.
- Do not enter Aadhaar numbers, bank details or OTPs.
- The app does not save your profile in a database or browser storage.
- Your browser or its speech-service provider may process voice input.

## ⚠️ Disclaimer

Sarkari Saathi is an informational prototype. Results are preliminary and rule-based. They are not an official eligibility decision and do not guarantee any benefit. Scheme rules can change, so always check the official government portal before applying.
