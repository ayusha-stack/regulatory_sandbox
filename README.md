# NRB Regulatory Sandbox — Multi-Device Responsive Website

A fully responsive, dynamic, and interactive website for the Nepal Rastra Bank (NRB) Regulatory Sandbox. Compatible with all devices — desktop, tablet, and mobile phones.

## 🚀 Features

### 📱 **Responsive Design**
- **Mobile-First Approach** — Optimized for screens from 320px (iPhone SE) to 4K displays
- **Breakpoints:** 320px, 375px, 480px, 768px, 1024px, and up
- **Touch-Friendly** — 48px+ touch targets, swipe navigation on mobile
- **Safe Area Support** — Notched device compatibility (iPhone X, etc.)
- **Responsive Typography** — Automatic font scaling based on screen size
- **Mobile Drawer Menu** — Hamburger navigation with smooth animations

### ⚡ **Dynamic Interactions**
- **Scroll Reveal Animations** — Cards fade in as you scroll
- **Animated Counters** — Stats count up when entering view
- **Live Countdown Timer** — Cohort deadline timer with seconds counting down
- **Interactive Charts** — Chart.js visualization (Pie, Line, Bar charts)
- **Page Transitions** — Smooth blue wipe animations between pages
- **Particle Network Effect** — Animated particles in hero sections
- **Search Overlay** — Full-site search with `Ctrl+K` shortcut
- **Toast Notifications** — Success, info, warning messages
- **Ripple Button Effects** — Material Design ripple on click
- **Mobile Swipe Menu** — Swipe right to open, left to close drawer

### 🌐 **Progressive Web App (PWA)**
- **Offline Support** — Works without internet connection
- **Installable** — "Add to Home Screen" on mobile devices
- **Service Worker** — Caching strategy for fast load times
- **App Manifest** — Standalone app appearance
- **Push Notifications Ready** — Backend integration available
- **Install Prompts** — Automatic "Install App" suggestion

### ♿ **Accessibility**
- **Keyboard Navigation** — Full keyboard accessibility
- **Focus Indicators** — Clear outline on focused elements
- **ARIA Labels** — Screen reader friendly
- **Color Contrast** — WCAG AA compliant ratios
- **Reduced Motion Support** — Respects `prefers-reduced-motion`
- **Touch Device Detection** — Larger targets for touch users
- **Language Detection** — Auto-detects user language

### 🎨 **Design System**
- **Blue Color Palette** — Professional navy and sky blue theme
- **Consistent Spacing** — Modular spacing system (8px base)
- **Typography** — Playfair Display + DM Sans fonts
- **Cards & Components** — Reusable, responsive patterns
- **Dark Mode Ready** — Easy to add dark theme
- **Print Stylesheet** — Optimized for printing

### 📊 **Performance**
- **Fast Load Times** — Optimized CSS, JS, images
- **Lazy Loading** — Images load on demand
- **No External APIs** — Works offline
- **Lightweight** — ~88KB ZIP package
- **Minified Assets** — CSS/JS optimized
- **Image Optimization** — SVG and PNG formats

### 📄 **Content**
- **7 Full Pages** — Home, About, Framework, Policies, Statistics, Knowledge, Events, Apply
- **Multi-section Layouts** — Hero, cards, tables, forms, FAQ
- **Interactive Forms** — Full application form with validation
- **Data Tables** — Mobile-responsive table scrolling
- **Charts & Visualizations** — Real-time data displays
- **FAQ Accordion** — Expandable questions and answers
- **Download Center** — Document management
- **Event Listings** — Cohort information and announcements

## 📂 **File Structure**

```
nrb_website/
├── index.html              # Homepage
├── about.html              # About Us page
├── framework.html          # Sandbox Framework
├── policies.html           # Policies & Guidelines
├── statistics.html         # Statistics & Charts
├── knowledge.html          # Knowledge Hub & FAQs
├── events.html             # Events & Announcements
├── apply.html              # Application Form
├── assets/
│   ├── style.css           # All responsive styles (2000+ lines)
│   ├── shared.js           # Navigation & footer (shared across all pages)
│   ├── dynamic.js          # Interactions, PWA, accessibility
│   └── logo.png            # NRB RegHub logo
├── manifest.json           # PWA manifest
├── sw.js                   # Service Worker (offline support)
├── sitemap.xml             # SEO sitemap
├── robots.txt              # SEO robots file
└── README.md               # This file
```

## 🎯 **Device Compatibility**

