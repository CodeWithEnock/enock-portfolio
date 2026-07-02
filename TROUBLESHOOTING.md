# 🔧 Troubleshooting Guide

Common issues and how to fix them.

---

## 🚨 Critical Issues

### Site Not Loading At All

**Problem**: Blank white page or nothing shows

**Solutions**:
1. **Hard refresh**: Ctrl+F5 (Windows) or Cmd+Shift+R (Mac)
2. **Check file location**: Ensure index.html is in the root folder
3. **Check browser console**: F12 → Console tab, look for errors
4. **Try different browser**: Rule out browser-specific issues
5. **Check server**: Ensure local server is running on correct port

**Still not working?**
- Verify all files exist (index.html, style.css, script.js)
- Check file names are spelled correctly (case-sensitive)
- Ensure files are saved

---

### Only Navigation Showing

**Problem**: Just the nav bar visible, no content below

**Solutions**:
1. **Check CSS loading**: View page source, verify `<link href="style.css">` is present
2. **Check file path**: Ensure style.css is in same folder as index.html
3. **Loader stuck**: The page loader might be visible
   - Add this to style.css temporarily:
   ```css
   .page-loader { display: none !important; }
   ```
4. **Clear cache**: Hard refresh (Ctrl+F5)

---

## 🖼️ Image Issues

### Images Not Showing

**Problem**: Broken image icons or placeholder SVGs only

**Solutions**:
1. **Check files exist**: Verify images are in `/assets/` folder
2. **Check file names**: Must match exactly (case-sensitive)
   - `profile.png` ≠ `Profile.png`
3. **Check file paths**: Should be `assets/profile.png` not `/assets/profile.png`
4. **Check file formats**: Use .png or .jpg only
5. **Clear cache**: Ctrl+F5

**Intentional behavior**: Placeholders show when real images missing

---

### Images Load Slowly

**Problem**: Images take long time to appear

**Solutions**:
1. **Compress images**: Use https://tinypng.com
2. **Reduce file sizes**: Keep under 500KB per image
3. **Correct dimensions**: 
   - Profile: 400x400px
   - Projects: 600x400px
4. **Use optimized formats**: PNG for graphics, JPG for photos

---

## 🎭 Animation Issues

### Animations Not Working

**Problem**: No scroll reveals, particles, or effects

**Solutions**:
1. **Check JavaScript loaded**: View page source, verify `<script src="script.js">` present
2. **Check console**: F12 → Console, look for errors
3. **JavaScript enabled**: Ensure not disabled in browser
4. **Wait for load**: Some animations start after page fully loads
5. **Scroll down**: Reveal animations trigger on scroll

---

### Animations Laggy or Stuttering

**Problem**: Choppy animation, poor performance

**Solutions**:
1. **Close other tabs**: Free up browser resources
2. **Update browser**: Ensure using latest version
3. **Check CPU usage**: Close heavy applications
4. **Reduce particles**: In script.js, change:
   ```javascript
   const particleCount = 40; // Reduce from 80
   ```
5. **Disable effects**: In style.css:
   ```css
   .cursor-glow { display: none !important; }
   ```

---

### Page Loader Stuck

**Problem**: Loading screen never goes away

**Solutions**:
1. **Force hide**: Add to style.css:
   ```css
   .page-loader { display: none !important; }
   ```
2. **Check JavaScript**: Ensure script.js is loading
3. **Console errors**: Check F12 console for JavaScript errors
4. **Clear cache**: Hard refresh

---

## 📱 Mobile Issues

### Mobile Menu Not Opening

**Problem**: Hamburger icon doesn't respond

**Solutions**:
1. **Check JavaScript**: Ensure script.js loaded
2. **Console errors**: Check mobile console (Chrome DevTools → Device Mode)
3. **Try different gesture**: Tap center of icon
4. **Check z-index**: Menu might be behind other elements
5. **Reload page**: Sometimes helps

---

### Mobile Menu Won't Close

**Problem**: Menu stays open when clicking links

**Solutions**:
1. **Click outside**: Touch area outside menu
2. **Click X icon**: Tap hamburger icon when open
3. **Reload page**: Force close by reloading

---

### Site Looks Broken on Mobile

**Problem**: Elements overlapping, too small, or off-screen

**Solutions**:
1. **Check viewport tag**: Verify in `<head>`:
   ```html
   <meta name="viewport" content="width=device-width, initial-scale=1.0">
   ```
2. **Test in Chrome DevTools**: Desktop Chrome → F12 → Device Mode
3. **Test on real device**: Emulators don't always match reality
4. **Check media queries**: Ensure CSS breakpoints are working

---

## 🎨 Styling Issues

