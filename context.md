# German Car Medic — Landing Page Brief for Coding Agent

Use this document as the complete spec to build a professional landing page for **German Car Medic**. Follow every section precisely. Do not deviate from the design system. Do not use generic templates or AI-slop patterns.

---

## 1. Product Summary

**German Car Medic** is a professional-grade tool for garage mechanics and auto repair technicians. It lets them scan a Vehicle Identification Number (VIN) to instantly decode a car, view it in a 360° interactive visual, and tap any part to get AI-powered spare parts guidance — all from their phone.

**Core value proposition:**
> Scan the VIN. See the car. Know the parts.

**Target users:** Garage mechanics, auto repair technicians, independent workshops  
**Vehicle focus:** German vehicles — BMW, Audi, Mercedes-Benz, Volkswagen, Porsche  
**Platform:** PWA (web, installable on mobile) + Flutter native mobile app

---

## 2. Tech Stack for the Landing Page

Build the landing page as a **standalone static HTML/CSS/JS page**, or as a React + Vite page using the same stack as the main app.

**Preferred stack:**
- React + Vite + TypeScript
- Tailwind CSS (for layout flexibility on a static marketing page)
- Framer Motion for scroll animations (subtle, professional)
- No component library required — handcraft the sections

**Alternatively**, if building pure HTML/CSS/JS: use Vanilla JS with modern CSS (CSS custom properties, grid, flexint).

**Do NOT use:**
- Bootstrap
- Material UI
- Chakra UI
- Any UI kit that produces a generic look

---

## 3. Design System

### 3.1 Colors

| Token | Hex | Usage |
|---|---|---|
| Electric Blue | `#0ea5e9` | Primary CTA buttons, accents, highlights, links |
| Carbon Black | `#0a0a0a` | Hero headings, main text, dark backgrounds |
| Gunmetal Gray | `#52525b` | Secondary text, subheadings, captions |
| Zinc 50 | `#fafafa` | Page background (light sections) |
| Zinc 100 | `#f4f4f5` | Subtle section backgrounds, alternating rows |
| Zinc 200 | `#e4e4e7` | Borders, dividers |
| White | `#ffffff` | Cards, feature blocks |
| Success Green | `#10b981` | Checkmarks, confirmation states |

**Dark hero section palette:**
- Background: `#0a0a0a` (Carbon Black)
- Subtext: `#a1a1aa` (Zinc 400)
- Accent: `#0ea5e9` (Electric Blue)
- Secondary BG block: `#111111` or `#18181b` (Zinc 900)

**Rules:**
- Electric Blue is your **only accent color**. Use it sparingly but confidently.
- Never mix multiple bright accent colors.
- No purple gradients. No neon. No glassmorphism.
- Dark hero → light feature sections → dark CTA footer. Alternate intentionally.

### 3.2 Typography

| Role | Font | Weight | Notes |
|---|---|---|---|
| Hero heading | Inter | 700–800 | Tight tracking (`letter-spacing: -0.03em`) |
| Section headings | Inter | 600 | Slightly tight tracking |
| Body / descriptions | Inter | 400 | Line-height: 1.7 |
| CTA button text | Inter | 600 | Uppercase optional |
| VIN / technical data | JetBrains Mono | 500 | Tabular nums |
| Captions / meta | Inter | 400 | `color: #71717a`, `font-size: 14px` |

**Load fonts from Google Fonts:**
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

### 3.3 Spacing Scale

Use 4px base unit: `4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128px`

Section padding (vertical): `96px` desktop, `64px` mobile  
Max content width: `1200px`, centered  
Gutter: `24px` on mobile, `48px` on desktop

### 3.4 Border Radius

- Cards: `12px`
- Buttons: `8px`
- Badges/pills: `999px` (fully rounded)
- Feature icons: `12px`

### 3.5 Shadows

```css
--shadow-sm: 0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.05);
--shadow-md: 0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.05);
--shadow-lg: 0 20px 40px rgba(0,0,0,0.10), 0 8px 16px rgba(0,0,0,0.06);
```

No harsh box-shadows. No neon glow effects.

---

## 4. Page Sections

Build the landing page in this exact order:

---

### Section 1: Navigation Bar

**Sticky top navigation.**

- **Left:** Logo — "German Car Medic" wordmark in Inter 700.  
  Style the "Lens" or a dot with Electric Blue, rest in Carbon Black.
