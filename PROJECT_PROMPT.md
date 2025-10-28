# Business Name Generator - React Application Prompt

## Project Overview
Build a modern, professional React-only front-end application that helps aspiring entrepreneurs generate creative and memorable business names for their startups.

## Target Avatar
**Aspiring Entrepreneurs** who are:
- Starting their first business or side hustle
- Looking for creative, brandable business names
- Need inspiration and validation for naming ideas
- Want a quick, intuitive tool without complexity
- Value modern, professional design aesthetics

## Core Features

### 1. Name Generation
- **Industry/Category Selection**: Dropdown or tags for different business types (Tech, Food & Beverage, Consulting, E-commerce, Health & Wellness, Creative Services, etc.)
- **Keyword Input**: Allow users to input 1-3 keywords that represent their business vision
- **Style Preferences**: Options like Modern, Classic, Playful, Professional, Innovative, Minimalist
- **Generate Button**: Clear CTA to generate multiple name suggestions (8-12 names per generation)
- **Regenerate Option**: Quick way to get fresh suggestions

### 2. Name Display & Interaction
- **Grid/Card Layout**: Display generated names in clean, scannable cards
- **Favorite/Save Feature**: Heart icon to save favorite names to a collection
- **Copy to Clipboard**: One-click copy functionality for each name
- **Domain Availability Hint**: Visual indicator (mock or real check) showing if .com domain might be available
- **Name Variations**: Show alternative spellings or related suggestions

### 3. Saved Names Collection
- **Favorites List**: Persistent storage (localStorage) of saved names
- **Export Options**: Download favorites as text/PDF or share via email
- **Notes Field**: Allow users to add notes to saved names
- **Comparison View**: Side-by-side comparison of favorite names

### 4. Additional Value-Add Features
- **Name Analysis**: Show character count, pronunciation difficulty, memorability score
- **Logo Color Suggestions**: Suggest 2-3 color palettes that match the name vibe
- **Tagline Generator**: Optional tagline suggestions for selected names
- **Social Media Handle Preview**: Show how the name looks as @handle

## Technical Stack

### Required Technologies
- **React 18+** with functional components and hooks
- **Vite** for fast development and build tooling
- **TailwindCSS** for utility-first styling
- **Lucide React** for modern, consistent icons
- **React Router** (if multi-page navigation needed)

### Recommended Libraries
- **Framer Motion**: For smooth animations and transitions
- **React Hot Toast** or **Sonner**: For elegant notifications
- **Zustand** or **Context API**: For state management (favorites, preferences)
- **React Hook Form**: For any form inputs (if needed)
- **clsx** or **cn utility**: For conditional className management

## Design System