### Colors Look Wrong

**Problem**: Colors don't match expected design

**Solutions**:
1. **Check CSS variables**: In style.css `:root` section
2. **Clear cache**: Ctrl+F5
3. **Check file loaded**: View page source, verify style.css linked
4. **Browser rendering**: Try different browser
5. **Monitor calibration**: Check on different screen

---

### Fonts Not Loading

**Problem**: Text appears in default system font

**Solutions**:
1. **Check Google Fonts**: In `<head>`, verify:
   ```html
   <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800&family=Outfit:wght@400;700&display=swap" rel="stylesheet">
   ```
2. **Check internet**: Fonts load from CDN, need connection
3. **Clear cache**: Force reload
4. **Check CSS**: Verify font-family declarations
5. **Fallback working**: System fonts should still look okay

---

### Glassmorphism Not Working

**Problem**: No blur/frost effect on cards

**Solutions**:
1. **Browser support**: Older browsers don't support `backdrop-filter`
2. **Update browser**: Use latest version
3. **Try different browser**: Safari, Chrome, Edge support it
4. **Check CSS**: Verify `.glass` class has:
   ```css
   backdrop-filter: blur(30px) saturate(180%);
   -webkit-backdrop-filter: blur(30px) saturate(180%);
   ```

---

## 🖱️ Interaction Issues

### Buttons Not Clickable

**Problem**: Can't click buttons or links

**Solutions**:
1. **Check z-index**: Element might be behind something
2. **Check pointer-events**: Should be `auto` not `none`
3. **JavaScript error**: Check console for errors
4. **Clear cache**: Hard refresh
5. **Try different button**: Isolate the issue

---

### Hover Effects Not Working

**Problem**: No hover state changes

**Solutions**:
1. **Mouse vs touch**: Touch devices don't have hover
2. **Check CSS**: Verify `:hover` selectors exist
3. **JavaScript conflict**: Check console for errors
4. **Clear cache**: Reload page

---

### Forms Not Submitting

**Problem**: Contact form doesn't send

**Solutions**:
1. **Expected behavior**: Current form just shows animation
2. **No backend**: You need a backend service to actually send emails
3. **Options for real submission**:
   - Use Netlify Forms (if hosting on Netlify)
   - Use Formspree: https://formspree.io
   - Use EmailJS: https://www.emailjs.com
   - Build custom backend
4. **Check console**: Look for JavaScript errors

---

## 🌐 Deployment Issues

### GitHub Pages Not Working

**Problem**: Site not showing after deploying

**Solutions**:
1. **Wait**: Can take 10-15 minutes
2. **Check settings**: Settings → Pages → ensure enabled
3. **Check branch**: Must be main/master branch
4. **Check folder**: Must be root folder
5. **Check URL**: Use correct URL format
6. **Force rebuild**: Make a small edit and commit
7. **Check errors**: Actions tab shows build logs

---

### Custom Domain Not Working

**Problem**: Domain doesn't load your site

**Solutions**:
1. **Wait**: DNS can take 24-48 hours
2. **Check DNS records**: Verify A and CNAME records
3. **Check nameservers**: If using Netlify/Vercel
4. **Check GitHub settings**: Add domain in repo settings
5. **Check HTTPS**: Try both http:// and https://
6. **Clear DNS cache**: 
   - Windows: `ipconfig /flushdns`
   - Mac: `sudo dscacheutil -flushcache`

---

### SSL Certificate Issues

**Problem**: "Not Secure" warning or HTTPS not working

**Solutions**:
1. **Wait**: SSL provisioning can take hours
2. **Check platform**: GitHub Pages auto-provides SSL
3. **Force HTTPS**: Enable in platform settings
4. **Check custom domain**: SSL must be set up for custom domains
5. **Contact support**: Platform support can help

---

## 🔍 SEO & Analytics Issues

### Not Appearing in Google

**Problem**: Site doesn't show in search results

**Solutions**:
1. **Wait**: Can take weeks for Google to index
2. **Submit to Search Console**: https://search.google.com/search-console
3. **Create sitemap**: Add sitemap.xml
4. **Check robots.txt**: Ensure not blocking crawlers
5. **Add content**: More text content helps
6. **Get backlinks**: Other sites linking to yours

---

### Analytics Not Tracking

**Problem**: No data in Google Analytics

**Solutions**:
1. **Wait**: Can take 24-48 hours for first data
2. **Check tracking code**: Verify correct placement
3. **Check tracking ID**: Ensure ID is correct
4. **Ad blockers**: Disable ad blocker, test in incognito
5. **Visit site**: Generate test traffic yourself
6. **Real-time check**: Use Real-Time report in Analytics

