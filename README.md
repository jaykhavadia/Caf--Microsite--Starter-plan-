# Café Microsite

A production-ready, free, open-source Next.js 14 microsite for cafés and restaurants. Built with TypeScript, Tailwind CSS, and optimized for WhatsApp-first ordering.

## ✨ Features

- **🚀 Performance**: Optimized for Core Web Vitals with Lighthouse scores ≥90
- **📱 Mobile-First**: Responsive design optimized for mobile devices
- **💬 WhatsApp Integration**: Direct ordering via WhatsApp with prefilled messages
- **🎨 Modern UI**: Beautiful, accessible design with Tailwind CSS
- **⚡ Fast Loading**: Static generation and optimized images
- **🔧 Configurable**: Easy customization via data files
- **📊 SEO Ready**: Meta tags, Open Graph, and structured data
- **♿ Accessible**: WCAG compliant with proper landmarks and focus states

## 🏗️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **Fonts**: Google Fonts (Inter + Playfair Display)
- **Images**: Next.js Image optimization
- **Linting**: ESLint + Prettier
- **Git Hooks**: Husky

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd cafe-microsite
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Edit `.env.local` with your business details:
   ```env
   NEXT_PUBLIC_BUSINESS_NAME="Your Café Name"
   NEXT_PUBLIC_WHATSAPP_PHONE="91XXXXXXXXXX"
   NEXT_PUBLIC_GOOGLE_MAPS_PLACE_ID=""
   NEXT_PUBLIC_ADDRESS_LINE="Your Address"
   NEXT_PUBLIC_CITY="Mumbai"
   NEXT_PUBLIC_PIN="400050"
   NEXT_PUBLIC_N8N_WEBHOOK=""
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   ├── Hero.tsx           # Hero section
│   ├── MenuGrid.tsx       # Menu display
│   ├── WhatsAppCTA.tsx    # WhatsApp ordering
│   └── ...                # Other components
├── data/                  # Configuration files
│   ├── site.ts            # Business information
│   ├── menu.ts            # Menu items
│   └── reviews.ts         # Customer reviews
├── lib/                   # Utility functions
│   ├── currency.ts        # Price formatting
│   ├── wa.ts             # WhatsApp utilities
│   └── analytics.ts      # Analytics helpers
└── public/                # Static assets
    └── images/            # Image files
```

## ⚙️ Configuration

### Business Information (`data/site.ts`)

Update your café's details:
- Business name and tagline
- Address and contact information
- Operating hours
- Social media links

### Menu Items (`data/menu.ts`)

Customize your menu with:
- Categories (Coffee, Bakes, etc.)
- Item details (name, price, description)
- Images and tags
- Vegetarian indicators

### Reviews (`data/reviews.ts`)

Add customer testimonials:
- Review text and customer names
- Ratings and dates
- Customize as needed

## 🎨 Customization

### Colors

Modify the color scheme in `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    50: '#fef7ee',    // Light orange
    500: '#ed7516',   // Main orange
    900: '#762e12',   // Dark orange
  },
  secondary: {
    // Gray scale
  }
}
```

### Fonts

Change fonts in `app/layout.tsx`:
```typescript
import { Inter, Playfair_Display } from 'next/font/google'
// Or use custom fonts
```

### Layout

Adjust spacing and layout in `app/globals.css`:
```css
.section-padding {
  @apply py-16 px-4 sm:px-6 lg:px-8;
}
```

## 📱 WhatsApp Integration

The site automatically generates WhatsApp order links with prefilled messages:

- **Individual items**: "Hi [Café Name]! I'd like to order: [Item Name]"
- **General orders**: "Hi [Café Name]! I'd like to place an order."

Configure your WhatsApp number in `.env.local`:
```env
NEXT_PUBLIC_WHATSAPP_PHONE="91XXXXXXXXXX"
```

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy on Vercel**
   - Connect your GitHub repository
   - Add environment variables
   - Deploy automatically

### Other Platforms

- **Netlify**: Use `npm run build` and deploy the `out` directory
- **AWS S3**: Build and upload static files
- **Custom Server**: Use `npm run build && npm start`

## 📊 Performance

### Lighthouse Scores Target

- **Performance**: ≥90
- **Accessibility**: ≥95
- **Best Practices**: ≥95
- **SEO**: ≥95

### Optimization Features

- Image optimization with Next.js Image
- Font optimization with `display=swap`
- Static generation where possible
- Minimal JavaScript bundle
- Optimized CSS with Tailwind

## 🔧 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run typecheck    # Run TypeScript check
```

### Code Quality

- **ESLint**: Code linting with Next.js rules
- **Prettier**: Code formatting
- **Husky**: Pre-commit hooks
- **TypeScript**: Strict type checking

## 📸 Adding Images

1. **Place images in `public/images/`**
2. **Update menu items** in `data/menu.ts`:
   ```typescript
   {
     id: "cap",
     name: "Cappuccino",
     image: "/images/cappuccino.jpg"
   }
   ```

3. **Optimize images** for web (recommended: WebP format)

## 🌐 SEO & Analytics

### Meta Tags

Automatically generated from `data/site.ts`:
- Page title and description
- Open Graph tags
- Twitter Card support

### Structured Data

JSON-LD schema for restaurants:
- Business information
- Address and contact details
- Operating hours

### Analytics

Placeholder for Google Analytics or other tracking:
```typescript
// lib/analytics.ts
export const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  // Implement your analytics here
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

- **Issues**: Create a GitHub issue
- **Questions**: Open a discussion
- **Customization**: Check the configuration files

## 🙏 Acknowledgments

- Built with Next.js and Tailwind CSS
- Icons from Heroicons
- Fonts from Google Fonts
- WhatsApp Business API integration

---

**Ready to launch your café's online presence?** 🚀

Start with this template and customize it for your business. The site is optimized for performance, accessibility, and conversion - perfect for driving WhatsApp orders!
