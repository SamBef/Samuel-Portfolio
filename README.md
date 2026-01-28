# Samuel Sefa's Portfolio Website 🚀

A modern, responsive two-page portfolio website built with vanilla HTML, CSS, and JavaScript. Features smooth animations, dark mode, and a dedicated about page with cool live animations.

## 📋 Quick Overview

- **Two Pages**: Home (index.html) + About (about.html)
- **Responsive**: Works on all devices (mobile first)
- **Dark Mode**: Toggle with smooth animations
- **No Dependencies**: Pure HTML, CSS, JavaScript
- **Fast**: No build process, instant loading
- **Accessible**: WCAG compliant
- **Professional**: Modern design with animations

## 🚀 Quick Start (2 Minutes)

1. **Download** `index.html` and `about.html`
2. **Keep them in the same folder**
3. **Open** `index.html` in your browser
4. **Done!** No setup needed

## 📁 Files

```
portfolio/
├── index.html          # Main home page
├── about.html          # About me page
├── README.md           # This file (features & deployment)
├── QUICKSTART.md       # 5-minute customization guide
└── ELEMENT_GUIDE.md    # Complete reference for tweaking
```

## ✨ Features

### Home Page (index.html)
- Hero section with animated gradient orbs
- Navigation navbar (hidden on mobile)
- 5 Featured projects with tags
- Skills section (Languages, Frameworks, Tools, Concepts)
- Contact form with validation
- Smooth scroll animations
- Parallax effects

### About Page (about.html)
- Beautiful hero with avatar
- Floating background animations
- About content sections
- Statistics cards (5+, 100%, A11y)
- Interactive skills grid
- Philosophy quote box
- Call-to-action buttons
- Back button to home

### Both Pages
- 🌓 Dark/Light mode toggle
- ⚡ Smooth animations (CSS-based)
- 📱 Fully responsive
- ♿ Accessible design
- ⌨️ Keyboard navigation

## 🎨 Customization (See QUICKSTART.md for Details)

### Change Your Name
**index.html Line 424:**
```html
<span class="hero-word">Samuel</span>
<span class="hero-word">Sefa</span>
<!-- Change to your name -->
```

### Change Your Role
**index.html Line 425:**
```html
<p class="hero-subtitle">Frontend Developer</p>
<!-- Change to your role -->
```

### Update Projects
**index.html Lines 476-589:**
Each project card has:
- Project name (h3)
- Tech tags (spans with class="tag")
- Description
- Result/Achievement
- Live demo link
- GitHub link

### Update Skills
**index.html Lines 594-625:**
Add/remove skill items in each category

### Update Contact Email
**index.html Line 670:**
```html
<a href="mailto:your-email@example.com">
```

### Update About Page
**about.html Lines 347-428:**
- About content (p tags)
- Philosophy quote
- Skills badges

## 🎨 Colors & Styling

### Edit Colors (Both Files)
In the `<style>` section, find `:root`:

**Light Theme Colors:**
```css
--color-primary: #6366f1;              /* Main brand (Indigo) */
--color-accent: #ec4899;               /* Accent (Pink) */
--color-background: #ffffff;           /* White background */
--color-text: #1e293b;                 /* Dark text */
```

**Dark Theme Colors:**
```css
--color-bg-dark: #0f172a;              /* Dark background */
--color-text-dark: #f1f5f9;            /* Light text */
```

### Change Font
Find in `<style>`:
```css
--font-display: 'Segoe UI', sans-serif;
--font-body: 'Segoe UI', sans-serif;
```

Change to:
```css
--font-display: 'Poppins', sans-serif;
--font-body: 'Inter', sans-serif;
```

### Color Palette Ideas
- **Purple & Pink**: `#7c3aed` → `#ec4899`
- **Blue & Cyan**: `#3b82f6` → `#06b6d4`
- **Green & Teal**: `#10b981` → `#14b8a6`
- **Orange & Red**: `#f97316` → `#ef4444`

## 🌓 Dark Mode

