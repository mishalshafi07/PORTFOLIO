# World-Class Personal Portfolio - Mohammed Mishal S

A visually stunning, recruiter-friendly, high-performance personal portfolio built for **Mohammed Mishal S** (Full Stack Developer | Cyber Security Analyst | AI & Machine Learning Enthusiast) based in Doha, Qatar.

Inspired by Apple, Stripe, Linear, Vercel, Framer, and Awwwards-winning websites.

---

## 🚀 Key Features

- **Cinematic Hero Section**: Large animated headline with live cycling typing roles, location badges, particle canvas background, and quick CTAs.
- **Interactive Command Palette (`Ctrl + K` or `⌘K`)**: Fast keyboard-driven navigation, section jumping, theme toggle, and project search.
- **Filterable & Searchable Projects**: Deep-dive modals with architecture breakdowns, technology badges, live showcase links, and source code triggers.
- **Visual Skill Matrix**: Categorized tech stack (Python, Java, React, TypeScript, CNN/LSTM, OWASP Security, MySQL, MongoDB, Node.js) with animated proficiency indicators.
- **Interactive Timeline**: 6-Month Cybersecurity & Full Stack Internship + 3-Month Computer Operator Internship timelines.
- **Achievements & Certifications**: Animated cards for IBM RDBMS Certification, YIP 6.0 Shortlist, Intercollege IT Fest, and IT Quiz Championship.
- **Recruiter CV Modal**: Instant resume preview with print capability and PDF request option.
- **Contact & Map Integration**: Interactive contact form with EmailJS integration, direct email copy action, and embedded Doha Google Map.
- **Utility & Polish**: Dark/Light mode toggle, custom smooth follower cursor, scroll progress bar, PWA support, Open Graph tags, JSON-LD Schema markup.

---

## 🛠️ Tech Stack

- **Core**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, Custom Glassmorphism, CSS Grid & Utility tokens
- **Animations**: Framer Motion, GSAP, HTML5 Canvas Particles, Canvas Confetti
- **Icons**: Lucide React, React Icons
- **Integrations**: EmailJS Browser, Google Maps Embed
- **SEO & PWA**: JSON-LD Schema, Open Graph, Sitemap XML, Robots.txt, PWA Manifest

---

## 📂 Project Structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   ├── manifest.json
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   │   └── images/
│   │       ├── cyberbullying-ai.png
│   │       ├── pragmatic-behaviour-ai.png
│   │       ├── hospital-management.png
│   │       └── cyber-threat-intelligence.png
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── ScrollProgress.tsx
│   │   │   ├── CommandPalette.tsx
│   │   │   └── CustomCursor.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Experience.tsx
│   │   │   ├── Achievements.tsx
│   │   │   ├── Leadership.tsx
│   │   │   ├── Languages.tsx
│   │   │   ├── Services.tsx
│   │   │   └── Contact.tsx
│   │   └── ui/
│   │       ├── ParticleCanvas.tsx
│   │       ├── GlowingCard.tsx
│   │       ├── ProjectModal.tsx
│   │       └── ResumeModal.tsx
│   ├── data/
│   │   └── portfolioData.ts
│   ├── types/
│   │   └── portfolio.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
└── README.md
```

---

## 📦 Installation & Setup

1. **Clone or navigate to project directory**:
   ```bash
   cd c:/xampp/htdocs/portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start local development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

---

## 🌐 Environment Variables (Optional EmailJS Setup)

To connect live EmailJS contact form submissions, create a `.env` file in the root directory:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

---

## 🌟 License & Contact

Designed & Developed for **Mohammed Mishal S**  
📍 Doha, Qatar (Residence Visa)  
📧 mishalshafi07@gmail.com  
📞 +974 74403661  
🔗 [LinkedIn](https://www.linkedin.com/in/mishal-shafi-513455393) | [GitHub](https://github.com/mishalshafi07)
