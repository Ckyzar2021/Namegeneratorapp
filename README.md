# Business Name Generator 🚀

A modern, professional React application that helps aspiring entrepreneurs generate creative and memorable business names for their startups.

![Business Name Generator](https://img.shields.io/badge/React-18.3-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### Core Functionality
- **Smart Name Generation** - Generate 12 unique business names based on your inputs
- **Industry Selection** - Choose from 10+ industry categories (Tech, Food, Consulting, etc.)
- **Style Preferences** - Pick your naming style (Modern, Classic, Playful, Professional, etc.)
- **Keyword Input** - Enter custom keywords to personalize your results
- **Instant Results** - Get names in under 500ms

### User Experience
- **Favorites System** - Save your favorite names with localStorage persistence
- **Domain Availability Hints** - Visual indicators for potential .com availability
- **Social Handle Preview** - See how names look as @handles
- **Copy to Clipboard** - One-click copy functionality
- **Export Favorites** - Download your saved names as a text file
- **Responsive Design** - Works perfectly on mobile, tablet, and desktop

### Design
- **Modern UI** - Clean, professional design with gradient accents
- **Smooth Animations** - Powered by Framer Motion
- **Toast Notifications** - Elegant feedback for user actions
- **Custom Scrollbar** - Branded purple gradient scrollbar
- **Accessibility** - Keyboard navigation and ARIA labels

## 🛠️ Tech Stack

- **React 18.3** - Modern functional components with hooks
- **Vite 5.4** - Lightning-fast build tool
- **TailwindCSS 3.4** - Utility-first CSS framework
- **Framer Motion 11** - Production-ready animation library
- **Lucide React** - Beautiful, consistent icons
- **React Hot Toast** - Elegant toast notifications
- **Zustand** - Lightweight state management (via custom hooks)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd namegeneratorapp
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🌐 Deployment

This project is ready for deployment to Netlify, Vercel, or any static hosting platform.

### Quick Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

**Manual Deployment:**
1. Push your code to GitHub
2. Connect your repository to Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy!

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

## 📁 Project Structure

```
namegeneratorapp/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Hero.jsx              # Landing hero section
│   │   ├── FilterControls.jsx    # Input controls for generation
│   │   ├── NameGenerator.jsx     # Results display component
│   │   ├── NameCard.jsx          # Individual name card
│   │   ├── FavoritesList.jsx     # Saved favorites view
│   │   └── ui/
│   │       ├── Button.jsx        # Reusable button component
│   │       ├── Input.jsx         # Reusable input component
│   │       └── Card.jsx          # Reusable card component
│   ├── hooks/
│   │   ├── useNameGenerator.js   # Name generation logic
│   │   ├── useFavorites.js       # Favorites management
│   │   └── useLocalStorage.js    # localStorage wrapper
│   ├── utils/
│   │   └── nameGenerator.js      # Core generation algorithms
│   ├── data/
│   │   ├── industries.js         # Industry and style data
│   │   └── wordBanks.js          # Word banks for generation
│   ├── App.jsx                   # Main app component
│   ├── main.jsx                  # React entry point
│   └── index.css                 # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🎨 Name Generation Algorithm

The app uses multiple generation strategies:

1. **Prefix + Suffix** - Combines style-specific prefixes/suffixes with keywords
2. **Action-Based** - Uses action verbs with industry terms
3. **Descriptive** - Pairs descriptive words with keywords
4. **Portmanteau** - Blends two words together
5. **Industry-Specific** - Uses industry terminology
6. **Letter Variations** - Creates variations with vowel swaps

## 💾 Data Persistence

- Favorites are stored in browser localStorage
- Data persists across sessions
- No backend required

## 🎯 Usage

1. **Enter a keyword** (optional) - e.g., "cloud", "fresh", "swift"
2. **Select your industry** - Choose from Tech, Food, Consulting, etc.
3. **Pick a style** - Modern, Classic, Playful, Professional, etc.
4. **Click "Generate Names"** - Get 12 unique suggestions
5. **Save favorites** - Click the heart icon on names you like
6. **Export** - Download your favorites list

## 🌟 Future Enhancements

- [ ] AI-powered name generation via API
- [ ] Real-time domain availability checking
- [ ] Logo mockup generator
- [ ] Trademark search integration
- [ ] User accounts with cloud storage
- [ ] Team collaboration features
- [ ] Multi-language support
- [ ] Name voting/feedback system

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 👨‍💻 Author

Built with ❤️ for aspiring entrepreneurs

---

**Happy Naming! 🎉**
