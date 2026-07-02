# 🎨 Customization Guide

Complete guide to personalizing your portfolio website.

## 📝 Content Updates

### 1. Personal Information

**In `index.html`, update:**

#### Name & Title (Line ~61-63)
```html
<h1>Building <span class="gradient-text">Digital</span> Experiences That Matter</h1>
```
Change to your tagline/headline.

#### Badge Status (Line ~60)
```html
<span class="badge">Available for projects</span>
```
Options: "Available for projects", "Open to opportunities", "Currently freelancing"

#### Hero Description (Line ~64)
```html
<p>I help brands and individuals stand out in the digital age...</p>
```

#### Logo/Initials
Find all instances of `JD` and replace with your initials:
- Navigation logo (Line ~27)
- Loader logo (Line ~16)
- Footer logo (Line ~172)

### 2. About Section

**Location: Lines ~78-101**

Update:
- Your story/bio paragraphs
- Years of experience
- Number of projects
- Client satisfaction rate
- Skill tags (React, Next.js, etc.)

Example:
```html
<div class="stat-card glass" data-count="7">
    <h3>7+</h3>
    <p>Years Experience</p>
</div>
```

### 3. Projects Section

**Location: Lines ~119-161**

For each project card, update:
- Project category
- Project name
- Description
- Image source
- Link destination

Example:
```html
<div class="project-card reveal glass">
    <div class="project-img">
        <img src="assets/your-project.png" alt="Your Project">
    </div>
    <div class="project-info">
        <span class="project-category">Your Category</span>
        <h3>Your Project Name</h3>
        <p>Your project description here.</p>
        <a href="your-link.com" class="project-link">View Case Study →</a>
    </div>
</div>
```

### 4. Contact Section

**Location: Lines ~167-186**

Customize:
- Heading text
- Description paragraph
- Form fields (add/remove as needed)
- Button text

### 5. Footer

**Location: Lines ~190-203**

Update social links:
```html
<div class="footer-links">
    <a href="https://twitter.com/yourhandle">Twitter</a>
    <a href="https://linkedin.com/in/yourprofile">LinkedIn</a>
    <a href="https://github.com/yourusername">GitHub</a>
    <a href="https://dribbble.com/yourusername">Dribbble</a>
</div>
```

Update copyright:
```html
<p class="copyright">&copy; 2026 Your Name. All rights reserved.</p>
```

---

## 🎨 Design Customization

### Color Scheme

**In `style.css`, edit the `:root` variables (Lines 1-17):**

```css
:root {
  --bg-color: #0a0a0f;              /* Main background */
  --text-color: #ffffff;             /* Main text color */
  --text-dim: #a0a0b0;               /* Dimmed text */
  --primary-color: #6366f1;          /* Primary brand color */
  --primary-light: #818cf8;          /* Lighter primary */
  --secondary-color: #ec4899;        /* Secondary/accent */
  --accent-color: #8b5cf6;           /* Additional accent */
  --glass-bg: rgba(15, 15, 25, 0.6); /* Glass background */
}
```

#### Preset Color Schemes

**Teal & Orange:**
```css
--primary-color: #14b8a6;
--secondary-color: #f97316;
--accent-color: #06b6d4;
```

**Green & Blue:**
```css
--primary-color: #10b981;
--secondary-color: #3b82f6;
--accent-color: #6366f1;
```

**Purple & Pink:**
```css
--primary-color: #a855f7;
--secondary-color: #ec4899;
--accent-color: #f472b6;
```

**Gold & Navy:**
```css
--primary-color: #fbbf24;
--secondary-color: #1e40af;
--accent-color: #f59e0b;
```

### Typography

**Change fonts in `<head>` of `index.html`:**

Current:
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800&family=Outfit:wght@400;700&display=swap" rel="stylesheet">
```

Then update CSS variables:
```css
--font-main: 'Inter', sans-serif;
--font-title: 'Outfit', sans-serif;
```

**Popular font combinations:**
- **Modern**: Poppins + Open Sans
- **Elegant**: Playfair Display + Source Sans Pro
- **Tech**: Roboto Mono + Roboto
- **Classic**: Merriweather + Lato

### Animation Speed

**In `style.css`, adjust:**
```css
--transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
```

- **Faster**: `0.3s`
- **Slower**: `0.8s`
- **Instant**: `0.1s`

---

## 🖼️ Image Guidelines

### Profile Image
- **File**: `assets/profile.png`
- **Size**: 400x400px recommended
- **Format**: PNG or JPG
- **Style**: Professional headshot, good lighting
- **Background**: Transparent PNG or solid color

### Project Images
- **Files**: `assets/project1.png`, `project2.png`, `project3.png`
- **Size**: 600x400px (3:2 ratio)
- **Format**: PNG or JPG
- **Quality**: High-resolution, sharp
- **Content**: Screenshots, mockups, or hero images

### Tips for Great Images:
1. Use consistent styling across all project images
2. Add mockups using tools like Figma or Photoshop
3. Ensure good contrast and readability
4. Compress images for web (use TinyPNG or similar)

---

## 🎯 Adding More Projects

**Copy and paste this block in the project grid:**

```html
<div class="project-card reveal glass">
    <div class="project-img">
        <img src="assets/project4.png" onerror="this.src='assets/project-placeholder.svg'" alt="Project Name">
    </div>
    <div class="project-info">
        <span class="project-category">Category</span>
        <h3>Project Name</h3>
        <p>Project description goes here.</p>
        <a href="#" class="project-link">View Case Study →</a>
    </div>
