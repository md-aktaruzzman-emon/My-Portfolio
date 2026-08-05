<p align="center">
  <img src="./public/banner.jpg" alt="Md. Aktaruzzman Emon — Developer Portfolio Banner" width="100%" />
</p>

# 🚀 Md. Aktaruzzman Emon — Developer Portfolio

![React 19](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-38BDF8?style=for-the-badge&logo=tailwind-css&logoColor=black)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.0-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![License MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)

A production-ready, highly performant engineering portfolio built for **Md. Aktaruzzman Emon**, a Computer Science undergraduate specializing in **Systems Programming**, **Defensive Cybersecurity**, and **Software Engineering**. 

Inspired by the design principles of Vercel, Linear, and Raycast, this portfolio features dynamic mouse spotlights, custom terminal loading simulations, a dual-accent theme system, and real GitHub repository integrations.

---

## 🔗 Contact & Profile Links

* **GitHub Profile**: [@md-aktaruzzman-emon](https://github.com/md-aktaruzzman-emon)
* **Email Address**: [mdaktaruzzman1156@gmail.com](mailto:mdaktaruzzman1156@gmail.com)
* **LinkedIn**: [Connect on LinkedIn](https://www.linkedin.com/in/mdaktaruzzmanemon/)
* **Featured Repo**: [Database-Project (DRRMS)](https://github.com/md-aktaruzzman-emon/Database-Project)

---

## ✨ Features

* **⚡ Fast & Lightweight**: Powered by React 19 and Vite with instant HMR and a production build time under 400ms.
* **🎨 Dual-Accent Theme System**: Toggle between **Developer Dark** (Sky Blue & Violet accents) and **Defensive Security** (Cyber Emerald Green) with instant CSS variable propagation and `localStorage` persistence.
* **🔍 Search Command Palette (`Ctrl+K` / `Cmd+K`)**: Interactive command search hub with fuzzy filtering, keyboard navigation (`Up`, `Down`, `Enter`), section shortcuts, and email copy actions.
* **🖱️ Mouse Spotlight Effect**: Cards feature dynamic radial cursor-tracking spotlights and highlight borders (`SpotlightCard`).
* **💻 Interactive Terminal Simulation**: Hero section incorporates a GCC compiler simulation rendering low-level C socket interceptor code.
* **📊 GitHub Contribution Board**: Simulated dark-mode activity grid displaying open-source contribution density.
* **📂 Real Project Integration**: Directly showcases real public GitHub repositories (`Database-Project`, `-DSA-Journey`, `Systems-Security-Practice`) with graceful fallback for unhosted demos.
* **📱 Responsive & Accessible**: Fully mobile-optimized with smooth drawer menus, keyboard accessibility, and semantic HTML5.
* **🚀 SEO Optimized**: Built-in OpenGraph cards, Twitter cards, meta tags, and structured JSON-LD schemas.

---

## 🛠️ Technology Stack

| Category | Technology |
| :--- | :--- |
| **Framework** | [React 19](https://react.dev/) & [Vite](https://vite.dev/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) & CSS Custom Properties |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) |
| **Icons** | [Lucide React](https://lucide.dev/) & Custom SVG Brand Icons |
| **Fonts** | Plus Jakarta Sans & Fira Code |

---

## 📁 Folder Architecture

```text
portfolio/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/           # Icons and visual assets
│   ├── components/       # Reusable UI components
│   │   ├── BackToTop.jsx
│   │   ├── CommandPalette.jsx
│   │   ├── CustomIcons.jsx    # SVG icons for GitHub & LinkedIn
│   │   ├── GridBackground.jsx  # Layered grid and ambient glows
│   │   ├── LoadingScreen.jsx   # Boot-up progress loader
│   │   ├── SpotlightCard.jsx   # Dynamic mouse spotlight container
│   │   └── Toast.jsx           # Notification alerts
│   ├── data/
│   │   └── portfolioData.js    # Single source of truth for personal data
│   ├── hooks/
│   │   ├── useMouseSpotlight.js
│   │   └── useScrollProgress.js
│   ├── layout/
│   │   └── Layout.jsx          # Shell with scroll bar & global keydown listener
│   ├── sections/         # Page sections
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── LearningJourney.jsx
│   │   ├── Workflow.jsx
│   │   ├── Experience.jsx
│   │   ├── GithubStats.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── styles/
│   │   └── index.css      # Tailwind CSS v4 setup & theme variables
│   ├── App.jsx
│   └── main.jsx
├── index.html            # SEO & JSON-LD structured data
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js (v18+) installed on your machine.

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/md-aktaruzzman-emon/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the local development server**:
   ```bash
   npm run dev
   ```
   *(On Windows PowerShell, if script execution is disabled, use `npm.cmd run dev`)*

4. **Build for production**:
   ```bash
   npm run build
   ```

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## ✉️ Contact

**Md. Aktaruzzman Emon**  
* Email: [mdaktaruzzman1156@gmail.com](mailto:mdaktaruzzman1156@gmail.com)  
* GitHub: [@md-aktaruzzman-emon](https://github.com/md-aktaruzzman-emon)  
* LinkedIn: [Connect on LinkedIn](https://www.linkedin.com/in/mdaktaruzzmanemon/)