- **Center (desktop):** Links — Features, How It Works, Vehicles, Download
- **Right:** "Get Early Access" button — Electric Blue background, white text, `border-radius: 8px`

Mobile: hamburger menu, full-screen overlay nav.

Background: `rgba(255,255,255,0.92)` with `backdrop-filter: blur(12px)`, `border-bottom: 1px solid #e4e4e7`.

---

### Section 2: Hero

**Dark background: `#0a0a0a`**

**Layout:** Two-column on desktop (text left, visual right). Single column on mobile.

**Left column (text):**

Eyebrow label (small pill badge):
```
For Professional Mechanics
```
Style: Electric Blue text, `#0ea5e9` border, transparent background, `border-radius: 999px`, `font-size: 13px`, `font-weight: 500`, `padding: 4px 12px`

**Main headline:**
```
Scan the VIN.
See the Car.
Know the Parts.
```
Font: Inter 700–800, `font-size: clamp(40px, 6vw, 72px)`, color white, tight letter-spacing.  
"Know the Parts." — color: Electric Blue `#0ea5e9` (the last line or just the key word).

**Subheadline:**
```
German Car Medic decodes any German vehicle VIN in seconds, renders a
360° interactive model, and tells you exactly which spare parts
you need — all from your phone.
```
Font: Inter 400, `font-size: 18px`, color `#a1a1aa`, `line-height: 1.7`, `max-width: 480px`

**CTA buttons (horizontal, stacked on mobile):**
1. Primary: "Download the App" — Electric Blue bg, white text, `padding: 14px 28px`
2. Secondary: "Try the Web App" — transparent bg, white border `1px solid #3f3f46`, white text, same padding. On hover: border → Electric Blue.

**Right column (visual):**

A phone mockup or app screenshot. Use a CSS-only phone frame (dark rounded rectangle) containing a screenshot of the app interface. If no actual screenshot is available, create a stylized representation:
- Dark card with a fake VIN input: `WBA3A5C51DF123456` in JetBrains Mono, Electric Blue text
- Below it: a car silhouette placeholder (SVG simple outline of a BMW sedan)
- A bottom strip showing: "BMW 3 Series · 2013 · 2.0L · 328i"

Add a subtle Electric Blue glow behind the phone: `box-shadow: 0 0 80px rgba(14,165,233,0.15)`.

Below the CTAs, add three trust signals in a row:
```
✓ BMW · Audi · Mercedes · VW · Porsche    ✓ iOS & Android    ✓ Works Offline
```
Style: small, `color: #71717a`, `font-size: 13px`, with a `#10b981` green checkmark.

---

### Section 3: Logo / Brand Bar (Social Proof Strip)

**Light background: `#fafafa`**, `border-top: 1px solid #e4e4e7`, `border-bottom: 1px solid #e4e4e7`

Label: "Designed for professionals working with"  
Font: Inter 400, `font-size: 14px`, `color: #71717a`, centered

Show the five brand logos in a horizontal row (or auto-scrolling marquee on mobile):
- BMW
- Audi
- Mercedes-Benz
- Volkswagen
- Porsche

Use SVG text wordmarks styled in `#52525b` (Gunmetal Gray) with clean Inter font. If you have actual SVG logos, use them. Otherwise render each brand name in Inter 700, spaced evenly. Keep them monochrome — no color logos.

---

### Section 4: How It Works

**Light background: `#ffffff`**

**Section label:** "HOW IT WORKS" — `font-size: 12px`, `letter-spacing: 0.1em`, `color: #0ea5e9`, `font-weight: 600`

**Section heading:**
```
From VIN to spare parts
in under 10 seconds
```
Inter 600, `font-size: clamp(28px, 4vw, 44px)`, Carbon Black, centered, tight tracking.

**Three steps — horizontal card row (stacked on mobile):**

Each step card:
- White background, `border: 1px solid #e4e4e7`, `border-radius: 12px`, `padding: 32px`
- Step number in top-left: large numeral `01`, `02`, `03` in Inter 700, `color: #e4e4e7`, `font-size: 48px`
- Icon below number: use a simple SVG icon
- Title: Inter 600, Carbon Black
- Description: Inter 400, Gunmetal Gray, `line-height: 1.7`

**Step 1 — Scan the VIN**
> Type or scan the 17-digit VIN from any German vehicle. German Car Medic validates it instantly and fetches accurate manufacturer data.

Icon: barcode / scan icon

**Step 2 — Visualize the Vehicle**
> The app renders a detailed 360° interactive view of your exact car — make, model, year, and trim. Rotate it, zoom it, explore it.