</div>
```

**For a 4-column grid**, update CSS:
```css
.project-grid {
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 25px;
}
```

---

## 🎭 Special Effects Control

### Disable Particles
**In `script.js`, change:**
```javascript
const particleCount = 0; // Set to 0 to disable
```

### Disable Cursor Glow
**In `style.css`, add:**
```css
.cursor-glow {
  display: none !important;
}
```

### Disable Page Loader
**In `index.html`, remove:**
```html
<!-- Page Loader -->
<div class="page-loader">
  ...
</div>
```

### Change Particle Colors
**In `script.js`, find:**
```javascript
ctx.fillStyle = `rgba(99, 102, 241, ${this.opacity})`;
```
Replace RGB values with your color.

---

## 📱 Mobile Optimization

### Adjust Mobile Breakpoints

**In `style.css`, find `@media` queries:**

```css
@media (max-width: 768px) {
  /* Tablet and mobile styles */
}

@media (max-width: 480px) {
  /* Small mobile styles */
}
```

### Mobile-Specific Adjustments

**Hide desktop effects:**
```css
@media (max-width: 768px) {
  .cursor-glow { display: none; }
  .blob { display: none; }
}
```

**Adjust font sizes:**
```css
@media (max-width: 768px) {
  .hero-content h1 {
    font-size: 2.5rem;
  }
}
```

---

## 🔧 Advanced Customization

### Change Glassmorphism Intensity

**In `style.css`:**
```css
.glass {
  backdrop-filter: blur(30px) saturate(180%);
  /* Increase blur for more frost: blur(50px) */
  /* Decrease for less: blur(15px) */
}
```

### Adjust Hover Effects

**Button hover lift:**
```css
.btn-primary:hover {
  transform: translateY(-2px); /* More lift: -5px */
}
```

### Animation Triggers

**Change scroll reveal distance in `script.js`:**
```javascript
const revealPoint = 100; // Trigger earlier: 150, Later: 50
```

### Custom Gradient Background

**In `style.css`, body background:**
```css
body {
  background: linear-gradient(135deg, #yourcolor1 0%, #yourcolor2 50%, #yourcolor3 100%);
}
```

---

## 🐛 Common Issues & Fixes

### Images Not Loading
- Check file paths are correct
- Ensure files exist in `/assets/` folder
- Verify file extensions match (`.png` vs `.jpg`)

### Animations Not Working
- Check browser console for JavaScript errors
- Ensure script.js is loaded
- Try hard refresh (Ctrl+F5)

### Mobile Menu Not Opening
- Verify JavaScript is enabled
- Check that `.mobile-menu-toggle` element exists
- Look for console errors

### Colors Not Changing
- Clear browser cache
- Ensure CSS variables are updated in `:root`
- Check for `!important` overrides

---

## 💡 Pro Tips

1. **Consistency**: Keep your color scheme to 3-4 colors max
2. **Performance**: Compress all images before uploading
3. **Accessibility**: Ensure good color contrast (use WebAIM checker)
4. **Testing**: Test on multiple devices and browsers
5. **Content**: Keep text concise and scannable
6. **CTAs**: Make "Call to Action" buttons prominent
7. **Loading**: Keep page under 3MB for fast loading
8. **SEO**: Update meta tags and descriptions
9. **Mobile-first**: Always check mobile view first
10. **Simplicity**: Less is more - don't overcrowd

---

## 📚 Resources

- **Color Palettes**: [Coolors.co](https://coolors.co)
- **Google Fonts**: [fonts.google.com](https://fonts.google.com)
- **Icons**: [Heroicons](https://heroicons.com), [Font Awesome](https://fontawesome.com)
- **Image Compression**: [TinyPNG](https://tinypng.com)
- **Mockups**: [Figma](https://figma.com), [Canva](https://canva.com)
- **Color Contrast**: [WebAIM Checker](https://webaim.org/resources/contrastchecker/)

---

**Need more help?** Check out the comments in the code files for additional guidance!

Happy customizing! 🎨✨