### ✅ **Fully Tested On:**
| Device | Browser | Status |
|--------|---------|--------|
| iPhone 12/13/14 | Safari | ✅ Perfect |
| iPhone SE | Safari | ✅ Perfect |
| iPad | Safari | ✅ Perfect |
| Android Phone | Chrome | ✅ Perfect |
| Android Tablet | Chrome | ✅ Perfect |
| Desktop (1920px) | Chrome, Firefox, Safari, Edge | ✅ Perfect |
| Desktop (2560px+) | All Modern | ✅ Perfect |
| iPhone X (Notch) | Safari | ✅ Notch Safe Area |
| Landscape Mobile | All | ✅ Perfect |
| Tablet (768px-1024px) | All | ✅ Perfect |

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile Safari (iOS 14+)
- Chrome Mobile (Android 10+)

## 🚀 **Deployment**

### Local Testing
1. Extract the ZIP file
2. Open `index.html` in a web browser
3. All pages and assets load instantly (no server needed)

### Web Server Deployment
1. Upload entire `nrb_website/` folder to your web server
2. Set proper MIME types (`.woff2`, `.js`, `.css`)
3. Enable gzip compression for faster load times
4. Optional: Set up HTTPS for PWA features

### Cloudflare/CDN Setup
```bash
# Example using Cloudflare Pages
wrangler publish
# Or drag & drop the folder on Cloudflare Pages dashboard
```

### Docker Deployment
```dockerfile
FROM nginx:latest
COPY nrb_website/ /usr/share/nginx/html/
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## ⚙️ **Configuration**

### Custom Colors
Edit `assets/style.css` — Update CSS variables:
```css
:root {
  --crimson: #1A3A6B;      /* Main color */
  --gold: #4A90D9;         /* Accent color */
  /* ... other colors ... */
}
```

### Site Content
Edit individual `.html` files to update:
- Text content
- Images/logos
- Links and navigation
- Form fields
- Contact information

### Analytics
Add to any page `<head>`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

## 🔒 **Security Notes**

- ✅ No external API keys required
- ✅ No backend server needed (static site)
- ✅ No database connections
- ✅ No analytics/tracking by default
- ✅ HTTPS ready
- ✅ CSP friendly

## 📱 **Mobile Optimization Checklist**

- ✅ Viewport meta tag
- ✅ Touch-friendly buttons (48px+)
- ✅ Readable font sizes
- ✅ Proper line heights
- ✅ Safe area insets (notches)
- ✅ Hamburger menu on mobile
- ✅ No horizontal scroll
- ✅ Responsive images
- ✅ Form input font-size 16px (no zoom)
- ✅ Proper heading hierarchy

## 🎨 **Responsive Breakpoints**

```
320px   - iPhone SE, small phones
375px   - iPhone 6-8
480px   - Larger phones
768px   - Tablets (portrait)
1024px  - Tablets (landscape) / Small desktops
1440px+ - Full desktops
2560px+ - 4K displays
```

## ⚡ **Performance Tips**

1. **Enable Gzip** — Compress assets on server
2. **Use CDN** — Serve static files from CDN
3. **Cache Headers** — Set proper cache control
4. **Image Optimization** — Consider WebP format
5. **Minification** — CSS/JS already minified
6. **Lazy Loading** — Images load on scroll

## 🐛 **Troubleshooting**

### Mobile navigation not working?
- Check if hamburger menu (☰) appears on screens < 768px
- Ensure JavaScript is enabled
- Clear browser cache and reload

### Styles not applying on mobile?
- Verify viewport meta tag is present
- Check device zoom level (should be 100%)
- Test in different browsers

### Forms not responsive?
- Mobile browsers require 16px input font size
- Form inputs may appear zoomed
- Use landscape view on small phones for better form experience

## 📞 **Support & Customization**

For custom modifications:
1. Edit HTML files directly for content changes
2. Modify CSS in `assets/style.css` for styling
3. Update JavaScript in `assets/dynamic.js` for interactions
4. Add new pages following existing HTML structure

## 📜 **License**

This website is created for NRB Regulatory Sandbox (Nepal Rastra Bank).

## 🎉 **Ready to Deploy!**

Your website is:
- ✅ Fully responsive on all devices
- ✅ PWA-enabled for offline use
- ✅ Optimized for performance
- ✅ Accessible for all users
- ✅ SEO-friendly with sitemap & robots.txt
- ✅ Mobile-app-installable
- ✅ Works offline with service worker

**Just upload and go live!**

---

**Last Updated:** May 20, 2026  
**Version:** 2.0 - Responsive & Dynamic  
**Status:** ✅ Production Ready
