# Maison Belle Studio

> A refined, responsive beauty studio website for showcasing salon services, curated packages, editorial imagery, and appointment requests.

**Live Website:** [https://maison-belle-studio.vercel.app/](https://maison-belle-studio.vercel.app/)

Maison Belle Studio is a modern React and TypeScript website designed around a warm luxury aesthetic. The experience combines editorial service presentations, an interactive gallery, package offers, testimonials, and a request-first appointment flow that prepares a WhatsApp booking message.

---

## Overview

The project presents a complete salon website experience with:

- A luxury hero section with clear booking and service CTAs
- About and brand-value content
- Filterable service categories
- Interactive editorial gallery with keyboard-accessible lightbox
- Curated special offers
- Sample client testimonials
- Request-first appointment form
- WhatsApp booking request integration
- Contact, opening hours, and location presentation
- Responsive layouts for mobile, tablet, and desktop
- Motion effects with reduced-motion support
- Accessible navigation, focus states, and skip-to-content link

> The current project is a polished demo. Contact details, phone number, WhatsApp number, address, opening hours, prices, offers, and testimonials are configurable sample data and should be replaced with verified business information before a real commercial launch.

---

## Live Demo

[https://maison-belle-studio.vercel.app/](https://maison-belle-studio.vercel.app/)

The live deployment is hosted on Vercel.

---

## Technology Stack

- **React 19**
- **TypeScript**
- **Vite**
- **Tailwind CSS 4**
- **Framer Motion**
- **Lucide React**
- **Vercel** deployment

The project uses a component-based architecture with shared salon content centralized in `src/data/salonData.ts`.

---

## Key Features

### Service Discovery

Services are grouped into:

- Hair
- Makeup
- Skincare & Spa
- Nails

Each service card includes a description, duration, starting price, image, and a booking CTA that preselects the chosen service in the appointment form.

### Interactive Gallery

The gallery includes:

- Editorial masonry-style layouts
- Full-screen lightbox viewer
- Previous/next navigation
- Escape-key closing
- Left/right arrow keyboard navigation
- Accessible image labels and dialog controls

### Appointment Request Flow

The booking form:

- Validates name, phone, service, date, and time
- Prevents past-date selections
- Supports optional notes
- Creates a formatted WhatsApp booking request
- Displays a pending-confirmation summary
- Allows users to copy the prepared message
- Opens WhatsApp with the prepared request

Appointments are **not** automatically confirmed by the website. The request remains pending until the salon team confirms availability directly.

### WhatsApp Integration

WhatsApp links are generated with `buildWhatsAppUrl()` from `src/data/salonData.ts`. The destination number is configured through `STUDIO_CONFIG.whatsappNumber`.

The current number is demo content. Replace it with the salon's real international-format number before launch.

---

## Project Structure

```text
Maison-Belle-Studio/
├── public/
│   └── assets/
│       └── aistudio/
├── src/
│   ├── assets/
│   │   └── images/
│   ├── components/
│   │   ├── AboutSection.tsx
│   │   ├── BookingSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── Footer.tsx
│   │   ├── GallerySection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── OffersSection.tsx
│   │   ├── SalonImage.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   └── WhyChooseSection.tsx
│   ├── data/
│   │   └── salonData.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── bun.lock
```

---

## Getting Started

### Prerequisites

- Node.js 20 or newer recommended
- npm, Bun, or another compatible package manager

### Installation

Clone the repository:

```bash
git clone <repository-url>
cd Maison-Belle-Studio
```

Install dependencies:

```bash
npm install
```

or:

```bash
bun install
```

### Development

```bash
npm run dev
```

The development server is configured to run on:

```text
http://localhost:3000
```

### Production Build

```bash
npm run build
```

The optimized production output is generated in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

### Type Check

```bash
npm run lint
```

The lint script runs TypeScript with `--noEmit`.

---

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the Vite development server on port 3000 |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run the TypeScript compiler without emitting files |
| `npm run clean` | Remove generated `dist/` and `server.js` files |

---

## Configuration

Most business-facing content is centralized in:

```text
src/data/salonData.ts
```

The `STUDIO_CONFIG` object controls:

- Brand name
- Tagline
- Short description
- WhatsApp number
- Display phone number
- Email
- Address
- District label
- Opening hours
- Social handles

The same file also contains:

- Service data
- Categories
- Prices and durations
- Gallery items
- Brand values
- Special offers
- Testimonials
- Time slots
- Image paths

Update these values before launch to replace demo content.

### WhatsApp Number Format

Set `whatsappNumber` to international digits only:

```ts
whatsappNumber: '15550192834',
```

Do not include `+`, spaces, brackets, or dashes in `whatsappNumber`.

Use `whatsappDisplay` for a human-readable phone format:

```ts
whatsappDisplay: '+1 (555) 019-2834',
```

---

## Demo Content Notice

The current repository intentionally contains placeholder/demo content, including:

- Demo WhatsApp number
- Demo phone number
- Example email address
- Replaceable demo address
- Architectural placeholder map area
- Sample offers and prices
- Sample testimonials
- Demo social handles

These placeholders are clearly labeled in the interface. Replace them with verified business information before publishing the website for a real salon.

---

## Deployment

The live project is deployed on Vercel.

For a new Vercel deployment:

1. Import the GitHub repository into Vercel.
2. Select **Vite** as the framework preset.
3. Use:

   ```text
   Build Command: npm run build
   Output Directory: dist
   ```

4. Deploy.

The project uses Vite and does not require a custom server for the current frontend-only booking flow.

---

## Accessibility and UX

- Semantic page sections and navigation
- Skip-to-main-content link
- Keyboard-accessible gallery controls
- Escape and arrow-key lightbox navigation
- Focus-visible styling
- Responsive mobile navigation
- Reduced-motion support through Framer Motion
- Accessible labels for icon buttons and controls
- Responsive layouts for small and large screens

---

## Browser Support

The website targets modern browsers with support for:

- ES2022 JavaScript
- CSS Grid and Flexbox
- Modern DOM APIs
- Responsive viewport units
- Clipboard API for copy-message functionality

---

## Maintenance Notes

- Keep business-facing data centralized in `src/data/salonData.ts`.
- Replace demo contact details and testimonials before commercial launch.
- Verify service prices and durations with the salon owner.
- Confirm WhatsApp destination number in international format.
- Review external Google Fonts availability if deploying in a restricted network.
- The booking flow currently prepares and sends WhatsApp requests; it does not store submissions in a database or send them through a server API.

---

## License

No license file is currently included. Add an appropriate license before distributing or reusing the project commercially.

---

## Credits

- UI and application code: Maison Belle Studio project
- Images: Local project assets
- Icons: Lucide React
- Motion: Framer Motion
- Fonts: Cormorant Garamond and DM Sans via Google Fonts

---

**Live Website:** [https://maison-belle-studio.vercel.app/](https://maison-belle-studio.vercel.app/)
