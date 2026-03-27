# EdGlide - Elite MBA Consulting Landing Page

A high-performance, mobile-first, **conversion-focused** landing page built with Next.js 14 and Tailwind CSS, featuring **Editorial Neo-Brutalism** design with premium scroll animations.

## 🎨 Design Philosophy

Premium brutalism with modern UX:

- **Editorial Neo-Brutalism**: Sharp borders, bold typography, institutional feel
- **Conversion-Focused**: Multiple CTAs throughout the journey
- **Smooth Animations**: Progressive content reveal on scroll
- **No Gating**: Direct access to Calendly booking

## ✨ Key Features

### 1. **Hero Section**
- Full-screen provocative headline: "Your 750 GMAT Will Not Save You"
- Subtle CSS-only background effect
- Primary CTA with premium hover effect (shadow + translate)
- Smooth fade-in animation on load

### 2. **Brutal Reality Engine**
- Asymmetrical 4-card bento grid with sharp 1px borders
- Staggered scroll animations (fade-in + slide-up)
- Data-driven MBA admissions reality content
- First card spans 2 columns, last card has dark background

### 3. **Mid-Scroll CTA #1**
- Strategic placement after reality check content
- "See How We Transform Applications"
- Smooth scroll to Calendly section

### 4. **Archive of Evidence**
- Medical/data report-style case studies
- 4 anonymized success stories from 2023-2024
- Sequential scroll animations per case
- Structured fields: Student Base, Metrics, Flaw, Intervention, Outcome

### 5. **Boundaries of Engagement**
- Transparent pricing: ₹1.8 Lakhs minimum
- Professional criteria outlined
- Builds trust without gating

### 6. **End CTA #2**
- "Ready to Build Your Competitive Edge?"
- Final conversion opportunity
- Smooth scroll to booking section

### 7. **Calendly Booking Section**
- Direct access (no qualification form)
- Lazy-loaded on scroll (performance optimized)
- Clean integration with EdGlide branding
- 700px height for full calendar visibility

## 🎯 Conversion Strategy

**Multiple touchpoints throughout the journey:**

1. **Hero CTA** - Immediate conversion opportunity for ready prospects
2. **Mid-Scroll CTA** - After establishing credibility with data
3. **End CTA** - Final push after viewing all evidence and pricing
4. **Direct Calendly** - No friction, no gating, immediate scheduling

Users can schedule a consultation at any point when they feel ready.

## 🎬 Scroll Animations

Built with native **Intersection Observer API** (no libraries):

- **Fade-in**: Opacity 0 → 100
- **Slide-up**: Translate Y 10px → 0
- **Staggered delays**: Sequential card reveals
- **Performance**: Animations only trigger once per section
- **Smooth**: 700ms duration with ease timing

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Fonts**: Playfair Display (serif) + Space Mono (monospace)
- **Animations**: Intersection Observer API (native)
- **Integration**: Calendly inline widget
- **Database**: MongoDB (ready for analytics)

## 📐 Design System

### Colors
```
Background: #0a0a0a (deep black)
Secondary: #1a1a1a (dark grey)
Text: #f5f5f5 (off-white)
Borders: #ffffff (pure white)
```

### Typography
- **Headings**: Playfair Display (serif, bold, large)
- **Body**: Space Mono (monospace)
- Strong contrast between heading and body text

### Layout Rules
- Asymmetrical grid layout
- Sharp 1px borders (no rounded corners)
- High whitespace
- Premium hover states on CTAs

### Button Interaction (Premium Neo-Brutal)
```css
Default: White BG, Black text, 2px border
Hover: Black BG, White text, shadow offset (4px, 4px), translate (-4px, -4px)
Active: Reset position, no shadow
```

## 🛠️ Development

### Running Locally

```bash
# Install dependencies
yarn install

# Start development server
yarn dev
```

Server runs at: `http://localhost:3000`

### Project Structure

```
/app
├── app/
│   ├── api/[[...path]]/route.js    # API routes
│   ├── page.js                     # Main page orchestration
│   ├── layout.js                   # Root layout + Calendly script
│   └── globals.css                 # Global styles + animations
├── components/
│   ├── HeroSection.js              # Hero with primary CTA
│   ├── BrutalRealityEngine.js      # 4-card bento grid
│   ├── CTASection.js               # Reusable mid/end CTAs
│   ├── ArchiveOfEvidence.js        # Case studies
│   ├── BoundariesOfEngagement.js   # Pricing section
│   └── CalendlySection.js          # Direct booking widget
└── README.md
```

## 📱 Performance

- **Target**: <1.2s load time
- **Mobile-first**: Responsive at all breakpoints
- **Lazy Loading**: Calendly loads only when section is visible
- **Optimized fonts**: Google Fonts with display=swap
- **Lightweight JS**: Only Intersection Observer for animations

## 🔧 Customization

### Update Calendly Link
Edit `/app/components/CalendlySection.js`:
```javascript
url: 'https://calendly.com/your-username/30min'
```

### Modify CTA Copy
Edit `/app/components/CTASection.js` - update the `content` object

### Adjust Animation Timing
Edit component transition classes:
```javascript
className="transition-all duration-700"
style={{ transitionDelay: `${idx * 150}ms` }}
```

### Change Colors
Edit `/app/app/globals.css` - update color values

## ✅ Testing Results

All tests passed:
- ✅ Hero section with smooth animations
- ✅ All sections render with scroll animations
- ✅ Multiple CTAs throughout page
- ✅ Smooth scroll to Calendly working
- ✅ Calendly loads on demand (lazy)
- ✅ Premium button hover effects
- ✅ Mobile responsive (tested at 375px)
- ✅ Desktop layouts (tested at 1920px)
- ✅ No JavaScript errors
- ✅ No linting errors

## 🎨 Design Highlights

**Premium touches:**
- Progressive content reveal creates engagement
- Staggered animations guide attention
- Premium button interactions (shadow + translate)
- Smooth scroll behavior throughout
- High contrast for readability
- Strategic whitespace

**Maintained brutalism:**
- Zero border radius
- Sharp 1px borders
- Bold typography contrast
- Monospace data presentation
- Institutional aesthetic

## 🚀 Deployment

This app is optimized for Vercel/Netlify deployment:

```bash
yarn build
yarn start
```

Environment variables needed:
- `MONGO_URL` (if using database for analytics)
- `NEXT_PUBLIC_BASE_URL` (for API routes)

## 📊 Conversion Optimization

**CTA Placement Strategy:**

1. **Hero (0s)**: Catch immediate interest
2. **Mid-scroll (~30s)**: After credibility established
3. **End (~90s)**: After full content review
4. **Direct access**: No friction at any point

**Copy Strategy:**

- Hero: "Schedule Consultation" (neutral, professional)
- Mid: "See How We Transform Applications" (value-driven)
- End: "Ready to Build Your Competitive Edge?" (action-oriented)

## 📝 Notes

1. **Calendly Script**: Loaded via `layout.js`, widget lazy-loads on scroll
2. **No Qualification Gating**: Removed to maximize conversions
3. **Scroll Animations**: Native Intersection Observer (no dependencies)
4. **SEO**: Metadata set in `layout.js`

## 📄 License

Proprietary - EdGlide Consultancy

---

**Built for conversion. Designed with precision. Animated with purpose.**
