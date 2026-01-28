# Complete Element & Class Reference Guide 📋

Comprehensive reference for all elements, classes, IDs, and attributes used in the portfolio. Use this to manually tweak any aspect of the design.

## Table of Contents
1. [index.html Elements](#indexhtml-elements)
2. [about.html Elements](#abouthtml-elements)
3. [CSS Classes](#css-classes)
4. [CSS Variables](#css-variables)
5. [HTML IDs](#html-ids)
6. [Data Attributes](#data-attributes)
7. [JavaScript Functions](#javascript-functions)

---

## index.html Elements

### Navigation Bar

```html
<nav class="navbar">                    <!-- Main navigation -->
    <div class="nav-container">         <!-- Container (max-width: 1200px) -->
        <a class="logo">SS</a>          <!-- Logo button (links to about.html) -->
        
        <ul class="nav-menu">           <!-- Hidden on mobile < 768px -->
            <li><a class="nav-link" href="#home">Home</a></li>
            <li><a class="nav-link" href="#projects">Projects</a></li>
            <li><a class="nav-link" href="#skills">Skills</a></li>
            <li><a class="nav-link" href="#contact">Contact</a></li>
            <li><a class="nav-link" href="about.html">About Me</a></li>
        </ul>
        
        <div class="nav-actions">        <!-- Right side buttons -->
            <button class="theme-toggle" id="themeToggle">
                <svg class="sun-icon">...</svg>
                <svg class="moon-icon">...</svg>
            </button>
        </div>
    </div>
</nav>
```

**Customization Points:**
- Logo text: Change "SS" to your initials
- Logo link: href="about.html" → change destination
- Nav links: Update or add/remove links
- Theme button: Can hide if not needed

---

### Hero Section

```html
<section id="home" class="hero">        <!-- Main hero section -->
    <div class="hero-container">
        <div class="hero-content">
            
            <div class="hero-text">
                <h1 class="hero-title">
                    <span class="hero-word">Samuel</span>   <!-- First name -->
                    <span class="hero-word">Sefa</span>     <!-- Last name -->
                </h1>
                <p class="hero-subtitle">Frontend Developer</p>
                <p class="hero-description">Crafting responsive...</p>
                
                <div class="hero-cta">  <!-- Call-to-action buttons -->
                    <a href="about.html" class="cta-button primary">About Me</a>
                    <a href="#projects" class="cta-button secondary">View My Work</a>
                </div>
            </div>
            
            <div class="hero-visual">   <!-- Right side orbs (hidden on mobile) -->
                <div class="gradient-orb orb-1"></div>
                <div class="gradient-orb orb-2"></div>
                <div class="gradient-orb orb-3"></div>
            </div>
        </div>
    </div>
    
    <div class="scroll-indicator">      <!-- Bottom scroll hint -->
        <span>Scroll to explore</span>
        <div class="scroll-arrow"></div>
    </div>
</section>
```

**Line-by-Line Guide:**
- Line 424: First name (hero-word span)
- Line 425: Last name (hero-word span)
- Line 426: Hero subtitle text
- Line 427: Long description text
- Line 429: About button text and link
- Line 430: Work button text and link

**CSS Classes:**
- `hero` - Main section container
- `hero-container` - Content wrapper
- `hero-content` - 2-column grid
- `hero-text` - Left column (animated from left)
- `hero-title` - Main h1 with gradient
- `hero-word` - Individual name words (animated up)
- `hero-subtitle` - Role text
- `hero-description` - Long description
- `hero-cta` - Button container
- `cta-button` - Buttons (class `primary` or `secondary`)
- `hero-visual` - Right column with orbs (hidden < 768px)
- `gradient-orb` - Floating orbs (3 total: orb-1, orb-2, orb-3)
- `scroll-indicator` - Bottom scroll hint

---

### Projects Section

```html
<section id="projects" class="projects">    <!-- Projects section -->
    <div class="section-container">
        <div class="section-header">
            <h2>Featured Projects</h2>
            <p>Building products that matter</p>
        </div>

        <div class="projects-grid">        <!-- Grid of 5 projects -->
            <article class="project-card">
                <div class="project-header">
                    <h3>Project Name</h3>
                    <div class="project-tags">
                        <span class="tag">React</span>
                        <span class="tag">JavaScript</span>
                        <span class="tag">CSS</span>
                    </div>
                </div>
                
                <p class="project-description">Description text here</p>
                
                <div class="project-meta">
                    <div><strong>Result:</strong> Achievement text</div>
                </div>
                
                <div class="project-links">
                    <a href="#" class="project-link">Live Demo →</a>
                    <a href="#" class="project-link">GitHub →</a>
                </div>
            </article>
            <!-- Repeat for each project (5 total) -->
        </div>
    </div>
</section>
```

**Customization Points:**
- Each card starts at line 476, 501, 525, 549, 573
- Project name: `<h3>` in each card
- Tech stack: Add/remove `<span class="tag">` elements
- Description: Update `class="project-description"`
- Achievement: Update `class="project-meta"`
- Links: Update `href` attributes

**CSS Classes:**
- `projects` - Section (background: secondary color)
- `project-grid` - Grid container
- `project-card` - Individual project card
- `project-header` - Title and tags wrapper
- `project-tags` - Tag container
- `tag` - Individual tech tag
- `project-description` - Card description text
- `project-meta` - Achievement/result box
- `project-links` - Button container
- `project-link` - Individual link button

---

### Skills Section

```html
<section id="skills" class="skills">     <!-- Skills section -->
    <div class="section-container">
        <div class="section-header">
            <h2>Skills & Tools</h2>
        </div>

        <div style="display: grid; grid-template-columns: ...">
            <div>
                <h3>Languages</h3>
                <div style="display: flex; flex-direction: column;">
                    <span style="...">HTML5</span>
                    <span style="...">CSS3</span>
                    <span style="...">JavaScript (ES6+)</span>
                </div>
            </div>
            <!-- Repeat for Frameworks, Tools, Concepts -->
        </div>
    </div>
</section>
```

**Customization Points:**
- Line 598: Category 1 title (Languages)
- Line 604-606: Add/remove skills
- Line 612: Category 2 title (Frameworks)
- etc.

**Note:** Skills use inline styles with CSS variables for flexibility.

---

### Contact Section

```html
<section id="contact" class="contact">  <!-- Contact section -->
    <div class="section-container">
        <div class="section-header">
            <h2>Let's Work Together</h2>
        </div>

        <div class="contact-content">    <!-- 2-column on desktop, 1 on mobile -->
            
            <!-- LEFT COLUMN: Form -->
            <div style="animation: slideInLeft ...">
                <form class="contact-form" id="contactForm">
                    <div class="form-group">
                        <label for="name">Name</label>
                        <input type="text" id="name" name="name" required>
                    </div>
                    <div class="form-group">
                        <label for="email">Email</label>
                        <input type="email" id="email" name="email" required>
                    </div>
                    <div class="form-group">
                        <label for="message">Message</label>
                        <textarea id="message" name="message" rows="6" required></textarea>
                    </div>
                    <button type="submit" class="cta-button primary">Send Message</button>
                </form>
                
                <div id="formSuccess" style="display: none;">
                    <p>✓ Thanks for reaching out! I'll get back to you soon.</p>
                </div>
            </div>
            
            <!-- RIGHT COLUMN: Contact Info -->
            <div style="animation: slideInRight ...">
                <h3>Connect</h3>
                <div class="social-links">
                    <a href="https://github.com" class="social-link">GitHub</a>
                    <a href="https://linkedin.com" class="social-link">LinkedIn</a>
                    <a href="https://twitter.com" class="social-link">Twitter</a>
                    <a href="mailto:samuel@example.com" class="social-link">Email</a>
                </div>
            </div>
        </div>
    </div>
</section>
```

**Customization Points:**
- Line 670: Email address in mailto link
- Line 658-666: Social media URLs
- Line 630: Email address to display

**CSS Classes & IDs:**
- `contact-form` - Form element (ID: contactForm)
- `form-group` - Input wrapper
- `form-group label` - Label text
- `form-group input` - Text/email inputs
- `form-group textarea` - Message textarea
- `formSuccess` (ID) - Success message (initially hidden)
- `social-links` - Link container
- `social-link` - Individual social link

---

### Footer

```html
<footer class="footer">                 <!-- Footer -->
    <div class="section-container" style="text-align: center;">
        <p>&copy; 2025 Samuel Sefa. All rights reserved.</p>
        <p>Built with ❤️ using HTML, CSS & JavaScript</p>
    </div>
</footer>
```

**Customization:**
- Line 688: Change year or copyright text
- Line 689: Change credit text or links

---

## about.html Elements

### Navigation

```html
<nav>
    <a href="index.html" class="back-button">
        <span>←</span> Back to Home
    </a>
    <button class="theme-toggle" id="themeToggle">
        <svg class="sun-icon">...</svg>
        <svg class="moon-icon">...</svg>
    </button>
</nav>
```

**Features:**
- Back button links to index.html
- Theme toggle (same as home page, synced via localStorage)

---

### Hero Section

```html
<section class="hero-section">          <!-- Main hero -->
    <div class="hero-content">
        <div class="avatar">SS</div>    <!-- Circular avatar -->
        <h1>Hi, I'm Samuel Sefa 👋</h1> <!-- Main heading -->
        <p class="subtitle">Frontend Developer & Web Enthusiast</p>
    </div>
</section>
```

**Customization Points:**
- Avatar text: Change "SS" to initials
- Main heading: Change name and emoji
- Subtitle: Change role/tagline

**CSS Classes:**
- `hero-section` - Main section with floating orbs
- `hero-content` - Content wrapper (centered)
- `avatar` - Circular avatar with gradient
- `subtitle` - Role/tagline text

---

### Content Sections

```html
<section class="content-section">
    <h2>Section Title</h2>
    <p>Paragraph text here</p>
    <p>More paragraph text</p>
</section>
```

**Customization:**
- All content sections use `class="content-section"`
- H2 titles are styled automatically
- Paragraphs can contain `<span class="highlight">` for colored text
- Multiple sections for: About, Philosophy, Skills, Call-to-Action

**Highlighted Examples (Lines 347-428):**
- About section: 4 paragraphs about you
- Philosophy quote: Special quote box styling
- Skills section: 6 items across 2 categories
- Call-to-action: 2 buttons at bottom

---

### Statistics Cards

```html
<div class="stat-card">                 <!-- Individual stat -->
    <div class="stat-number">5+</div>   <!-- Large number -->
    <div class="stat-label">Projects Completed</div>
</div>
```

**Three Cards in About:**
1. "5+" Projects Completed
2. "100%" Mobile Responsive
3. "A11y" Accessibility First

---

### Skills Grid

```html
<div class="skill-item">Skill Name</div>
```

**Two Categories:**
1. Languages & Frameworks (6 items)
2. Tools & Platforms (6 items)

---

### Quote Box

```html
<div class="quote-box">
    "Your motivational quote here"
</div>
```

**Styling:**
- Gradient background
- White text
- Italic style
- Quotation mark decoration

---

## CSS Classes

### Layout Classes

| Class | Purpose | File |
|-------|---------|------|
| `nav-container` | Navigation wrapper | Both |
| `section-container` | Content max-width wrapper | Both |
| `hero-container` | Hero content wrapper | index.html |
| `section-header` | Section title area | index.html |

### Typography Classes

| Class | Purpose |
|-------|---------|
| `hero-title` | Large gradient text |
| `hero-subtitle` | Role text |
| `hero-description` | Long description |
| `highlight` | Colored inline text |

### Component Classes

| Class | Purpose | File |
|-------|---------|------|
| `logo` | Logo button | Both |
| `nav-link` | Navigation link | Both |
| `nav-menu` | Navigation menu | index.html |
| `theme-toggle` | Dark mode button | Both |
| `cta-button` | Call-to-action button | Both |
| `primary` | Primary button style | Both |
| `secondary` | Secondary button style | Both |

### Animation Classes

| Class | Purpose |
|-------|---------|
| `project-card` | Fades up on scroll |
| `stat-card` | Fades up on load |
| `skill-item` | Fades up on load |
| `fade-in` | Generic fade class |

### Visibility Classes

| Class | Use |
|-------|-----|
| `display: none` | Form success message (initially hidden) |
| `display: flex` | Form (shown initially) |

---

## CSS Variables

### Color Variables (Light Theme)

```css
--color-primary: #6366f1;              /* Indigo - main brand */
--color-accent: #ec4899;               /* Pink - accent color */
--color-background: #ffffff;           /* White background */
--color-background-secondary: #f8fafc; /* Light gray secondary */
--color-text: #1e293b;                 /* Dark gray text */
--color-text-secondary: #64748b;       /* Gray secondary text */
--color-border: #e2e8f0;               /* Light border */
--color-success: #10b981;              /* Green success */
```

### Color Variables (Dark Theme)

Applied when `body.dark-mode` is active:

```css
--color-bg-dark: #0f172a;              /* Very dark blue background */
--color-bg-dark-secondary: #1e293b;    /* Dark blue secondary */
--color-text-dark: #f1f5f9;            /* Light text */
--color-text-dark-secondary: #cbd5e1;  /* Gray light text */
--color-border-dark: #334155;          /* Dark border */
```

### Spacing Variables

```css
--spacing-xs: 0.5rem;                  /* 8px */
--spacing-sm: 1rem;                    /* 16px */
--spacing-md: 1.5rem;                  /* 24px */
--spacing-lg: 2rem;                    /* 32px */
--spacing-xl: 3rem;                    /* 48px */
--spacing-2xl: 4rem;                   /* 64px */
```

### Border Radius Variables

```css
--radius-sm: 0.375rem;                 /* 6px */
--radius-md: 0.5rem;                   /* 8px */
--radius-lg: 1rem;                     /* 16px */
--radius-xl: 1.5rem;                   /* 24px */
```

### Animation Variables

```css
--transition-fast: 150ms ease-in-out;
--transition-normal: 300ms ease-in-out;
--transition-slow: 500ms ease-in-out;
```

### Font Variables

```css
--font-display: 'Segoe UI', 'Helvetica Neue', sans-serif;
--font-body: 'Segoe UI', 'Helvetica Neue', sans-serif;
```

---

## HTML IDs

### Form-Related IDs

| ID | Element | Purpose |
|----|---------|---------|
| `themeToggle` | button | Theme toggle button (both pages) |
| `contactForm` | form | Contact form wrapper |
| `formSuccess` | div | Success message (initially hidden) |
| `name` | input | Name input field |
| `email` | input | Email input field |
| `message` | textarea | Message textarea |

### Section IDs (Anchor Links)

| ID | Element | Purpose |
|----|---------|---------|
| `home` | section | Hero section (jump target) |
| `projects` | section | Projects section (jump target) |
| `skills` | section | Skills section (jump target) |
| `contact` | section | Contact section (jump target) |

---

## JavaScript Functions

### Theme Management

```javascript
// Variables
const themeToggle = document.getElementById('themeToggle');
const currentTheme = localStorage.getItem('theme') || 'light';

// Load saved theme
if (currentTheme === 'dark') {
    document.body.classList.add('dark-mode');
}

// Toggle on click
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const theme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
});
```

### Form Handling

```javascript
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Hide form, show success message
    contactForm.style.display = 'none';
    formSuccess.style.display = 'block';
    // Reset after 5 seconds
    setTimeout(() => { ... }, 5000);
});
```

### Smooth Scroll

```javascript
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});
```

### Parallax Orbs

```javascript
const orbs = document.querySelectorAll('.gradient-orb');
window.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX / window.innerWidth) * 20;
    const moveY = (e.clientY / window.innerHeight) * 20;
    orbs.forEach((orb, index) => {
        orb.style.transform = `translate(${moveX * (1 + index * 0.3)}px, ...)`;
    });
});
```

---

## Animations Reference

### Keyframe Animations

| Animation | Duration | Where Used |
|-----------|----------|-----------|
| `slideInLeft` | 0.8s | Hero text |
| `slideInRight` | 0.8s | Hero visual |
| `slideUp` | 0.6s | Hero title words |
| `fadeInUp` | 0.6s | Project/stat cards |
| `float` | 3-6s | Avatar, orbs |
| `themeGlow` | 0.6s | Theme button click |
| `scroll` | 1.5s | Scroll arrow |

### Animation Delays

```css
animation-delay: 0.1s;    /* Stagger effect */
animation-delay: 0.2s;
animation-delay: 0.3s;
/* etc. */
```

---

## Media Queries

### Breakpoints

| Size | Breakpoint | Changes |
|------|-----------|---------|
| Desktop | > 1200px | Full width |
| Tablet | 768px - 1199px | Single column |
| Mobile | < 768px | Navbar hidden, full-width |

### Mobile-Specific (< 768px)

```css
@media (max-width: 768px) {
    .navbar { display: none; }           /* Hide navbar */
    .nav-menu { display: none; }        /* Hide nav menu */
    .hero-visual { display: none; }     /* Hide orbs */
    .hero-cta { flex-direction: column; } /* Stack buttons */
    /* ... more changes ... */
}
```

---

## Quick Edit Reference

| What to Change | Where | File | Line |
|---|---|---|---|
| Your name | Hero title | index.html | 424-425 |
| Your role | Hero subtitle | index.html | 426 |
| Project name | Project card h3 | index.html | 480, 505, 529, 553, 577 |
| Tech tags | Project tags | index.html | 482-486 |
| Project link | href | index.html | 496, 498 |
| Skills | skill items | index.html | 604-625 |
| Email | mailto link | index.html | 670 |
| Social URLs | href | index.html | 658-666 |
| Primary color | --color-primary | Both | Find in `:root` |
| About text | paragraphs | about.html | 347-365 |
| Quote | quote-box | about.html | 369 |
| Skills (About) | skill-item | about.html | 400-428 |

---

## Frequently Tweaked Sections

### Change Button Colors

```css
.cta-button.primary {
    background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent) 100%);
    /* Change --color-primary and --color-accent */
}
```

### Change Card Hover Effect

```css
.project-card:hover {
    transform: translateY(-10px);  /* Change from -10px */
    box-shadow: 0 20px 40px rgba(99, 102, 241, 0.15); /* Change color/opacity */
}
```

### Change Animation Speed

```css
--transition-normal: 300ms ease-in-out;  /* Change 300ms to faster/slower */
@keyframes slideUp {
    /* animation duration in 0.6s */
}
```

### Change Gradient Text

```css
.hero-title {
    background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent) 100%);
    /* Angle: 135deg, colors: primary → accent */
}
```

---

## Testing Checklist

- [ ] Update all text content
- [ ] Test links work (home → about → home)
- [ ] Test dark mode toggle
- [ ] Test theme persists on page reload
- [ ] Test form validation (try empty submit)
- [ ] Test on mobile (< 480px)
- [ ] Test on tablet (768px)
- [ ] Test on desktop (> 1200px)
- [ ] Test scroll animations
- [ ] Test parallax orbs (hover on desktop)
- [ ] Test color scheme looks good
- [ ] Test all external links work

---

**Version:** 1.0
**Last Updated:** January 2025

**Use this guide to safely tweak any element without breaking the design!** ✨
