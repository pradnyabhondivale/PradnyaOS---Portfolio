# PradnyaOS 5.0 🖥️

Custom OS-style portfolio with Digital Twin AI — Pradnya Bhondivale · VJTI Mumbai

## Quick Start
```bash
npm install
npm run dev
# → http://localhost:5173
```

## Features
- 🥾 Boot screen with progress bar
- 👔 User type selection (Recruiter/Developer/Explorer) — personalises app order
- 🖥️ Full draggable OS desktop with dock
- 🤖 Context-aware AI twin chatbot (knows what window you have open)
- 📁 Projects with category filter + complexity sort + mini interactive demos
- 🧠 "Why this stack?" decision engine per project
- 🧬 Neural skill graph (SVG, clickable nodes)
- ⏳ Evolution tracker timeline
- ⚡ Full terminal (15+ commands, tab autocomplete, history ↑↓)
- 🏅 Achievement vault
- 📡 Contact form (configure EmailJS)
- 📊 Live stats dashboard
- 🔐 Dev mode (Shift+D)
- 🎮 Konami code: ↑↑↓↓←→←→BA
- 🥚 9 Easter eggs total

## Easter Eggs
1. Konami code: ↑↑↓↓←→←→BA
2. Press Shift+D — dev mode overlay
3. Click taskbar clock 3× — surprise
4. Terminal: whoami, matrix, sudo, konami
5. Terminal: ls -la secrets
6. Terminal: cat .hidden
7. Terminal: sudo make me a sandwich
8. Terminal: devmode
9. Terminal: easter (hint list)

## Activate Email (Contact Form)
1. Free account at https://www.emailjs.com
2. Add Gmail service → template with {{from_name}}, {{from_email}}, {{subject}}, {{message}}
3. Replace SVC/TMPL/KEY in src/components/windows/ContactWindow.jsx
4. npm i @emailjs/browser (already in package.json)
