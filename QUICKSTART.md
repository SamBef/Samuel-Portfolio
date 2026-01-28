# Quick Start Guide ⚡ (5 Minutes)

Get your portfolio customized and live in 5 minutes!

## Step 1: Update Your Basic Info (1 min)

### In index.html:

**Line 424-426 - Hero Section:**
```html
<h1 class="hero-title">
    <span class="hero-word">Samuel</span>      <!-- Change to first name -->
    <span class="hero-word">Sefa</span>        <!-- Change to last name -->
</h1>
<p class="hero-subtitle">Frontend Developer</p>  <!-- Change your role -->
<p class="hero-description">Crafting responsive... </p>  <!-- Change description -->
```

### In about.html:

**Line 272-273 - About Page Header:**
```html
<h1>Hi, I'm Samuel Sefa 👋</h1>  <!-- Update name -->
<p class="subtitle">Frontend Developer & Web Enthusiast</p>  <!-- Update role -->
```

## Step 2: Update Your Projects (2 min)

### In index.html (Lines 476-589):

**Find and edit each project card:**

```html
<article class="project-card">
    <div class="project-header">
        <h3>Project Name</h3>                    <!-- Change project name -->
        <div class="project-tags">
            <span class="tag">React</span>      <!-- Change tech stack -->
            <span class="tag">JavaScript</span>
            <span class="tag">CSS</span>
        </div>
    </div>
    <p class="project-description">Description of what the project does</p>
    <div class="project-meta">
        <div><strong>Result:</strong> What you achieved</div>
    </div>
    <div class="project-links">
        <a href="https://your-demo-url.com" class="project-link">Live Demo →</a>
        <a href="https://github.com/username/repo" class="project-link">GitHub →</a>
    </div>
</article>
```

**Quick Tips:**
- Copy a project card to add more
- Tech tags: Add/remove spans with class="tag"
- Keep demo links as # if not deployed yet
- Update GitHub URLs to your repos

## Step 3: Update Your Skills (1 min)

### In index.html (Lines 594-625):

**Edit skill items in each category:**

```html
<div>
    <h3>Category Name</h3>
    <div style="display: flex; flex-direction: column; gap: var(--spacing-sm);">
        <span style="...">Skill Name 1</span>   <!-- Change skills here -->
        <span style="...">Skill Name 2</span>
        <span style="...">Skill Name 3</span>
    </div>
</div>
```

**Update these categories:**
- Languages (HTML, CSS, JavaScript, etc.)
- Frameworks (React, Vue, Angular, etc.)
- Tools (Git, GitHub, VS Code, Figma, etc.)
- Concepts (Responsive Design, Accessibility, etc.)

## Step 4: Update Contact Information (1 min)

### In index.html (Line 670):

```html
<a href="mailto:your-email@example.com" class="social-link">
    <span>Email</span>
</a>
```

**Update all social links:**
- Line 655: Email link
- Line 658: GitHub URL
- Line 662: LinkedIn URL
- Line 666: Twitter URL

## Step 5: Customize About Page (1 min)

### In about.html:

**Update About Section (Lines 347-365):**
```html
<p>
    I'm a passionate <span class="highlight">frontend developer</span> 
    dedicated to creating... (your story here)
</p>
```

**Update Philosophy Quote (Line 369):**
```html
<div class="quote-box">
    "Your motivational quote here"
</div>
```

**Update Skills (Lines 400-428):**
```html
<div class="skill-item">Skill Name</div>
```

## Optional: Change Colors

### In both HTML files (find `<style>` section):

```css
:root {
    --color-primary: #6366f1;    /* Change this to your brand color */
    --color-accent: #ec4899;     /* Change this to your accent color */
    /* ... other colors ... */
}
```

**Quick Color Ideas:**
- Blue & Purple: `#7c3aed` + `#ec4899`
- Blue & Cyan: `#3b82f6` + `#06b6d4`
- Green & Teal: `#10b981` + `#14b8a6`
- Orange & Red: `#f97316` + `#ef4444`

## Optional: Change Fonts

### In both HTML files (find `<style>` section):

```css
:root {
    --font-display: 'Segoe UI', sans-serif;
    --font-body: 'Segoe UI', sans-serif;
}
```

Change to any Google Font or system font you like.

## Verification Checklist

Before deploying, check:

- [ ] Name updated on both pages
- [ ] Role/subtitle updated
- [ ] Projects have correct titles
- [ ] Project links point to real demos/repos
- [ ] Skills are accurate
- [ ] About page bio is your story
- [ ] Email address is correct
- [ ] Social links are your profiles
- [ ] Colors (optional) match your brand
- [ ] Tested on mobile and desktop

## Deploy Your Portfolio

### Option 1: Netlify (Recommended)
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop your folder
3. Get instant live URL
4. Done! 🎉

### Option 2: GitHub Pages
1. Create GitHub repo
2. Push `index.html` and `about.html`
3. Settings → Pages → Select main branch
4. Wait 2 minutes
5. Visit `username.github.io`

### Option 3: Vercel
1. Go to [vercel.com](https://vercel.com)
2. Import from GitHub
3. Click Deploy
4. Get live URL

## Share Your Portfolio

- Add link to GitHub profile bio
- Share on LinkedIn
- Include in email signature
- Share on Twitter/X
- Send to recruiters

## Next Steps

1. **Explore ELEMENT_GUIDE.md** - For detailed element reference
2. **Check README.md** - For full features and deployment options
3. **Customize More** - Colors, fonts, animations (advanced)
4. **Get feedback** - Share with friends/mentors
5. **Keep updating** - Add projects as you build them

## Common Questions

**Q: Can I add more projects?**
A: Yes! Copy one project card and paste it again. Update the content.

**Q: Can I change colors?**
A: Yes! Edit CSS variables in the `<style>` section.

**Q: Can I add a blog section?**
A: Yes! Add a new `<section>` and style it like other sections.

**Q: Will it work on mobile?**
A: Yes! It's fully responsive (tested on all devices).

**Q: Can I use a custom domain?**
A: Yes! Most hosting platforms support custom domains.

**Q: Is dark mode required?**
A: No! It's optional. Users can toggle it.

## Troubleshooting

**Problem:** Links between pages don't work
**Solution:** Make sure `index.html` and `about.html` are in the same folder

**Problem:** Theme doesn't save
**Solution:** Check if localStorage is enabled in browser

**Problem:** Animations are choppy
**Solution:** Update your browser to latest version

**Problem:** Mobile navbar still shows on small screens
**Solution:** Hard refresh (Ctrl+Shift+R on Windows, Cmd+Shift+R on Mac)

---

## You're Done! 🎉

Your portfolio is now customized and ready to share.

**Next:** See ELEMENT_GUIDE.md for detailed reference if you want to tweak more things.

**Questions?** Check README.md for comprehensive documentation.

**Happy coding!** ✨