Icon: rotate / 3D cube icon

**Step 3 — Identify the Parts**
> Tap any part on the vehicle. Get the part name, description, and a curated list of compatible spare parts — ready to order.

Icon: wrench / magnifying glass icon

Hover state on cards: `box-shadow: var(--shadow-md)`, Electric Blue top-border `border-top: 2px solid #0ea5e9`.

---

### Section 5: Key Features (Feature Grid)

**Background: `#fafafa`**

**Section label:** "FEATURES"  
**Section heading:**
```
Everything a mechanic needs.
Nothing they don't.
```

**Feature grid: 2×3 on desktop, 1×6 on mobile.**

Each feature tile:
- White card, `border: 1px solid #e4e4e7`, `border-radius: 12px`, `padding: 24px`
- Icon block: `48×48px`, Electric Blue background at 10% opacity (`rgba(14,165,233,0.10)`), Electric Blue icon, `border-radius: 12px`
- Title: Inter 600, Carbon Black, `font-size: 16px`
- Description: Inter 400, Gunmetal Gray, `font-size: 14px`, `line-height: 1.6`

**Features to include:**

1. **VIN Decoder** — Instantly decode any German vehicle VIN using live government and European databases. No guessing, no errors.

2. **360° Vehicle Viewer** — Rotate a photorealistic representation of any BMW, Audi, Mercedes, VW, or Porsche. See the car from every angle before touching a bolt.

3. **AI Parts Scanner** — Point your camera at a spare part. German Car Medic identifies it, shows its OEM name, part number, and compatible replacements.

4. **Works Offline** — Once a vehicle is loaded, the app works in your garage with no Wi-Fi. No dropped connections mid-job.

5. **Professional Grade** — Built for mechanics, not casual users. High-contrast UI designed for bright garage environments and greasy fingers.

6. **German Vehicle DNA** — Deep specialization across BMW, Audi, Mercedes-Benz, Volkswagen, and Porsche. Not generic. Not guessing.

---

### Section 6: App Screenshot / Preview

**Dark background: `#0a0a0a`**

**Section heading:**
```
The tool that
lives in your pocket.
```
Inter 700, white, centered.

**Sub-copy:**
```
Available as a progressive web app and native iOS & Android app.
Install it once, use it everywhere.
```