---

## 💻 Browser-Specific Issues

### Safari-Specific Problems

**Common issues**:
- Older Safari doesn't support all features
- Update to latest Safari version
- Use vendor prefixes: `-webkit-`
- Test on actual iPhone/Mac

---

### Firefox-Specific Problems

**Common issues**:
- Some CSS properties differ
- Check Firefox console specifically
- Use `-moz-` prefixes if needed
- Update to latest Firefox

---

### IE/Old Edge Issues

**Solution**: Don't support Internet Explorer
- Direct users to modern browsers
- Add browser warning if desired
- IE doesn't support modern CSS/JS

---

## 🔧 Development Issues

### Local Server Not Starting

**Problem**: Can't run python/node server

**Solutions**:
1. **Check Python installed**: `python --version`
2. **Try Python 3**: `python3 -m http.server 8000`
3. **Port already in use**: Try different port: `8001`, `8080`
4. **Use different server**: Try Node.js, VS Code Live Server
5. **Check firewall**: Might be blocking port

---

### Files Not Updating

**Problem**: Changes not showing

**Solutions**:
1. **Save files**: Ensure all files saved (check asterisk in tab)
2. **Hard refresh**: Ctrl+F5
3. **Clear cache**: Browser settings → Clear cache
4. **Check file**: Viewing correct file?
5. **Restart server**: Stop and start local server
6. **Different browser**: Rule out caching

---

### Console Errors

**Common errors and fixes**:

**"Failed to load resource"**
- File path wrong
- File doesn't exist
- Check spelling

**"Uncaught ReferenceError"**
- JavaScript syntax error
- Variable not defined
- Check script.js line number

**"Uncaught TypeError"**
- Trying to access null element
- Element might not exist in DOM
- Check HTML structure

**"Mixed Content"**
- HTTP resource on HTTPS page
- Update links to HTTPS
- Use protocol-relative URLs

---

## 🎯 Performance Issues

### Slow Loading

**Problem**: Page takes too long to load

**Solutions**:
1. **Compress images**: Use TinyPNG
2. **Check file sizes**: Keep total under 3MB
3. **Test internet speed**: Slow connection?
4. **Remove unused code**: Clean up extra CSS/JS
5. **Use CDN**: For hosting
6. **Check server**: Slow hosting provider?

---

### PageSpeed Insights Low Score

**Problem**: Poor performance score

**Solutions**:
1. **Compress images**: Biggest impact usually
2. **Remove unused CSS**: Consider minifying
3. **Optimize fonts**: Limit font weights
4. **Enable compression**: Gzip on server
5. **Use caching**: Set up browser caching
6. **Consider AMP**: For mobile (advanced)

---

## 🆘 Emergency Fixes

### Everything is Broken

**Nuclear option** - Start over:

1. **Backup current files**: Copy everything
2. **Re-download original**: Get clean copy
3. **Add images**: Copy just your images
4. **Update content**: Change only text content
5. **Test each change**: Verify works after each edit
6. **Deploy**: When working locally

---

### Need to Undo Changes

**Solutions**:
1. **Git**: If using version control, `git checkout`
2. **Backups**: Restore from backup
3. **Ctrl+Z**: Undo in editor
4. **Re-download**: Get original files again
5. **Start fresh**: Sometimes easier

---

## 📞 Getting Help

### Where to Ask

1. **Stack Overflow**: For code-specific issues
2. **Reddit** (r/webdev): For general advice
3. **Discord**: Web dev communities
4. **GitHub Issues**: If using Git
5. **Platform support**: Netlify/Vercel/GitHub support

### How to Ask

Include:
- **What you're trying to do**
- **What's happening instead**
- **What you've already tried**
- **Error messages** (full text)
- **Browser and OS**
- **Screenshot** if helpful

---

## 🎓 Learning More

If stuck, these resources help:

- **MDN Web Docs**: https://developer.mozilla.org
- **CSS-Tricks**: https://css-tricks.com
- **Stack Overflow**: https://stackoverflow.com
- **W3Schools**: https://w3schools.com
- **freeCodeCamp**: https://freecodecamp.org

---

## ✅ Prevention Tips

Avoid issues by:

1. **Test frequently**: After each change
2. **Save often**: Don't lose work
3. **Keep backups**: Copy files regularly
4. **Use version control**: Learn Git basics
5. **Test everywhere**: Different browsers/devices
6. **Read docs**: Check documentation first
7. **Go slow**: One change at a time
8. **Ask early**: Don't struggle alone for hours

---

**Remember: Every developer faces these issues. It's normal! 🚀**

The key is methodical debugging: change one thing, test, repeat.
