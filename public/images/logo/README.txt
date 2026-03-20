LOGO SETUP FOR IJEM WEBSITE

📁 PLACE YOUR LOGO HERE:
Add your IJEM logo file as: ijem-logo.png

📋 RECOMMENDED SPECIFICATIONS:
• Format: PNG (with transparent background)
• Size: 200x200 pixels or larger
• File size: Under 500KB
• Background: Transparent or white
• Style: Clean, professional, readable

🔄 ALTERNATIVE FILENAMES:
If your logo has a different name, update the path in:
src/components/Navbar.js line 39
Change: src="/images/logo/ijem-logo.png"
To: src="/images/logo/your-logo-name.png"

✅ CURRENT SETUP:
- Logo displays in top-left navbar
- Gold background container (12x12)
- Fallback to "IJEM" text if image not found
- Responsive sizing (10x10 image in 12x12 container)

📱 MOBILE & DESKTOP:
Logo appears on all devices with proper sizing.
