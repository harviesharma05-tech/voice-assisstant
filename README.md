# Saathi AI ✨

Saathi AI ek AI assistant hai jisse aap likhkar ya bolkar sawaal pooch sakte hain, aur photo ya PDF bhi bhej sakte hain.

**Live demo:** https://harviesharma05-tech.github.io/voice-assisstant/

## Features
- Text chat
- Voice se sawaal, aur jawab sunai bhi deta hai
- Ek message mein 5 files tak (PNG, JPG, PDF; total 4 MB)
- Koi login nahi

## Tech used
- HTML, CSS, JavaScript
- Google Gemini API (Gemini 3.5 Flash-Lite)
- Cloudflare Workers (API key secret rakhne ke liye)
- Web Speech API (voice)
- GitHub Pages (hosting)

## How it works
Browser → Cloudflare Worker → Gemini API

## How to use
1. Live demo link kholo.
2. Message likho ya 🎤 dabakar bolo (Chrome recommended).
3. Files ke liye 📎 dabao, phir ➤.

## Limitations
- Free tier ki per minute aur per day limit hai.
- Page refresh karne par chat mit jaati hai.
- Private documents upload na karein. Free tier ka data Google apne products sudhaarne ke liye use kar sakta hai.
