# English Siksha - Features Documentation

## 📋 Current Features (v0.1.0)

### 🏠 Home Section
The landing page welcomes users with:
- **Welcome Message**: Bilingual greeting in English and Sinhala
- **Feature Cards**: Quick navigation to main sections
  - Lessons (පාඩම්)
  - Vocabulary (වචන භාණ්ඩාගාරය)
  - Practice (පුහුණු වීම)
- **Quick Tip Box**: Daily learning motivation
- **Visual Design**: Warm, inviting color scheme with gradient backgrounds

**User Experience:**
- Single click navigation to any section
- Clear visual hierarchy
- Responsive on all devices
- Sinhala font support throughout

---

### 📚 Lessons Section

#### Lesson Library
Currently includes **3 comprehensive lessons**:

1. **Basic Greetings (මූලික ආචාර)**
   - Hello/Hi usage
   - Time-based greetings (Good morning, afternoon, evening)
   - Cultural context for Sinhala speakers
   - Multiple examples with translations

2. **Present Simple Tense (වර්තමාන සරල කාලය)**
   - Subject-verb agreement
   - Rules for I/You/We/They
   - Rules for He/She/It (adding s/es)
   - Practical examples
   - Common mistakes to avoid

3. **Common Adjectives (සාමාන්‍ය විශේෂණ)**
   - Size descriptors (Big/Small)
   - Temperature (Hot/Cold)
   - Usage in sentences
   - Opposites

#### Lesson Features
- **Structured Learning**: Each lesson has clear sections
- **Bilingual Content**: Every concept explained in both languages
- **Examples**: Real-world sentence examples
- **Tips**: Helpful learning hints in Sinhala
- **Visual Hierarchy**: Color-coded sections for easy navigation
- **Back Navigation**: Easy return to lesson list

#### Lesson Content Types
1. **Grammar Points**: Core concepts with explanations
2. **Examples**: Practical sentences showing usage
3. **Tips**: Learning advice and common pitfalls

---

### 📖 Vocabulary Section

#### Word Database
Currently includes **6 essential words** across categories:

**Relationships:**
- Family (පවුල) - "My family is big"
- Friend (මිතුරා) - "She is my friend"

**Objects:**
- Book (පොත) - "I read a book"

**Food & Drink:**
- Water (වතුර) - "Please give me water"

**Places:**
- House (නිවස) - "This is my house"
- School (පාසල) - "I go to school"

#### Vocabulary Features
- **Sinhala Translation**: Every word translated accurately
- **Pronunciation Guide**: IPA-style pronunciation help
- **Category Organization**: Words grouped by topic
- **Example Sentences**: Bilingual usage examples
- **Visual Cards**: Beautiful, card-based layout
- **Audio Button**: UI prepared for future audio feature

#### Card Layout
Each vocabulary card includes:
- English word (large, prominent)
- Sinhala translation
- Pronunciation guide
- Category tag
- Example sentence in both languages
- Audio icon (for future feature)

---

### 🎯 Practice Section

#### Quiz System
Currently includes **3 questions** covering:
1. Grammar (Present simple tense)
2. Greetings (Time-based)
3. Vocabulary (Opposites)

#### Quiz Features
- **Multiple Choice**: 4 options per question
- **Bilingual Questions**: Questions in both languages
- **Instant Feedback**: See results immediately
- **Detailed Explanations**: Why answers are correct/incorrect
- **Score Tracking**: See your performance
- **Visual Feedback**: Green checkmarks, red X marks
- **Try Again**: Reset and retake the quiz

#### Quiz Flow
1. **Answer Selection**: Click any option to select
2. **Submit**: Submit all answers when ready
3. **Results View**: See score and detailed feedback
4. **Review**: Learn from mistakes with explanations
5. **Retry**: Take the quiz again to improve

#### Scoring System
- Total questions: 3
- Scoring: 1 point per correct answer
- Display: "X / 3" format
- Celebration: Special message for perfect score

---

### 🎨 Design Features

#### Color Scheme
- **Primary Colors**: Warm oranges and ambers
- **Secondary Colors**: Calming greens
- **Backgrounds**: Soft gradients (orange to yellow)
- **Accents**: Strategic use of colors for emphasis

