# In Jesus Ever Ministries (IJEM) Website

A modern, responsive full-stack website for In Jesus Ever Ministries (IJEM), built with React and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Clean, spiritual theme with dark blue (#0a1f44), gold accents, and white
- **Fully Responsive**: Mobile-first design that works on all devices
- **Smooth Animations**: Fade-in effects, scroll animations, and micro-interactions
- **SEO Optimized**: Semantic HTML5 structure with meta tags
- **Fast Loading**: Optimized components and lazy loading
- **Accessibility**: WCAG compliant with proper ARIA labels

## 📱 Pages

1. **Home**: Hero section, about preview, upcoming events, ministry highlights
2. **About**: Vision, mission, founder story (Ps. Blesson K Rajan), timeline
3. **Ministries**: Youth, Children, Leadership Development, Nation Outreach
4. **Events**: Past camps (Koinonia, Leaders Meet, Shekinah, etc.), upcoming camps
5. **VBS Program**: 2025 program across 15 states + Nepal, booking functionality
6. **Gallery**: Photo grid with filtering (camps, VBS, ministry, outreach)
7. **Vision India**: "India for Jesus, One District at a Time" initiative
8. **Donation**: Ministry needs, payment integration (UPI/Razorpay placeholders)
9. **Contact**: Contact form, prayer requests, office locations

## 🛠️ Tech Stack

- **Frontend**: React 18 with functional components and hooks
- **Styling**: Tailwind CSS with custom theme
- **Routing**: React Router v6
- **Icons**: Unicode symbols and emoji
- **Animations**: CSS animations and Intersection Observer API

## 📦 Installation

1. Clone the repository:
```bash
git clone [repository-url]
cd IJEM-Website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 🏗️ Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.js       # Navigation bar with mobile menu
│   ├── Footer.js       # Footer with links and info
│   ├── Hero.js         # Hero section component
│   ├── Card.js         # Card component with variants
│   └── Section.js      # Section wrapper with animations
├── pages/              # Page components
│   ├── Home.js         # Home page
│   ├── About.js        # About page
│   ├── Ministries.js   # Ministries page
│   ├── Events.js       # Events page
│   ├── VBS.js          # VBS Program page
│   ├── Gallery.js      # Gallery page
│   ├── VisionIndia.js  # Vision India page
│   ├── Donation.js     # Donation page
│   └── Contact.js      # Contact page
├── hooks/              # Custom React hooks
│   └── useScrollAnimation.js
├── App.js              # Main app component
├── index.js            # App entry point
└── index.css           # Global styles and Tailwind
```

## 🎨 Design System

### Colors
- **Primary Blue**: #0a1f44 (Dark blue)
- **Accent Gold**: #f4c430 (Gold)
- **Light**: #f8f9fa (Light background)
- **White**: #ffffff (White)

### Typography
- **Font Family**: Georgia (serif)
- **Headings**: Bold, serif font
- **Body**: Regular weight serif

### Components
- **Buttons**: Primary (gold background) and Secondary (outlined)
- **Cards**: White background with shadows and hover effects
- **Sections**: Consistent padding and container width

## 🚀 Deployment

### Netlify
1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Deploy!

### Vercel
1. Connect your repository to Vercel
2. Vercel will auto-detect React settings
3. Deploy!

### Other Platforms
Any platform supporting static React apps will work:
- GitHub Pages
- AWS S3 + CloudFront
- Firebase Hosting

## 📱 Mobile Responsiveness

The website is fully responsive with:
- **Mobile**: < 768px (single column, hamburger menu)
- **Tablet**: 768px - 1024px (adjusted layouts)
- **Desktop**: > 1024px (full layouts)

## 🎭 Animations

- **Scroll Animations**: Elements fade in when scrolling
- **Hover Effects**: Cards scale and add shadows
- **Transitions**: Smooth color and size changes
- **Loading**: Fade-in animations on page load

## 🔧 Customization

### Adding New Pages
1. Create new page component in `src/pages/`
2. Add route in `src/App.js`
3. Add navigation link in `src/components/Navbar.js`

### Modifying Colors
Update `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      'ijem-blue': '#your-color',
      'ijem-gold': '#your-color',
    }
  }
}
```

### Adding Components
Create reusable components in `src/components/` and import where needed.

## 📞 Contact Information

- **Phone**: +91 9946333012
- **Email**: ijemfornations@gmail.com
- **Founder**: Ps. Blesson K Rajan

## 🙏 Ministry Focus

- **Vision**: To nurture and empower young individuals to grow as devoted disciples
- **Mission**: To bring billions of souls into God's kingdom through prayer, leadership, youth movements, children's ministries, churches, and global outreach
- **Target**: Raising a fruitful generation

## 📄 License

This project is the property of In Jesus Ever Ministries (IJEM).

## 🤝 Contributing

This is a ministry website. For contributions or changes, please contact the ministry team.

---

Built with ❤️ for In Jesus Ever Ministries
