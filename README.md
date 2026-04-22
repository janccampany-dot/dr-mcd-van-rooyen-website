# Dr. MCD van Rooyen - Medical Practice Website

A professional, modern dermatology practice website built with React, Vite, Tailwind CSS, and Framer Motion. The site features a responsive design with smooth animations, glassmorphism effects, and an integrated online booking system.

## Features

- **Modern Design**: Clean, professional aesthetic with crisp whites, soft teals, and deep navy blues
- **Smooth Animations**: Framer Motion animations throughout for enhanced user experience
- **Glassmorphism Effects**: Modern glass-like UI components with backdrop blur
- **Responsive Design**: Mobile-first approach ensuring perfect display on all devices
- **Online Booking System**: Integrated appointment booking with database persistence
- **Professional Sections**:
  - Hero section with prominent CTA
  - About section with credentials
  - Services overview (Medical, Cosmetic, Surgical Dermatology)
  - Doctor profile with qualifications
  - Patient testimonials with 5-star rating
  - Contact information and location
  - Comprehensive footer

## Tech Stack

- **Frontend**: React 19, Vite, TypeScript
- **Styling**: Tailwind CSS 4, custom animations
- **Animations**: Framer Motion
- **Backend**: Express, tRPC
- **Database**: MySQL/TiDB with Drizzle ORM
- **UI Components**: shadcn/ui, Radix UI
- **Form Handling**: React Hook Form, Zod validation
- **Notifications**: Sonner toast notifications

## Project Structure

```
client/
  src/
    pages/
      Home.tsx          - Main landing page with all sections
    components/         - Reusable UI components
    lib/
      trpc.ts          - tRPC client configuration
    index.css          - Global styles and theme
    App.tsx            - Main app routing
    main.tsx           - React entry point

server/
  routers.ts           - tRPC procedure definitions
  db.ts                - Database query helpers
  appointments.test.ts - Unit tests for booking system

drizzle/
  schema.ts            - Database schema definitions
  migrations/          - SQL migration files

shared/
  const.ts             - Shared constants
```

## Database Schema

The appointments table stores all booking information:

```sql
CREATE TABLE `appointments` (
  `id` int AUTO_INCREMENT NOT NULL,
  `patient_name` varchar(255) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `email` varchar(320) NOT NULL,
  `reason_for_visit` varchar(255) NOT NULL,
  `preferred_date` varchar(10) NOT NULL,
  `preferred_time` varchar(5) NOT NULL,
  `status` enum('pending','confirmed','cancelled') NOT NULL DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT (now()),
  `updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `appointments_id` PRIMARY KEY(`id`)
);
```

## Environment Configuration

Create a `.env.local` file in the project root with the following variables:

```env
# Database
DATABASE_URL=mysql://user:password@host:port/database

# OAuth (Manus)
VITE_APP_ID=your_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im

# JWT
JWT_SECRET=your_jwt_secret

# Manus APIs
BUILT_IN_FORGE_API_URL=https://api.manus.im
BUILT_IN_FORGE_API_KEY=your_api_key
VITE_FRONTEND_FORGE_API_URL=https://api.manus.im
VITE_FRONTEND_FORGE_API_KEY=your_frontend_key

# Owner Info
OWNER_NAME=Dr. MCD van Rooyen
OWNER_OPEN_ID=your_open_id

# Analytics (Optional)
VITE_ANALYTICS_ENDPOINT=your_analytics_endpoint
VITE_ANALYTICS_WEBSITE_ID=your_website_id

# App Title
VITE_APP_TITLE=Dr. MCD van Rooyen - Dermatologist
```

See `.env.example` for a template.

## Setup Instructions

### Prerequisites

- Node.js 22+
- pnpm 10+
- MySQL/TiDB database

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dr-mcd-van-rooyen-website
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Setup environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Setup database**
   ```bash
   # Generate migrations (if schema changed)
   pnpm drizzle-kit generate

   # Apply migrations
   pnpm drizzle-kit migrate
   ```

5. **Start development server**
   ```bash
   pnpm dev
   ```

   The site will be available at `http://localhost:3000`

## Development

### Running Tests

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch
```

### Building for Production

```bash
# Build the project
pnpm build

# Start production server
pnpm start
```

### Code Quality

```bash
# Format code
pnpm format

# Type check
pnpm check
```

## Booking System

### Creating Appointments

The booking form accepts the following information:

- **Patient Name**: Full name of the patient
- **Phone**: Contact phone number
- **Email**: Valid email address
- **Reason for Visit**: Dropdown selection (Medical, Cosmetic, Surgical, Consultation)
- **Preferred Date**: Date in YYYY-MM-DD format
- **Preferred Time**: Time in HH:MM format

### Form Validation

All fields are required and validated:
- Patient name: Non-empty string
- Phone: Non-empty string
- Email: Valid email format
- Reason for visit: Non-empty selection
- Preferred date: Valid date
- Preferred time: Valid time

### Data Persistence

All appointment submissions are stored in the database with:
- Automatic timestamp (created_at)
- Default status: "pending"
- Automatic update timestamp (updated_at)

## Styling & Customization

### Color Scheme

The site uses OKLCH color format for consistent, perceptually uniform colors:

- **Primary (Navy)**: `oklch(0.15 0.05 260)` - Deep navy blue
- **Accent (Teal)**: `oklch(0.6 0.2 185)` - Soft teal
- **Background**: `oklch(1 0 0)` - Pure white
- **Foreground**: `oklch(0.15 0.05 260)` - Dark navy text

### Custom CSS Classes

- `.glass` - Glassmorphism effect with backdrop blur
- `.btn-primary` - Primary call-to-action button
- `.btn-secondary` - Secondary button style
- `.section-spacing` - Consistent section padding
- `.card-hover` - Hover animation for cards

### Animations

Framer Motion animations include:
- Staggered container animations
- Smooth fade-in and slide-up effects
- Hover scale transformations
- Floating background orbs
- Glow effects on interactive elements

## Deployment

The site is ready for deployment to any Node.js hosting platform:

1. **Build the project**
   ```bash
   pnpm build
   ```

2. **Set environment variables** on your hosting platform

3. **Start the server**
   ```bash
   pnpm start
   ```

The site will be served on the configured port (default: 3000).

## API Endpoints

### tRPC Procedures

#### Appointments

- `appointments.create` - Create a new appointment booking
  - Input: `{ patientName, phone, email, reasonForVisit, preferredDate, preferredTime }`
  - Returns: Appointment record

- `appointments.list` - Get all appointments
  - Returns: Array of appointment records

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized bundle size with code splitting
- Lazy-loaded components
- Optimized images and assets
- CSS-in-JS with Tailwind for minimal overhead
- Server-side rendering ready

## Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast compliance
- Focus indicators on all interactive elements

## Security

- CSRF protection via tRPC
- Input validation on all forms
- Secure database queries with parameterized statements
- Environment variable protection
- No sensitive data in client-side code

## Support & Maintenance

For issues, feature requests, or questions:

1. Check the documentation
2. Review the code comments
3. Run tests to verify functionality
4. Check browser console for errors

## License

All rights reserved. Dr. MCD van Rooyen Medical Practice.

## Contact

**Dr. MCD van Rooyen**
- Location: Witbank, Mpumalanga, South Africa
- Phone: 013 690 xxxx
- Specialty: Dermatology

---

Built with ❤️ for professional medical practice excellence.
