# ליאם פיתוח ואחזקה - Landing Page Setup Guide

## 📁 Project Structure
```
liam-website/
├── index.html          # Main HTML file
├── styles.css          # All styles
├── script.js           # JavaScript functionality
└── images/            # Create this folder for your images
    ├── construction-site.jpg    # Hero background
    ├── liam-photo.jpg          # Your photo
    ├── project-1.jpg           # Gallery images
    ├── project-2.jpg
    └── ...
```

## 🖼️ Image Replacement Guide

### Required Images:
1. **Hero Background** (`images/construction-site.jpg`)
   - Size: 1920x1080px minimum
   - Format: JPG or WebP
   - Location in code: Line 88 in `styles.css`

2. **Liam's Photo** (`images/liam-photo.jpg`)
   - Size: 600x400px recommended
   - Format: JPG
   - Location in code: Line 224 in `index.html`

3. **Gallery Projects** (`images/project-1.jpg` to `project-10.jpg`)
   - Size: 400x300px recommended
   - Format: JPG
   - Location in code: Lines 241-250 in `index.html`

### How to Add Images:
1. Create an `images` folder in your project
2. Add your images with the exact names above
3. Or update the image paths in the HTML/CSS files

## 📊 Form Data Collection Options

### Option 1: WhatsApp (Currently Active) ✅
- **Pros**: Instant, no setup needed
- **Cons**: Manual data entry
- **Setup**: Already configured!

### Option 2: Google Sheets (Recommended) 📈
**Setup Steps:**
1. Create a new Google Sheet
2. Go to Extensions > Apps Script
3. Copy the script from `script.js` comments (line 73-89)
4. Deploy as Web App
5. Copy the URL to `CONFIG.googleScriptURL` in `script.js`
6. Uncomment Google Sheets method in form handlers

### Option 3: EmailJS 📧
**Setup Steps:**
1. Sign up at [emailjs.com](https://www.emailjs.com)
2. Create email service (Gmail/Outlook)
3. Create email template
4. Add your IDs to CONFIG in `script.js`
5. Add EmailJS script to HTML
6. Uncomment Email method in form handlers

### Option 4: Netlify Forms (If hosting on Netlify) 🚀
- Add `netlify` attribute to forms
- Data collected in Netlify dashboard
- Free up to 100 submissions/month

## 🌐 Domain & Hosting Setup

### Step 1: Buy Domain (Porkbun)
1. Go to [porkbun.com](https://porkbun.com)
2. Search for `liam-pituach.com`
3. Add to cart (~$10/year)
4. Complete purchase

### Step 2: Host on Netlify (FREE)
1. Go to [netlify.com](https://www.netlify.com)
2. Sign up with GitHub/Email
3. Drag your `liam-website` folder to Netlify
4. Site goes live with temporary URL

### Step 3: Connect Domain
1. In Netlify: Site Settings > Domain Management
2. Click "Add custom domain"
3. Enter `liam-pituach.com`
4. Copy DNS settings
5. In Porkbun: DNS > Update nameservers
6. Wait 24-48 hours for propagation

## 🎨 Customization

### Colors (in `styles.css`):
```css
--primary-blue: #00A3E0;    /* Light blue */
--dark-blue: #003C71;        /* Dark blue headers */
--accent-orange: #FF6B35;   /* Orange CTAs */
```

### Fonts:
- Currently using Heebo (Hebrew-optimized)
- Change in HTML `<head>` section

### Content:
- All text is in the HTML file
- Search and replace to update

## 📱 Mobile Optimization
- Fully responsive
- Mobile menu included
- Touch-friendly buttons
- Optimized forms

## 🔧 Testing Checklist
- [ ] All images loaded
- [ ] Forms working (WhatsApp opens)
- [ ] Mobile responsive
- [ ] Smooth scrolling works
- [ ] Contact info correct
- [ ] Hebrew text displays properly

## 📞 Support
- WhatsApp forms send to: 054-6461638
- Email: liam.pt.israel@gmail.com

## 🚀 Launch Checklist
1. [ ] Replace all placeholder images
2. [ ] Update contact information
3. [ ] Test all forms
4. [ ] Check mobile view
5. [ ] Buy domain
6. [ ] Deploy to Netlify
7. [ ] Connect domain
8. [ ] Test live site

## 💡 Admin Features
- View saved leads: Add `?admin=true` to URL
- Default password: `1234` (CHANGE THIS!)
- Downloads leads as CSV file

## 📈 Analytics (Optional)
Add Google Analytics:
```html
<!-- Add before </head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🔒 Security Notes
1. Change admin password in `script.js` (line 345)
2. Use HTTPS (Netlify provides free SSL)
3. Validate phone numbers server-side if using Google Sheets
4. Consider adding reCAPTCHA for spam protection

## ✅ Ready to Deploy!
Your landing page is now ready. Follow the steps above to:
1. Add your images
2. Choose form collection method
3. Deploy to Netlify
4. Connect your domain

Good luck with your business! 🎉
