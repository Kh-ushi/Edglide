# EdGlide - Elite MBA Consulting Landing Page

A high-performance, mobile-first landing page built with Next.js 14 and Tailwind CSS, featuring **Editorial Neo-Brutalism** design with a "Quiet Luxury" and "Anti-Marketing" aesthetic.

## 🎨 Design Philosophy

This is NOT a standard SaaS landing page. The UI follows strict constraints:

- **Institutional & Serious**: No promotional fluff
- **Minimal & High-Trust**: Clean, structured layouts
- **Non-Promotional**: Acts as a filter, not a persuader

## ✨ Key Features

### 1. **Hero Section (Disqualification Gate)**
- Full-screen provocative headline: "Your 750 GMAT Will Not Save You."
- Subtle CSS-only background effect
- Single CTA with instant hover invert

### 2. **Brutal Reality Engine**
- Asymmetrical bento grid layout (4 cards)
- Data-driven content about MBA admissions reality
- Sharp 1px borders, no animations

### 3. **Archive of Evidence**
- Medical/data report-style case studies
- 4 anonymized success stories from 2023-2024
- Monospace-heavy typography for authenticity

### 4. **Boundaries of Engagement**
- Transparent pricing: ₹1.8 Lakhs minimum
- Acts as a natural filter for serious candidates
- No persuasion language

### 5. **Zero-Party Data Intent Router** (Critical Component)
- Multi-step qualification form (3 questions)
- Smart conditional logic:
  - **Qualified**: GMAT 710+ AND 4+ years experience AND serious intent
  - **Not Qualified**: Shows alternative recommendations
- **Calendly Integration**: Only loads when user qualifies
- No pre-loading of heavy iframe

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Fonts**: Playfair Display (serif) + Space Mono (monospace)
- **Integration**: Calendly (conditional loading)
- **Database**: MongoDB (ready for future backend needs)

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
- Sharp 1px borders (no rounded corners anywhere)
- High whitespace
- No centered "perfect" layouts everywhere

## 🚫 Absolute Design Constraints

**DO NOT USE:**
- ❌ Header navigation bar
- ❌ Hamburger menu
- ❌ Gradients
- ❌ Drop shadows or glow effects
- ❌ Rounded corners (border-radius: 0)
- ❌ Fade-in-on-scroll animations
- ❌ Glassmorphism
- ❌ Soft UI elements

**ALLOWED:**
- ✅ Text reveal on load (subtle)
- ✅ Step transitions in form
- ✅ Button hover (instant, no easing)

## 📱 Performance

- **Target**: <1.2s load time
- **Mobile-first**: Responsive at all breakpoints
- **Minimal JavaScript**: Pure CSS where possible
- **Optimized fonts**: Google Fonts with display=swap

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
│   ├── page.js                     # Main page
│   ├── layout.js                   # Root layout
│   └── globals.css                 # Global styles
├── components/
│   ├── HeroSection.js              # Hero with CTA
│   ├── BrutalRealityEngine.js      # 4-card bento grid
│   ├── ArchiveOfEvidence.js        # Case studies
│   ├── BoundariesOfEngagement.js   # Pricing section
│   └── IntentRouter.js             # Qualification form + Calendly
└── README.md
```

## 🎯 Qualification Logic

The Intent Router uses the following logic:

```javascript
Qualified IF:
  - GMAT = 710+ OR equivalent
  - Experience >= 4 years (4-5, 6-7, 8+)
  - Intent = "Actively applying (₹1.5L+ budget)"

Not Qualified:
  - Shows recommendations to strengthen profile
  - No Calendly shown
```

## 🔧 Customization

### Update Calendly Link
Edit `/app/components/IntentRouter.js`:
```javascript
url: 'https://calendly.com/your-link/30min'
```

### Modify Qualification Criteria
Edit the `evaluateQualification` function in `IntentRouter.js`

### Update Content
All content is in the component files - no CMS needed for this MVP

## ✅ Testing Results

All tests passed:
- ✅ Hero section loads correctly
- ✅ All sections render with proper styling
- ✅ Form flow works (3-step progression)
- ✅ Qualification logic works correctly
- ✅ Disqualification flow shows proper message
- ✅ Calendly loads only when qualified
- ✅ Mobile responsive (tested at 375px)
- ✅ Desktop layouts (tested at 1920px)
- ✅ No JavaScript errors
- ✅ No linting errors

## 🎨 Design Credits

This design implements:
- **Editorial Neo-Brutalism**: Raw, honest, institutional
- **Quiet Luxury**: Understated sophistication
- **Anti-Marketing**: Information over persuasion

## 📝 Notes

1. **Calendly Script**: Loaded via `layout.js` but iframe only renders when user qualifies
2. **No Database**: Currently static, MongoDB ready for future features
3. **No Backend Logic**: Can add API routes for form submission, analytics, etc.
4. **SEO**: Metadata set in `layout.js`

## 🚀 Deployment

This app is optimized for Vercel/Netlify deployment:

```bash
yarn build
yarn start
```

Environment variables needed:
- `MONGO_URL` (if using database)
- `NEXT_PUBLIC_BASE_URL` (for API routes)

## 📄 License

Proprietary - EdGlide Consultancy

---

**Built with precision. Designed to filter, not persuade.**