### Color Palette
- **Primary**: Modern blue/purple gradient (#6366f1 to #8b5cf6) or teal (#14b8a6)
- **Secondary**: Complementary accent color (#f59e0b or #ec4899)
- **Neutral**: Clean grays for text and backgrounds (#f9fafb, #1f2937, #6b7280)
- **Success**: Green for positive actions (#10b981)
- **Background**: Light mode with subtle gradients or mesh backgrounds

### Typography
- **Headings**: Inter, Poppins, or Space Grotesk (bold, modern)
- **Body**: Inter or System UI (clean, readable)
- **Generated Names**: Display font like Outfit, Sora, or Lexend for impact

### UI Components
- **Cards**: Elevated with subtle shadows, rounded corners (rounded-xl)
- **Buttons**: 
  - Primary: Gradient or solid with hover effects
  - Secondary: Outlined or ghost style
  - Icon buttons: Minimal with hover states
- **Inputs**: Clean with focus states, proper labels
- **Animations**: 
  - Fade-in for generated names
  - Smooth transitions on hover
  - Micro-interactions for favorites/copy actions
  - Loading states with skeleton screens or spinners

### Layout
- **Responsive**: Mobile-first design (works on 320px to 4K)
- **Hero Section**: 
  - Compelling headline: "Find Your Perfect Business Name"
  - Subheading explaining the value proposition
  - Immediate CTA to start generating
- **Generator Section**: Center-focused with clear hierarchy
- **Results Grid**: 2-column mobile, 3-4 column desktop
- **Sidebar/Modal**: For saved favorites (slide-in drawer on mobile)

## User Experience Flow

1. **Landing**: User sees hero with clear value proposition and CTA
2. **Input**: User selects industry, enters keywords, chooses style
3. **Generate**: Click generates 8-12 names with smooth animation
4. **Explore**: User browses results, hovers for details, saves favorites
5. **Refine**: User adjusts inputs or regenerates for more options
6. **Save**: User reviews favorites, adds notes, exports list
7. **Exit**: User leaves with saved names (persisted in localStorage)

## Name Generation Logic

### Algorithm Approach (Client-Side)
Since this is front-end only, implement creative name generation using:

1. **Combination Methods**:
   - Prefix + Keyword + Suffix
   - Keyword blending (portmanteau)
   - Alliteration patterns
   - Rhyming combinations
   - Industry-specific terminology

2. **Word Banks**:
   - Action verbs (Launch, Spark, Rise, Flow, etc.)
   - Descriptive adjectives (Swift, Bold, Pure, etc.)
   - Suffixes (-ify, -ly, -hub, -lab, -co, -io, etc.)
   - Prefixes (Pro-, Next-, Smart-, etc.)

3. **Style Modifiers**:
   - Modern: Tech-inspired, short, vowel-ending
   - Classic: Traditional, full words, established feel
   - Playful: Alliteration, rhymes, fun spellings
   - Professional: Clear, authoritative, industry terms

4. **Randomization**: Use seeded randomness for variety while maintaining quality

## Quality Standards

### Code Quality
- Clean, modular component structure
- Custom hooks for reusable logic
- Proper TypeScript types (if using TS)
- Commented code for complex logic
- Consistent formatting (Prettier)

### Performance
- Lazy loading for routes/components
- Optimized re-renders (React.memo where needed)
- Debounced inputs for real-time features
- Fast generation (<500ms perceived time)

### Accessibility
- Semantic HTML elements
- ARIA labels for interactive elements
- Keyboard navigation support
- Sufficient color contrast (WCAG AA)
- Focus indicators on all interactive elements

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Responsive breakpoints: 320px, 640px, 768px, 1024px, 1280px

## File Structure
```
namegeneratorapp/
├── public/
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Hero.jsx
│   │   ├── NameGenerator.jsx
│   │   ├── NameCard.jsx
│   │   ├── FavoritesList.jsx
│   │   ├── FilterControls.jsx
│   │   └── ui/
│   │       ├── Button.jsx
│   │       ├── Input.jsx
│   │       └── Card.jsx
│   ├── hooks/
│   │   ├── useNameGenerator.js
│   │   ├── useFavorites.js
│   │   └── useLocalStorage.js
│   ├── utils/
│   │   ├── nameGenerator.js
│   │   ├── wordBanks.js
│   │   └── helpers.js
│   ├── data/
│   │   ├── industries.js
│   │   └── styles.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Success Metrics
- **User Engagement**: Users generate at least 3 sets of names per session
- **Favorites**: 60%+ of users save at least one name
- **Mobile Usage**: Fully functional on mobile devices
- **Load Time**: Initial load under 2 seconds
- **User Delight**: Smooth animations, instant feedback, professional feel

## Future Enhancements (V2)
- AI-powered name generation (API integration)
- Real domain availability checking
- Logo mockup generator
- Name trademark search
- User accounts and cloud storage
- Collaborative naming sessions
- Name voting/feedback from team members
- Multi-language support

## Deliverables
1. Fully functional React application
2. Responsive design (mobile, tablet, desktop)
3. Clean, documented code
4. README with setup instructions
5. Deployed version (Netlify/Vercel) - optional but recommended

---

## Getting Started Commands
```bash
# Create new Vite + React project
npm create vite@latest namegeneratorapp -- --template react

# Install dependencies
cd namegeneratorapp
npm install

# Install additional packages
npm install tailwindcss postcss autoprefixer
npm install lucide-react framer-motion react-hot-toast zustand

# Initialize Tailwind
npx tailwindcss init -p

# Start development server
npm run dev
```

## Design Inspiration Keywords
- Clean and minimal
- Gradient accents
- Card-based layouts
- Smooth animations
- Professional yet approachable
- Trust-building design
- Clear call-to-actions
- Delightful micro-interactions
- Modern SaaS aesthetic
- Startup-friendly vibe
#!/bin/bash
# Instructions for Mac users:
# Download git-push.sh
# chmod +x git-push.sh
# ./git-push.sh

echo "Running Git Push Script"
echo "=========================================="
echo ""

# Prompt for repository name
read -p "Enter GitHub repository (format: fenago/medical): " repo_name

# Validate input format
if ! echo "$repo_name" | grep -qE '^[^/]+/[^/]+$'; then
    echo "ERROR: Invalid format. Please use format: fenago/medical"
    echo "Do NOT include https://github.com/"
    read -p "Press Enter to exit..."
    exit 1
fi

# Construct full repository URL
repo_url="https://github.com/${repo_name}.git"
echo ""
echo "Repository URL: $repo_url"
echo ""

# Check if .git directory exists
if [ -d .git ]; then
    echo "Git repository already exists."
    read -p "Do you want to reinitialize it? This will keep your files but reset Git history. (Y/N): " reinit
    if [[ "${reinit,,}" == "y" ]]; then
        echo "Removing existing .git directory..."
        rm -rf .git
        echo "Initializing new Git repository with main branch..."
        git init -b main
        echo ""
    fi
else
    echo "No Git repository found."
    read -p "Initialize new Git repository? (Y/N): " first_time
    if [[ "${first_time,,}" == "y" ]]; then
        echo "Initializing new Git repository with main branch..."
        git init -b main
        echo ""
    fi
fi

echo "Setting remote repository..."
git remote remove origin 2>/dev/null
git remote add origin "$repo_url"
echo ""

echo "Checking current status..."
git status
echo ""

# Detect current branch
current_branch=$(git branch --show-current)
echo "Current branch: $current_branch"

# If on master, ask to rename to main
if [[ "${current_branch,,}" == "master" ]]; then
    echo ""
    echo "WARNING: You are on 'master' branch, not 'main'."
    read -p "Rename 'master' to 'main'? (Y/N): " rename_branch
    if [[ "${rename_branch,,}" == "y" ]]; then
        git branch -M main
        current_branch="main"
        echo "Branch renamed to main"
    fi
fi

echo ""
echo "Adding all files except those in .gitignore..."
git add .
echo ""

echo "Committing changes..."
read -p "Enter commit message (or press Enter for default message): " commit_msg
if [ -z "$commit_msg" ]; then
    git commit -m "Fixed TypeScript errors and added Google Analytics integration"
else
    git commit -m "$commit_msg"
fi

echo ""
echo "WARNING: This will FORCE PUSH to the repository, potentially overwriting remote changes."
echo "This makes the remote repository match your local repository exactly."
read -p "Are you sure you want to force push? (Y/N): " confirm

if [[ "${confirm,,}" == "y" ]]; then
    echo "Pushing to GitHub repository: $repo_url"
    git push -f -u origin "$current_branch"
else
    echo "Force push canceled."
    exit 1
fi

echo ""
echo "Done!"
echo "=========================================="
read -p "Press Enter to exit..."