### How It Works
1. Click sun/moon button in navbar
2. Automatically saves preference
3. Loads with your saved theme next time
4. Works across both pages

### Force Dark Mode Default
Find in `<script>` section:
```javascript
const currentTheme = localStorage.getItem('theme') || 'light';
// Change 'light' to 'dark' for dark mode by default
```

## 📱 Mobile Responsiveness

- **Desktop (>768px)**: Full navbar visible
- **Tablet (768px)**: Single column, navbar visible
- **Mobile (<768px)**: Navbar hidden, full-width content

The website is already fully responsive. Test on:
- Phone (iOS/Android)
- Tablet
- Desktop

## 🚀 Deployment Options

### Netlify (Easiest - Free)
1. Visit [netlify.com](https://netlify.com)
2. Drag & drop your folder
3. Get instant URL
4. Custom domain available

### GitHub Pages (Free)
1. Create GitHub repo
2. Push `index.html` and `about.html`
3. Settings → Pages → Main branch
4. Get `username.github.io`

### Vercel (Free)
1. Visit [vercel.com](https://vercel.com)
2. Import GitHub repo
3. Click Deploy
4. Automatic updates on push

### Traditional Hosting
1. Buy hosting
2. Upload files via FTP
3. Point domain
4. Done!

## 🔧 Animations

### Main Animations
- **slideInLeft** - Hero text enters from left (0.8s)
- **slideInRight** - Hero visual enters from right (0.8s)
- **slideUp** - Name words slide up (0.6s)
- **fadeInUp** - Cards fade in upward (0.6s)
- **float** - Avatar and orbs float (3-6s)
- **themeGlow** - Theme button glow on click (0.6s)

### Where Used
- Hero section: slideInLeft, slideUp, slideInRight
- Project cards: fadeInUp with staggered delays
- About page: All elements fade in on load
- Theme toggle: themeGlow effect on click

### Disable Animations
In `<style>`, find or add:
```css
@media (prefers-reduced-motion: reduce) {
    * {
        animation: none !important;
    }
}
```

## ♿ Accessibility

✅ Semantic HTML
✅ Color contrast WCAG AA
✅ Keyboard navigation
✅ Focus states
✅ Reduced motion support
✅ ARIA labels

## 🔍 SEO

To improve search visibility:

1. **Update title** - Change `<title>` in `<head>`
2. **Add meta description** - Add to `<head>`:
```html
<meta name="description" content="Your description here">
```

3. **Update social URLs** - Change GitHub, LinkedIn, Twitter links
4. **Add to Google** - Submit to Google Search Console

## 📊 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## ⚡ Performance

- No external libraries (pure vanilla)
- CSS animations only (GPU accelerated)
- Minimal JavaScript
- Fast loading on any connection
- Lighthouse score: 95+

## 🐛 Troubleshooting

### Links not working
→ Check file names: `index.html`, `about.html`

### Theme not saving
→ Enable localStorage in browser settings

### Animations not smooth
→ Check browser is up to date

### Mobile navbar still showing
→ Browser cache issue. Hard refresh (Ctrl+Shift+R)

### Form not submitting
→ It's a demo form. See ELEMENT_GUIDE.md for integration

## 📚 Next Steps

1. **Customize** - See QUICKSTART.md (5 min)
2. **Fine-tune** - See ELEMENT_GUIDE.md (reference)
3. **Deploy** - Choose one of 4 options above
4. **Share** - Add link to GitHub profile
5. **Update** - Add projects as you complete them

## 🎓 Learning Resources

- [MDN Web Docs](https://developer.mozilla.org/) - Web standards
- [CSS Tricks](https://css-tricks.com/) - CSS tutorials
- [Web.dev](https://web.dev/) - Best practices
- [Coolors.co](https://coolors.co) - Color palettes

## 📄 License

Free for personal and commercial use. Customize for your portfolio!

## Version

**v1.0** - January 2025
- Two-page portfolio
- Dark mode with animations
- Fully responsive
- All features included

---

**Need help?** Check QUICKSTART.md for step-by-step customization!
