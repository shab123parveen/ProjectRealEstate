# 🏠 RealEstate Pro

A **premium, demo-grade Real Estate Management Platform** built with Next.js 14+, designed to showcase a luxury SaaS product capable of securing $20,000–$30,000 real estate software contracts.

![Next.js](https://img.shields.io/badge/Next.js-14+-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4+-38B2AC?style=flat-square&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## ✨ Features

### 🌐 Public Website
- **Landing Page** – Hero section with animated counters, featured listings, testimonials, and CTAs
- **About Page** – Company story, team members, values, and stats
- **Properties Listing** – Searchable, filterable property grid with animations
- **Property Detail** – Image gallery, property info, agent contact modal
- **Contact Page** – Contact form with validation and success feedback

### 🔐 Admin Dashboard
- **Dashboard Overview** – Stats cards, market trends charts, property distribution
- **Properties Management** – Full CRUD operations with add/edit/delete modals
- **Analytics** – Views tracking, sales performance, top properties
- **Financial** – Revenue charts, commission tracking, payout summaries
- **Documents** – Document management with upload and filtering
- **Settings** – Profile, notifications, security, and billing settings

### 🎨 UI/UX
- **Luxury Design** – Premium green/white color palette
- **Smooth Animations** – Framer Motion page transitions and micro-interactions
- **Responsive** – Mobile-first design that works on all devices
- **Accessible** – Keyboard navigation and screen reader support

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | Next.js 14+ (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS |
| **UI Components** | Custom ShadCN-style components + Radix UI |
| **Animations** | Framer Motion |
| **Charts** | Recharts |
| **Icons** | Lucide React |
| **State Management** | React Context + localStorage |
| **Data** | In-memory mock data (no database required) |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd realestate-pro

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

---

## 📁 Project Structure

```
realestate-pro/
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes (mock endpoints)
│   │   ├── analytics/
│   │   ├── clients/
│   │   ├── documents/
│   │   ├── financials/
│   │   └── properties/
│   ├── about/                    # About page
│   ├── contact/                  # Contact page
│   ├── dashboard/                # Admin dashboard
│   │   ├── analytics/
│   │   ├── documents/
│   │   ├── financial/
│   │   ├── properties/
│   │   ├── settings/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── login/                    # Login page
│   ├── properties/               # Properties listing
│   ├── property/[id]/            # Property detail
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                  # Landing page
├── components/
│   ├── layout/                   # Layout components
│   │   ├── dashboard-header.tsx
│   │   ├── dashboard-sidebar.tsx
│   │   ├── public-footer.tsx
│   │   └── public-header.tsx
│   ├── property/                 # Property components
│   │   └── property-card.tsx
│   └── ui/                       # UI components (ShadCN-style)
│       ├── animated-counter.tsx
│       ├── avatar.tsx
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── select.tsx
│       ├── skeleton.tsx
│       ├── switch.tsx
│       ├── tabs.tsx
│       ├── toast.tsx
│       └── toaster.tsx
├── context/                      # React Context providers
│   ├── auth-context.tsx
│   └── property-context.tsx
├── hooks/                        # Custom hooks
│   └── use-toast.ts
├── lib/                          # Utilities & data
│   ├── mock-data.ts              # Mock data & types
│   └── utils.ts                  # Utility functions
├── public/                       # Static assets
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🎯 Key Features Explained

### Mock Data System
The application uses a comprehensive mock data system located in `lib/mock-data.ts`:
- **12 Properties** – Diverse property types (apartments, houses, commercial)
- **3 Agents** – Sample agent profiles with images
- **3 Clients** – Sample client data
- **4 Transactions** – Sample transaction records
- **4 Documents** – Sample document entries

All data persists in localStorage for a realistic demo experience.

### Authentication
Mock authentication accepts any email/password combination for demo purposes:
```typescript
// Login with any credentials
Email: demo@example.com
Password: anything
```

### State Management
- **PropertyContext** – Manages properties with CRUD operations
- **AuthContext** – Handles authentication state
- **useToast** – Toast notification system

### API Routes
All API routes simulate network delays (300-800ms) for a realistic experience:
- `GET /api/properties` – List all properties
- `GET /api/analytics` – Get analytics data
- `GET /api/financials` – Get financial data
- `GET /api/clients` – List all clients
- `GET /api/documents` – List all documents

---

## 🎨 Customization

### Colors
The primary color scheme uses green (#22c55e). To change, update:
- `app/globals.css` – CSS variables
- Tailwind classes throughout components

### Mock Data
Edit `lib/mock-data.ts` to customize:
- Property listings
- Agent profiles
- Analytics data
- Company statistics

### Images
Property and team images use Unsplash URLs. Replace with your own images for production.

---

## 📱 Responsive Breakpoints

| Breakpoint | Width | Target |
|------------|-------|--------|
| `sm` | 640px | Mobile landscape |
| `md` | 768px | Tablets |
| `lg` | 1024px | Small laptops |
| `xl` | 1280px | Desktops |
| `2xl` | 1536px | Large screens |

---

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Docker
```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./
EXPOSE 3000
CMD ["npm", "start"]
```

### Static Export
```bash
# Update next.config.ts
# Add: output: 'export'

npm run build
# Output in 'out' directory
```

---

## 🧪 Testing

```bash
# Run linting
npm run lint

# Type checking
npm run type-check
```

---

## 📝 Environment Variables

No environment variables are required for the demo. For production, you may add:

```env
# .env.local
NEXT_PUBLIC_API_URL=https://api.example.com
NEXT_PUBLIC_MAPS_API_KEY=your_maps_key
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) – React framework
- [Tailwind CSS](https://tailwindcss.com/) – Utility-first CSS
- [Radix UI](https://www.radix-ui.com/) – Accessible primitives
- [Framer Motion](https://www.framer.com/motion/) – Animation library
- [Recharts](https://recharts.org/) – Chart library
- [Lucide](https://lucide.dev/) – Icon library
- [Unsplash](https://unsplash.com/) – Stock images

---

## 📞 Support

For questions or support, please open an issue or contact the development team.

---

<div align="center">
  <p>Built with ❤️ for the real estate industry</p>
  <p><strong>RealEstate Pro</strong> – Premium Property Management Platform</p>
</div>