#### Typography
- **Display Font**: Georgia (elegant, readable)
- **Body Font**: System fonts (fast loading)
- **Sinhala Font**: Noto Sans Sinhala (Google Fonts)
- **Font Sizes**: Hierarchical, accessible

#### Layout
- **Responsive Grid**: Adapts to all screen sizes
- **Card Design**: Modern, shadow-based cards
- **Sidebar Navigation**: Sticky navigation on desktop
- **Mobile-First**: Works perfectly on phones

#### Interactive Elements
- **Hover Effects**: Smooth transitions on buttons
- **Active States**: Clear indication of selection
- **Animations**: Subtle fade-ins and transitions
- **Icons**: Lucide React icons throughout

---

### 🌐 Internationalization

#### Sinhala Support
- **Unicode Sinhala**: Proper Unicode implementation
- **Font Loading**: Google Fonts for consistency
- **Dual Language**: Every feature has Sinhala support
- **Cultural Context**: Examples relevant to Sri Lanka

#### Language Display
- Primary language: English
- Support language: Sinhala (සිංහල)
- All headings: Bilingual
- All content: Dual language

---

### 📱 Responsive Design

#### Desktop (1024px+)
- Sidebar navigation (left)
- Wide content area (right)
- Multi-column grids
- Generous spacing

#### Tablet (768px - 1023px)
- Stacked sidebar (top)
- Responsive grids
- Adjusted spacing
- Touch-friendly buttons

#### Mobile (<768px)
- Full-width layout
- Single column
- Larger touch targets
- Optimized navigation

---

### ♿ Accessibility Features

- **Semantic HTML**: Proper HTML5 elements
- **ARIA Labels**: Screen reader support
- **Keyboard Navigation**: Tab through elements
- **Color Contrast**: WCAG compliant colors
- **Focus States**: Clear focus indicators
- **Readable Fonts**: Minimum 14px body text

---

### 🔧 Technical Features

#### Performance
- **Vite**: Lightning-fast development
- **Code Splitting**: Optimized bundles
- **Lazy Loading**: Future-ready for images
- **Minimal Dependencies**: Fast load times

#### State Management
- **React Hooks**: Modern state handling
- **Local State**: useState for simplicity
- **No External State Library**: Keeps it simple

#### Developer Experience
- **TypeScript**: Type safety throughout
- **Hot Reload**: Instant updates while coding
- **ESLint Ready**: Code quality tools
- **Clean Code**: Well-organized, commented

---

## 🚧 Planned Features (Future Versions)

### Phase 2
- [ ] User authentication
- [ ] Progress persistence
- [ ] 10+ more lessons
- [ ] 50+ vocabulary words
- [ ] Audio pronunciations
- [ ] Speaking exercises

### Phase 3
- [ ] Advanced grammar
- [ ] Writing practice
- [ ] Conversation practice
- [ ] Achievement badges
- [ ] Leaderboards
- [ ] Daily streaks

### Phase 4
- [ ] Mobile apps (iOS/Android)
- [ ] Offline mode
- [ ] AI tutor integration
- [ ] Speech recognition
- [ ] Community features
- [ ] Certification system

---

## 📊 Content Metrics (v0.1.0)

- **Lessons**: 3 complete lessons
- **Vocabulary**: 6 words across 4 categories
- **Quiz Questions**: 3 questions
- **Examples**: 20+ bilingual examples
- **Code Lines**: ~500 lines (App.tsx)
- **Components**: 8 functional components

---

## 🎯 Learning Path

Recommended progression:
1. Start with **Lessons** → Learn grammar
2. Build **Vocabulary** → Learn words
3. Test with **Practice** → Reinforce learning
4. Repeat and expand!

---

## 💡 Best Practices for Users

1. **Daily Practice**: Even 15 minutes helps
2. **Review Regularly**: Revisit old lessons
3. **Use Examples**: Practice making sentences
4. **Take Quizzes**: Test your understanding
5. **Be Patient**: Language learning takes time

---

## 🔍 Hidden Features

- Hover effects on all buttons
- Smooth page transitions
- Responsive touch targets
- Gradient backgrounds
- Custom scrollbars (browsers)
- Print-friendly styles

---

*This documentation will be updated as new features are added!*

**Version**: 0.1.0  
**Last Updated**: February 2026
