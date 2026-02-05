# English Siksha Pro 🚀

**A Duolingo-style language learning app for English & Sinhala**

Learn English from Sinhala or Sinhala from English with an interactive, gamified experience!

![Version](https://img.shields.io/badge/Version-2.0.0-success)
![React](https://img.shields.io/badge/React-18.2-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue)
![Tailwind](https://img.shields.io/badge/TailwindCSS-3.4-cyan)

## ✨ Features

### 🔐 **Authentication System**
- User login and signup
- Demo account for testing
- Session management
- Secure user data handling

### 👤 **User Profile Management**
- Edit personal information (name, phone, location)
- View learning statistics
- Track progress and achievements
- See XP and level progression
- View completed lessons

### 📚 **Duolingo-Style Learning Path**
- **Multiple Units**: Organized by topics (Basics, Food & Drinks, Family, etc.)
- **Progressive Difficulty**: Unlock lessons as you progress
- **Star Rating System**: Earn 1-3 stars based on performance
- **XP Rewards**: Gain experience points for completing lessons

### 🎮 **Interactive Lesson Types**
1. **Translate English to Sinhala**: Learn Sinhala equivalents
2. **Translate Sinhala to English**: Practice English translations
3. **Choose Correct Answer**: Multiple choice questions
4. **Fill in the Blanks**: Complete sentences
5. **Match Pairs**: Connect related items
6. **Listen & Type**: Audio pronunciation practice (UI ready)

### ❤️ **Hearts System**
- Start with 5 hearts
- Lose 1 heart for wrong answers
- Can't continue lessons without hearts
- Encourages careful learning

### 🔥 **Streak & Gamification**
- **Daily Streaks**: Track consecutive learning days
- **Achievements**: Unlock badges for milestones
- **Gems**: Collect rewards
- **Leaderboard**: Compete with other learners
- **Level System**: Progress through levels (500 XP per level)

### 📊 **Progress Tracking**
- Visual progress bars in lessons
- Statistics dashboard
- Completed lessons tracker
- XP to next level counter
- Achievement showcase

### 🎨 **Beautiful UI/UX**
- Duolingo-inspired design
- Green & orange color scheme
- Smooth animations
- Responsive on all devices
- Sinhala font support (Noto Sans Sinhala)
- Clean, modern interface

## 📋 Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- npm (comes with Node.js)

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open Browser
Go to `http://localhost:5173`

### 4. Login
Use the demo account:
- **Email**: kasun@example.com
- **Password**: any password

Or create a new account!

## 📁 Project Structure

```
english-siksha-pro/
├── src/
│   ├── App.tsx              # Main app logic & state
│   ├── components.tsx       # All UI components
│   ├── App.css              # Styles & animations
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── index.html              # HTML template
├── package.json            # Dependencies
├── tailwind.config.ts      # Tailwind config
├── tsconfig.json           # TypeScript config
└── vite.config.ts          # Vite config
```

## 🎓 How to Use

### For Learners:

1. **Sign Up/Login**
   - Create account or use demo
   - Set up your profile

2. **Start Learning**
   - Begin with "Basics" unit
   - Complete lessons sequentially
   - Unlock new units by progressing

3. **Complete Lessons**
   - Read questions carefully
   - Choose/type answers
   - Learn from explanations
   - Earn XP and stars

4. **Track Progress**
   - Check your profile for stats
   - View achievements
   - See leaderboard ranking
   - Maintain your streak

### For Developers:

#### Adding New Lessons

Edit `src/App.tsx` and add to the `lessons` array in a unit:

```typescript
{
  id: '1-4',
  unitId: '1',
  title: 'Your Lesson',
  titleSi: 'ඔබේ පාඩම',
  type: 'translate-en-si',
  difficulty: 2,
  xpReward: 15,
  locked: false,
  completed: false,
  stars: 0,
  questions: [
    {
      id: 'q12',
      type: 'translate-en-si',
      question: 'Translate to Sinhala: Hello',
      correctAnswer: 'හෙලෝ',
      options: ['හෙලෝ', 'ආයුබෝවන්', 'සුබ දවසක්', 'හායි'],
      explanation: 'Explanation here',
      explanationSi: 'සිංහල පැහැදිලි කිරීම'
    }
  ]
}
```

#### Adding New Units

```typescript
{
  id: '4',
  title: 'Travel',
  titleSi: 'සංචාර',
  color: 'bg-purple-500',
  locked: true,
  lessons: []
}
```

## 🎨 Customization

### Change Colors

Edit `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    500: '#your-color',
    // ... other shades
  }
}
```

### Add Lesson Types

Add new question types in the `LessonType` type and create handlers in the lesson screen.

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload dist folder to Netlify
```

### GitHub Pages
```bash
npm install --save-dev gh-pages
npm run build
gh-pages -d dist
```

## 🔧 Built With

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **Lucide React** - Icons
- **Framer Motion** - Animations (ready to use)

## 🎯 Learning Path

### Current Content

**Unit 1: Basics**
- Lesson 1: Greetings (3 questions)
- Lesson 2: Common Phrases (3 questions)
- Lesson 3: Numbers (2 questions)

**Unit 2: Food & Drinks**
- Lesson 1: Common Foods (3 questions)
- Lesson 2: At Restaurant (Locked)

**Unit 3: Family & Friends**
- Coming soon...

### Planned Content

- Animals & Nature
- Shopping & Money
- Time & Dates
- Directions & Places
- Work & School
- Health & Body
- Weather & Seasons
- Hobbies & Activities

## 🏆 Gamification Features

### XP System
- Earn XP for completing lessons
- 500 XP per level
- Different XP rewards based on difficulty

### Hearts System
- Start with 5 hearts
- Lose 1 heart per wrong answer
- Refill daily (future feature)

### Achievements
- First Steps: Complete first lesson
- On Fire!: 7-day streak
- More achievements unlockable

### Leaderboard
- Global ranking by XP
- See your position
- Compete with friends

## 📱 Mobile Support

Fully responsive design works on:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (<768px)

## ♿ Accessibility

- Semantic HTML
- Keyboard navigation
- ARIA labels (to be enhanced)
- Good color contrast
- Readable fonts

## 🔮 Future Enhancements

### Phase 1 (Next Updates)
- [ ] Audio pronunciation
- [ ] More lessons (50+ total)
- [ ] More units (10+ topics)
- [ ] Heart refill system
- [ ] Achievement system expansion

### Phase 2
- [ ] Backend integration (Firebase/Supabase)
- [ ] Real authentication
- [ ] Cloud data sync
- [ ] Social features
- [ ] Share progress

### Phase 3
- [ ] Mobile apps (React Native)
- [ ] Speech recognition
- [ ] AI tutor
- [ ] Conversation practice
- [ ] Certification system

## 🐛 Known Issues

- Progress resets on page reload (no backend yet)
- Audio buttons show but no actual audio
- Limited content (more lessons needed)
- No password recovery
- No email verification

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### Priority Contributions
- More lesson content
- Sinhala translations
- Audio recordings
- Bug fixes
- UI improvements

## 📄 License

MIT License - Free to use, modify, and distribute!

## 👤 Author

**Suchintha Hettiarachchi**
- GitHub: [@SuchinthaHettiarachchi](https://github.com/SuchinthaHettiarachchi)

## 🙏 Acknowledgments

- Inspired by Duolingo
- Built for Sri Lankan learners
- Community-driven content

## 📞 Support

- **Issues**: Report bugs on GitHub
- **Features**: Request features via Issues
- **Questions**: Open a Discussion

---

**Made with ❤️ for English & Sinhala learners**

*ඉංග්‍රීසි සහ සිංහල ඉගෙනුම්කරුවන් සඳහා ආදරයෙන් නිර්මාණය කරන ලදී*

---

## 🎮 Quick Commands

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Deployment
vercel              # Deploy to Vercel
netlify deploy      # Deploy to Netlify
```

## 📊 Stats

- **Components**: 7 major components
- **Screens**: 6 different screens
- **Lessons**: 5 complete lessons
- **Questions**: 11 practice questions
- **Code Lines**: ~1500 lines
- **Features**: 20+ features

---

**Version**: 2.0.0  
**Release Date**: February 2026  
**Status**: Production Ready ✅
