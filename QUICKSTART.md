# ⚡ Quick Start Guide

Get your portfolio up and running in 5 minutes!

---

## 🎯 Step 1: View Locally (1 minute)

### Option A: Python (Easiest)
```bash
python -m http.server 8000
```
Then open: **http://localhost:8000**

### Option B: Node.js
```bash
npx http-server -p 8000
```

### Option C: VS Code
1. Install "Live Server" extension
2. Right-click `index.html`
3. Click "Open with Live Server"

---

## ✏️ Step 2: Personalize (2 minutes)

### Must Change:
1. **Your Name** - Search for "Jane Doe" in `index.html` and replace everywhere
2. **Your Title** - Update the hero headline and tagline
3. **Your Story** - Update the About section with your bio
4. **Your Projects** - Update project names, descriptions, and categories

### Quick Find & Replace:
- **Name**: `Jane Doe` → `Your Name`
- **Logo**: `JD.` → `YN.` (your initials)
- **Copyright**: Update year and name in footer

---

## 🎨 Step 3: Add Your Images (1 minute)

Replace these files in the `/assets/` folder:

1. **profile.png** - Your photo (400x400px)
2. **project1.png** - First project (600x400px)
3. **project2.png** - Second project (600x400px)
4. **project3.png** - Third project (600x400px)

**No images?** Don't worry! Placeholder SVGs will show automatically.

---

## 🚀 Step 4: Deploy (1 minute)

### Fastest: Netlify Drop
1. Go to: https://app.netlify.com/drop
2. Drag your entire portfolio folder
3. Done! You get a live URL instantly

### Best: GitHub Pages
1. Create GitHub repo: `yourusername.github.io`
2. Upload all files
3. Enable Pages in Settings
4. Live at: `https://yourusername.github.io`

---

## ✅ That's It!

Your portfolio is live! 🎉

---

## 🔧 Optional: Customize Further

### Change Colors (30 seconds)
Open `style.css`, find `:root` section (line 1), and update:
```css
--primary-color: #6366f1;    /* Your brand color */
--secondary-color: #ec4899;  /* Accent color */
```

### Add More Projects (2 minutes)
Copy any project card block in `index.html` and paste it in the project grid. Update the content.

### Update Social Links (30 seconds)
In the footer of `index.html`, update the links to your profiles:
```html
<a href="https://twitter.com/yourhandle">Twitter</a>
<a href="https://linkedin.com/in/yourprofile">LinkedIn</a>
```

---

## 📚 Need More Help?

- **Full Customization**: See `CUSTOMIZE.md`
- **All Features**: See `FEATURES.md`
- **Deployment Options**: See `DEPLOY.md`
- **Complete Guide**: See `README.md`

---

## 🎯 Pro Tips

1. **Test on mobile** - Most visitors use phones
2. **Compress images** - Use https://tinypng.com before uploading
3. **Add analytics** - Use Google Analytics to track visitors
4. **Share everywhere** - LinkedIn, Twitter, email signature
5. **Keep updating** - Add new projects regularly

---

## ⚡ Common Issues

**Site not showing content?**
- Hard refresh: `Ctrl + F5` (Windows) or `Cmd + Shift + R` (Mac)
- Check browser console for errors

**Images not loading?**
- Verify files are in `/assets/` folder
- Check file names match exactly (case-sensitive)

**Animations not working?**
- Ensure JavaScript is enabled
- Check that `script.js` is loaded

---

## 🎨 Recommended Customizations

**Beginner** (5 minutes):
- ✅ Update name and bio
- ✅ Add your photo
- ✅ Change project descriptions

**Intermediate** (15 minutes):
- ✅ Add project screenshots
- ✅ Update social links
- ✅ Change color scheme
- ✅ Add more projects

**Advanced** (30 minutes):
- ✅ Customize animations
- ✅ Add new sections
- ✅ Modify layout
- ✅ Implement contact form backend

---

## 🚀 Go Live Checklist

Before deploying:
- [ ] Updated all personal info
- [ ] Replaced placeholder images
- [ ] Tested on mobile
- [ ] Checked all links work
- [ ] Updated meta tags
- [ ] Compressed images
- [ ] Tested in multiple browsers

---

**You're all set!** 🎊

Your portfolio is ready to impress clients, recruiters, and collaborators!

Need detailed help with anything? Check the other documentation files! 📚
