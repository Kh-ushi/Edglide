# EdGlide Landing Page - Customization Guide

Quick guide to customize your landing page.

## 🔧 1. Update Calendly URL (REQUIRED)

The landing page currently uses a demo Calendly URL. You MUST replace it with your actual Calendly link.

**File:** `/app/components/CalendlySection.js`

**Find this line:**
```javascript
url: 'https://calendly.com/d/demo/15min',
```

**Replace with your actual Calendly URL:**
```javascript
url: 'https://calendly.com/your-username/30min',
```

**How to get your Calendly URL:**
1. Log into your Calendly account
2. Go to your event type (e.g., "30 Minute Meeting")
3. Copy the scheduling link
4. Paste it in the code above

---

## 📝 2. Customize CTA Button Text

**Hero CTA** - File: `/app/components/HeroSection.js`
```javascript
<button>Schedule Consultation</button>
// Change to your preferred text
```

**Mid-Scroll CTA** - File: `/app/components/CTASection.js`
```javascript
const content = {
  mid: {
    title: "See How We Transform Applications",
    subtitle: "Schedule a diagnostic consultation to discuss your profile."
  }
}
// Modify these as needed
```

**End CTA** - Same file, update the `end` object

---

## 💰 3. Update Pricing

**File:** `/app/components/BoundariesOfEngagement.js`

```javascript
<p className="font-mono text-3xl md:text-4xl text-white font-bold mb-4">
  ₹1.8 Lakhs
</p>
```

Change the amount to your actual pricing.

---

## 📊 4. Update Case Studies

**File:** `/app/components/ArchiveOfEvidence.js`

Replace the `cases` array with your actual client success stories:

```javascript
const cases = [
  {
    id: "CASE-2024-047",
    base: "Your client's background",
    metric: "Their test scores",
    flaw: "Initial problems",
    intervention: "What you did",
    outcome: "Results achieved"
  },
  // Add more cases...
]
```

---

## 📈 5. Update Statistics

**File:** `/app/components/BrutalRealityEngine.js`

Update the `realities` array with your data:

```javascript
const realities = [
  {
    title: "Your insight title",
    metric: "Key metric",
    finding: "Data point or statistic",
    implication: "What this means"
  },
  // 4 total cards
]
```

---

## 🎨 6. Color Customization

**File:** `/app/app/globals.css`

Current colors:
```css
bg-[#0a0a0a]  /* Deep black background */
bg-[#1a1a1a]  /* Dark grey secondary */
text-[#f5f5f5] /* Off-white text */
border-white   /* Pure white borders */
```

To change globally, find and replace these hex codes throughout the components.

---

## ⏱️ 7. Adjust Animation Speed

**In any component file**, find the transition classes:

```javascript
className="transition-all duration-700"
// Change 700 to your preferred milliseconds

style={{ transitionDelay: `${idx * 150}ms` }}
// Change 150 to adjust stagger timing
```

---

## 📱 8. SEO & Metadata

**File:** `/app/app/layout.js`

```javascript
export const metadata = {
  title: 'EdGlide | Elite MBA Consulting',
  description: 'Your 750 GMAT Will Not Save You.',
}
```

Update with your actual business name and tagline.

---

## 🚀 9. Deploy

After making changes:

```bash
# Test locally
yarn dev

# Build for production
yarn build

# Deploy to your hosting platform
# (Vercel, Netlify, etc.)
```

---

## ⚠️ Important Notes

1. **Calendly URL is the most critical change** - the demo URL will not work for actual bookings
2. Test all CTAs after updating Calendly URL to ensure smooth scrolling works
3. Keep the brutalist aesthetic intact (no rounded corners, sharp borders)
4. Mobile test after any layout changes
5. Maintain the conversion flow: Hero → Reality → Mid-CTA → Evidence → Pricing → End-CTA → Calendly

---

## 🐛 Troubleshooting

**Calendly not loading?**
- Check the URL is correct
- Ensure the Calendly script is in `layout.js`
- Verify the event type is active in Calendly

**CTAs not scrolling smoothly?**
- Check the `id="book-consultation"` exists on CalendlySection
- Verify smooth scroll CSS is in globals.css

**Animations not working?**
- Check browser console for JavaScript errors
- Ensure components are using Intersection Observer correctly

---

## 📧 Need Help?

- Check `/app/README.md` for full documentation
- Review component comments for implementation details
- Test changes locally before deploying

**Happy customizing!** 🚀
