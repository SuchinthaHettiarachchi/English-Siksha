# 🚀 English Siksha - Quick Start

## Get Started in 3 Minutes!

### Step 1: Install Node.js
If you don't have Node.js installed:
1. Go to https://nodejs.org/
2. Download the LTS version
3. Install it (just click Next, Next, Finish)

### Step 2: Open Terminal/Command Prompt
- **Windows**: Press `Win + R`, type `cmd`, press Enter
- **Mac**: Press `Cmd + Space`, type `terminal`, press Enter
- **Linux**: Press `Ctrl + Alt + T`

### Step 3: Navigate to Project Folder
```bash
cd path/to/english-siksha
```
Replace `path/to/english-siksha` with your actual folder path.

### Step 4: Install Dependencies
```bash
npm install
```
Wait for it to complete (may take 2-3 minutes).

### Step 5: Start the App
```bash
npm run dev
```

### Step 6: Open in Browser
Open your browser and go to: **http://localhost:5173**

**🎉 That's it! Your app is running!**

---

## What You Get

✅ **4 Main Sections:**
1. **Home** - Overview and quick access
2. **Lessons** - 3 complete lessons with examples
3. **Vocabulary** - 6 categorized words with pronunciations
4. **Practice** - Interactive quiz with instant feedback

✅ **Features:**
- Beautiful, responsive design
- Sinhala language support
- Interactive learning
- Progress tracking (in quiz)
- Mobile-friendly

---

## Quick Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Customization Quick Tips

### Add a New Lesson
1. Open `src/App.tsx`
2. Find the `lessons` array (around line 50)
3. Copy an existing lesson object
4. Modify the content
5. Save - changes appear instantly!

### Add Vocabulary Words
1. Open `src/App.tsx`
2. Find the `vocabulary` array (around line 100)
3. Add new words following the format
4. Save!

### Change Colors
1. Open `tailwind.config.ts`
2. Modify the `colors` object
3. Save and see changes!

---

## Need Help?

📖 **Read the full documentation:**
- `README.md` - Complete project overview
- `SETUP_GUIDE.md` - Detailed setup and deployment
- `CONTRIBUTING.md` - How to contribute

🐛 **Found a bug?**
- Open an issue on GitHub

💡 **Have an idea?**
- Create a feature request on GitHub

---

## Deployment (5 minutes)

### Easiest Way - Vercel:
```bash
npm install -g vercel
vercel
```
Follow prompts, get a live URL!

### Alternative - Netlify:
```bash
npm run build
```
Go to netlify.com, drag & drop the `dist` folder.

---

## Project Structure

```
english-siksha/
├── src/
│   ├── App.tsx          ← Main app (edit this!)
│   ├── App.css          ← Styles
│   └── main.tsx         ← Entry point
├── index.html           ← HTML template
├── package.json         ← Dependencies
├── tailwind.config.ts   ← Styling config
└── README.md            ← Full docs
```

---

## Troubleshooting

**Port already in use?**
```bash
npm run dev -- --port 3000
```

**Installation fails?**
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**Sinhala fonts not showing?**
- Check internet connection
- Clear browser cache

---

## Next Steps

1. ✅ Explore all features
2. ✅ Add your own content (lessons, vocabulary)
3. ✅ Customize the design
4. ✅ Deploy to the web
5. ✅ Share with learners!

**Happy Learning & Coding! 🎓**

*ඉගෙනීමට සහ ප්‍රෝග්‍රෑම් කිරීමට සුභ පැතුම්!*