Show 2–3 phone mockups in an overlapping arrangement (like Apple's product pages). Each mockup shows a different screen:
- Screen 1: VIN input screen (dark UI, JetBrains Mono VIN field, Electric Blue button)
- Screen 2: 360° vehicle viewer (dark background, car visible, angle selector dots at bottom)
- Screen 3: Part detail modal (part name, description, spare parts list)

If you cannot render real screenshots, create stylized dark card mockups with labeled UI placeholders using the exact brand colors.

Add a subtle backdrop: radial gradient in the background using Electric Blue at very low opacity:
```css
background: radial-gradient(ellipse at center, rgba(14,165,233,0.08) 0%, #0a0a0a 70%);
```

---

### Section 7: Download / CTA Section

**Dark background: `#0a0a0a`**, centered layout, generous vertical padding (`128px`)

**Eyebrow:**
```
Available Now
```
Style: same pill badge as hero — Electric Blue border, Electric Blue text.

**Heading:**
```
Start diagnosing faster.
```
Inter 800, white, `font-size: clamp(36px, 5vw, 60px)`, tight tracking.

**Sub-copy:**
```
Join mechanics already using German Car Medic to work smarter.
Free to try. No account required for your first scan.
```
Inter 400, `color: #a1a1aa`, `font-size: 18px`

**CTA buttons (centered, horizontal):**
1. "Download on iOS" — Electric Blue bg, white text, Apple icon
2. "Get on Android" — Carbon Black bg, `border: 1px solid #3f3f46`, white text, Android icon
3. "Open Web App" — text-only link, Electric Blue, underline on hover

Below buttons add:
```
Also available as a PWA — install directly from your browser.
```
`font-size: 13px`, `color: #71717a`

---

### Section 8: Footer

**Background: `#0a0a0a`**, `border-top: 1px solid #1f1f1f`

**Layout:** 4-column grid on desktop, stacked on mobile.

**Column 1 — Brand:**
- "German Car Medic" wordmark (same style as nav)
- Tagline: "Professional VIN decoder & parts scanner for German vehicles."
- Social icons (placeholder): Twitter/X, GitHub

**Column 2 — Product:**
- Features
- How It Works
- Download
- Web App

**Column 3 — Support:**
- Documentation
- Contact
- Privacy Policy
- Terms of Service

**Column 4 — Vehicles:**
- BMW
- Audi
- Mercedes-Benz
- Volkswagen
- Porsche

**Bottom bar:**
```
© 2025 German Car Medic. All rights reserved.
```
`font-size: 13px`, `color: #52525b`, centered, `border-top: 1px solid #1f1f1f`, `padding-top: 24px`

---

## 5. Animations & Interactions

**Keep animations subtle and purposeful. Do not use flashy or distracting effects.**

- **Scroll reveal**: Elements fade up (`opacity: 0 → 1`, `translateY: 20px → 0`) as they enter the viewport. Use `IntersectionObserver` or Framer Motion's `whileInView`. Duration: `400–600ms`, ease: `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Button hover**: Scale `1.02`, slight darkening/lightening of bg. Duration: `150ms`.
- **Card hover**: Lift with shadow, Electric Blue top border appears. Duration: `200ms`.
- **Nav**: Becomes opaque white with blur on scroll past hero.
- **NO**: parallax, spinning elements, bouncing, flashing, or attention-seeking animations.

---

## 6. Responsive Breakpoints

| Breakpoint | Width | Notes |
|---|---|---|
| Mobile | `< 640px` | Stack everything, full-width buttons, 64px section padding |
| Tablet | `640px – 1024px` | 2-col feature grid, adjusted hero |
| Desktop | `> 1024px` | Full layout as described above |

---

## 7. SEO Meta Tags

Include in `<head>`:

```html
<title>German Car Medic — VIN Decoder & Parts Scanner for German Vehicles</title>
<meta name="description" content="Professional VIN decoder and AI-powered spare parts scanner for BMW, Audi, Mercedes-Benz, VW, and Porsche. For garage mechanics and auto repair technicians." />
<meta property="og:title" content="German Car Medic — Scan the VIN. See the Car. Know the Parts." />
<meta property="og:description" content="Decode any German vehicle VIN instantly. View a 360° interactive model. Identify spare parts with AI." />
<meta property="og:image" content="/og-image.png" />
<meta name="twitter:card" content="summary_large_image" />
```

---

## 8. DO NOT Patterns (Anti-Slop Rules)

These are forbidden. If you find yourself doing any of these, stop and reconsider.

| ❌ Forbidden | ✅ Instead |
|---|---|
| Purple/pink/teal gradients | Carbon Black + Electric Blue only |
| Glassmorphism cards | Solid white cards with subtle shadow |
| Left-border accent bars on cards | No border accents — use top borders on hover only |
| Emoji icons (🔧 🚗 ⚙️) | SVG icons from Heroicons, Lucide, or Phosphor |
| Generic "hero with floating cards" layout | Clean two-column hero, no floating elements unless well-crafted |
| Multiple accent colors | Electric Blue only |
| "Powered by AI" badge | Never mention AI explicitly |
| Bouncing/spinning animations | Subtle fade-up on scroll |
| Stock photo people | Abstract SVG illustrations or phone mockups only |
| Rainbow-colored feature icons | Monochrome or single Electric Blue |
| 3D isometric illustrations | Flat, clean SVGs or real mockups |
| Cookie-cutter SaaS layout (Pricing / FAQ / Testimonials prominently) | Focus on product and use-case — this is a professional tool, not B2C SaaS |

---

## 9. File Deliverables

The coding agent should deliver:

```
landing-page/
├── index.html          # Full page markup
├── styles/
│   └── main.css        # All styles (or Tailwind config)
├── scripts/
│   └── main.js         # Scroll animations, nav behavior
└── assets/
    ├── logo.svg        # German Car Medic wordmark SVG
    ├── phone-frame.svg # Phone mockup outline
    └── icons/          # Feature SVG icons
```

Or if using React/Vite — a `LandingPage.tsx` component with scoped CSS modules or Tailwind classes.

---

## 10. Copy Tone & Voice

- **Confident, not arrogant.** This tool works. State facts.
- **Technical, not jargon-heavy.** Mechanics are smart — no condescension, no over-explaining.
- **Brief.** Every sentence earns its place. No filler.
- **No "AI-powered" or "next-gen" or "revolutionary".** Say what it does, not how impressive it is.
- **German engineering echoes.** Precision. Reliability. No nonsense.

---

*End of brief. Build it clean.*
