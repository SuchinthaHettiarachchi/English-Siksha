# English Siksha - Complete Setup & Deployment Guide

## 📚 Table of Contents
1. [Local Development Setup](#local-development-setup)
2. [Project Structure](#project-structure)
3. [Running the Application](#running-the-application)
4. [Deployment Options](#deployment-options)
5. [Adding New Content](#adding-new-content)
6. [Troubleshooting](#troubleshooting)

---

## 🚀 Local Development Setup

### Prerequisites
Make sure you have these installed on your computer:
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **Git** - [Download here](https://git-scm.com/)
- A code editor like **VS Code** - [Download here](https://code.visualstudio.com/)

### Step-by-Step Installation

#### 1. Clone or Download the Repository
```bash
# Option A: Using Git (if you have it)
git clone https://github.com/SuchinthaHettiarachchi/English-Siksha.git
cd English-Siksha

# Option B: Download ZIP from GitHub and extract it
# Then navigate to the folder in your terminal
```

#### 2. Install Dependencies
```bash
# This will install all required packages
npm install
```

Wait for the installation to complete. This might take a few minutes.

#### 3. Start Development Server
```bash
npm run dev
```

You should see output like:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

#### 4. Open in Browser
Open your browser and go to: `http://localhost:5173`

You should see the English Siksha app running! 🎉

---

## 📁 Project Structure

```
english-siksha/
│
├── src/                      # Source code
│   ├── App.tsx              # Main application component (ALL FEATURES)
│   ├── App.css              # Application styles & animations
│   ├── main.tsx             # Entry point
│   ├── index.css            # Global styles
│   └── vite-env.d.ts        # TypeScript definitions
│
├── public/                   # Static files (images, etc.)
│
├── index.html               # HTML template
├── package.json             # Dependencies & scripts
├── tsconfig.json            # TypeScript config
├── tailwind.config.ts       # Tailwind CSS config
├── vite.config.ts           # Vite bundler config
├── postcss.config.js        # PostCSS config
├── .gitignore               # Git ignore rules
└── README.md                # Project documentation
```

---

## 🎮 Running the Application

### Development Mode (for coding)
```bash
npm run dev
```
- Hot reload enabled (changes appear instantly)
- Runs on `http://localhost:5173`
- Best for development

### Build for Production
```bash
npm run build
```
- Creates optimized files in `dist/` folder
- Ready for deployment
- Smaller file sizes, faster loading

### Preview Production Build
```bash
npm run preview
```
- Test the production build locally
- Runs on `http://localhost:4173`

---

## 🌐 Deployment Options

### Option 1: Vercel (Recommended - Easiest)

1. Create account at [vercel.com](https://vercel.com)
2. Install Vercel CLI:
```bash
npm install -g vercel
```
3. Deploy:
```bash
vercel
```
4. Follow the prompts, and you're live!

**Or use GitHub integration:**
1. Push code to GitHub
2. Go to vercel.com
3. Click "Import Project"
4. Select your repository
5. Click "Deploy"

### Option 2: Netlify

1. Build the project:
```bash
npm run build
```
2. Go to [netlify.com](https://netlify.com)
3. Drag and drop the `dist` folder
4. Your site is live!

**Or use Netlify CLI:**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Option 3: GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

3. Deploy:
```bash
npm run deploy
```

### Option 4: Firebase Hosting

1. Install Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Login and initialize:
```bash
firebase login
firebase init hosting
```

3. Build and deploy:
```bash
npm run build
firebase deploy
```

---

## ✏️ Adding New Content

### Adding a New Lesson

Edit `src/App.tsx` and add to the `lessons` array:

```typescript
{
  id: '4',
  titleEn: 'Your Lesson Title',
  titleSi: 'ඔබේ පාඩමේ මාතෘකාව',
  descriptionSi: 'සිංහල විස්තරය',
  completed: false,
  content: [
    {
      type: 'grammar',
      en: 'English explanation',
      si: 'සිංහල පැහැදිලි කිරීම',
      examples: [
        { en: 'Example sentence', si: 'උදාහරණ වාක්‍යය' }
      ]
    }
  ]
}
```

### Adding Vocabulary Words

Add to the `vocabulary` array in `src/App.tsx`:

```typescript
{
  id: '7',
  en: 'Word',
  si: 'වචනය',
  pronunciation: 'wərd',
  category: 'Category Name',
  example: {
    en: 'Example sentence',
    si: 'උදාහරණ වාක්‍යය'
  }
}
```

### Adding Quiz Questions

Add to the `quizzes` array in `src/App.tsx`:

```typescript
{
  id: '4',
  question: 'Your question?',
  questionSi: 'ඔබේ ප්‍රශ්නය?',
  options: ['Option 1', 'Option 2', 'Option 3', 'Option 4'],
  correct: 0, // Index of correct answer (0-3)
  explanation: 'Why this is correct',
  explanationSi: 'මෙය නිවැරදි වන්නේ මන්දැයි'
}
```

---

## 🎨 Customizing the Design

### Changing Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    // Your color shades
    500: '#your-color',
  }
}
```

### Changing Fonts

Edit `index.html` to add Google Fonts, then update `tailwind.config.ts`:

```typescript
fontFamily: {
  'display': ['Your Font', 'serif'],
}
```

---

## 🐛 Troubleshooting

### Problem: `npm install` fails
**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and try again
rm -rf node_modules package-lock.json
npm install
```

### Problem: Port 5173 already in use
**Solution:**
```bash
# Kill the process or use different port
npm run dev -- --port 3000
```

### Problem: Sinhala fonts not showing
**Solution:**
- Check internet connection (fonts load from Google)
- Ensure `index.html` has the font link
- Clear browser cache

### Problem: Build fails
**Solution:**
```bash
# Check for TypeScript errors
npm run build

# Fix any errors shown in the terminal
```

### Problem: White screen after deployment
**Solution:**
- Check browser console for errors
- Ensure all assets are in the `dist` folder
- Check deployment platform logs

---

## 📱 Making it Mobile-Friendly

The app is already responsive! But to make it a PWA (Progressive Web App):

1. Create `public/manifest.json`:
```json
{
  "name": "English Siksha",
  "short_name": "E-Siksha",
  "description": "Learn English in Sinhala",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#f19e2c"
}
```

2. Add to `index.html`:
```html
<link rel="manifest" href="/manifest.json">
```

---

## 🔄 Updating the App

### Pulling Latest Changes
```bash
git pull origin main
npm install  # Install any new dependencies
npm run dev  # Test the changes
```

### Pushing Your Changes
```bash
git add .
git commit -m "Description of changes"
git push origin main
```

---

## 💡 Tips for Development

1. **Use the React DevTools** browser extension for debugging
2. **Save frequently** - the app auto-reloads on save
3. **Test on mobile** - use browser dev tools device mode
4. **Check console** for errors (F12 in browser)
5. **Read error messages** - they're usually helpful!

---

## 📞 Getting Help

- **GitHub Issues**: Report bugs or request features
- **Documentation**: Read the main README.md
- **Community**: Ask questions in GitHub Discussions

---

## 🎯 Next Steps

1. ✅ Get the app running locally
2. ✅ Explore the code and features
3. ✅ Add your own content (lessons, vocabulary)
4. ✅ Customize the design to your liking
5. ✅ Deploy to the web
6. ✅ Share with Sinhala-speaking English learners!

---

**Happy Coding! 🚀**

*ප්‍රෝග්‍රෑම් කිරීමේදී සතුටින් සිටින්න!*
