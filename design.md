# Design.md - Sami Portfolio Website

**Project:** Sami Maulana Zullal — Personal Portfolio Website  
**Version:** 1.0  
**Date:** 25 Mei 2026  
**Author:** Sami Maulana Zullal  
**Status:** Design Specification

---

## 1. Design Philosophy

**Core Direction**:  
**Modern Technical Minimalism** dengan nuansa **Infrastructure & Engineering Dashboard**.

Website harus terasa seperti:
- Kombinasi antara **professional dashboard** + **personal portfolio premium**
- Memberi kesan **reliable, capable, and detail-oriented**
- Clean, powerful, dan tidak ramai

**Keyword**: Reliable • Technical • Modern • Premium • Minimal

---

## 2. Visual Identity

### Color Palette

**Primary**
- Background: `#0a0a0a` (Near Black)
- Surface: `#111111` / `#1a1a1a`
- Card: `#161616`

**Accent**
- Primary Blue: `#00d4ff` (Cyan Blue)
- Secondary: `#7b5eff` (Soft Purple)
- Highlight: `#22f0b5` (Mint Green)

**Text**
- Primary: `#f0f0f0`
- Secondary: `#a3a3a3`
- Muted: `#666666`

**Status Colors**
- Success: `#22f0b5`
- Warning: `#ffcc33`
- Error: `#ff4d4d`

---

### Typography

**Font Family:**
- **Heading**: `Satoshi` / `Geist` (Variable)
- **Body**: `Inter`
- **Mono**: `JetBrains Mono` (untuk tech terms)

**Scale:**
- H1: 4.5rem (Hero) → 3.5rem (mobile)
- H2: 2.75rem
- H3: 2rem
- Body: 1.1rem
- Small: 0.95rem

**Line Height**: 1.6  
**Letter Spacing**: `-0.025em` (untuk heading)

---

## 3. Design System

### Layout & Spacing
- Max width: `1280px` (centered)
- Container padding: `1.5rem` (mobile) → `2.5rem` (desktop)
- Section padding: `120px 0` (desktop) → `80px 0` (mobile)
- Consistent gap: 2rem, 3rem, 4rem

### Border & Effects
- Border radius: `12px` (cards), `16px` (larger elements)
- Subtle border: `1px solid rgba(255,255,255,0.08)`
- Glassmorphism (blur) pada navbar & beberapa card
- Heavy use of **glow** dan **soft shadow** dengan accent color

---

## 4. Section Design Specification

### Navbar
- Fixed + blur background on scroll
- Logo + Name (Sami Maulana)
- Right-aligned menu
- Active indicator: glowing underline + accent color
- Mobile: Hamburger dengan slide menu

### Hero Section
- Full height (100vh)
- Left content, right visual (optional floating 3D/tech element)
- **Typing Animation** untuk roles
- Big CTA buttons dengan hover glow
- Animated background grid + subtle particle/scanline effect
- Spotlight cursor effect (optional)

### About Section
- Two column (text + image/stat)
- Image: professional photo atau abstract tech illustration
- Highlight points dengan icon

### Skills Section
- Grid dengan category tabs atau segmented control
- Skill pills dengan hover lift + percentage bar (optional)
- Tech logo icons (colored on hover)

### Experience Section
- Vertical timeline (left line with glowing dots)
- Hover card expands slightly
- Company logo + date + role
- Bullet points on expand

### Featured Projects
- Masonry / Responsive grid
- Card design:
  - Large thumbnail (16:9)
  - Overlay gradient on hover
  - Tech stack tags (small)
  - "View Project" button with arrow

### Gallery Section
- Masonry layout
- Category filter chips (All, Networking, Monitoring, Infrastructure, Events)
- Image hover: scale + overlay info
- Click → Modal with caption

### Certifications
- Clean card grid
- Certificate logo + title + issuer + year
- Hover: slight lift + border glow

### Contact
- Split layout (form + contact info)
- Modern form dengan shadcn/ui
- Social icons dengan hover glow + scale

---

## 5. Animation & Micro-interactions

| Element              | Animation Type                     | Library         |
|----------------------|------------------------------------|-----------------|
| Hero elements        | Fade up + stagger                  | Framer Motion   |
| Typing effect        | Typing + cursor blink              | Framer Motion   |
| Section reveal       | Fade up + slight y movement        | Framer Motion   |
| Cards                | Hover lift + glow + scale          | Tailwind + FM   |
| Timeline             | Line draw + dot pop                | Framer Motion   |
| Navbar               | Blur + shadow on scroll            | Tailwind        |
| Gallery              | Scale + brightness on hover        | CSS + FM        |

**Scroll Behavior**: Lenis smooth scroll

---

## 6. Responsive Breakpoints

- Mobile: `0 - 640px`
- Tablet: `641 - 1024px`
- Desktop: `1025px+`
- Large Desktop: `1280px+`

---

## 7. Component Structure

```bash
src/
├── components/
│   ├── sections/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── Gallery.tsx
│   │   ├── Certificates.tsx
│   │   └── Contact.tsx
│   ├── ui/
│   └── common/
├── data/
├── assets/
└── lib/

### 8. Design Assets Needed

-Professional photo (dark background)
- Project thumbnails (16:9, high quality)
- Certificate images
- Tech icons (Lucide + custom SVG)
- Background grid SVG / canvas
________________________________________
Catatan Tambahan:
Gunakan Tailwind CSS + shadcn/ui + Framer Motion
Dark mode only
Performance & SEO optimized
Mobile-first approach
Jangan menambahkan emoji apapun
