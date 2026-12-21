# LUMIÈRE – Beauty Salon & Spa Website

A modern, responsive beauty salon and spa website built with React and Vite. LUMIÈRE provides customers with an elegant online experience for exploring beauty services, booking appointments, making demo payment selections, and receiving AI-powered beauty assistance.

**Live Website:** https://lumiere-salon-website-black.vercel.app/

**GitHub Repository:** https://github.com/Aminarasmi/lumiere-salon-website

---

## Project Overview

LUMIÈRE is a web-based salon and spa management platform designed to improve the interaction between customers and salon administrators.

The website combines a premium customer-facing interface with practical booking functionality, database integration, an AI Beauty Assistant, and an administrative dashboard.

It is developed using React, JavaScript, CSS, Supabase, and Google's Gemini API.

## Features

### Customer Features
- Responsive and elegant website design.
- Home, About, Services, Gallery and Contact pages.
- Browse salon and spa services.
- Appointment booking with date and time selection.
- Booking availability checking.
- Prevention of duplicate and overlapping appointments.
- Booking confirmation and payment demonstration flow.
- Contact form for customer enquiries.
- AI-powered Beauty Assistant for beauty and salon-related questions.

### Payment Features
- UPI payment demonstration.
- Card payment demonstration.
- Pay at Salon option.
- Payment status tracking.
- Payment success confirmation.

**Note:** Online payment options are simulated for demonstration purposes. No actual financial transactions are processed.

### Admin Features
- Admin authentication.
- Protected administrative dashboard.
- Appointment management.
- Customer information management.
- Enquiry management.
- Service management.
- Profile section.

### AI Integration
The website includes a Gemini-powered AI Beauty Assistant that helps users with beauty and salon-related questions.

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application logic and interactivity |
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| Supabase | Database and backend services |
| PostgreSQL | Relational database |
| Supabase Edge Functions | Server-side functionality |
| Google Gemini API | AI Beauty Assistant |
| React Router | Client-side navigation |
| Vercel | Website deployment |
| Git & GitHub | Version control and source code hosting |

## Application Architecture

The application uses React for the frontend, Supabase for database and backend functionality, and a Supabase Edge Function to communicate securely with the Gemini API.

The application is deployed using Vercel.

## Database

Supabase PostgreSQL is used to store and manage application data, including:

- Appointments
- Services
- Customer-related information
- Contact enquiries
- Admin profiles
- AI assistant rate-limit records

Row Level Security (RLS) policies are used to control database access.

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Aminarasmi/lumiere-salon-website.git
   ```

2. Navigate to the project directory:

   ```bash
   cd lumiere-salon-website
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the project root:

   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL displayed in your terminal.

### Environment Configuration

Configure the Supabase project and required database schema, tables, policies, and Edge Functions before running the complete application.

The Gemini API key must be configured as a server-side Supabase Edge Function secret. Do not place private API keys or service-role credentials in frontend environment variables or commit them to GitHub.

## Screenshots

### Desktop View

| Homepage | Services |
|---|---|
| ![Homepage](docs/screenshots/desktop/homepage.png) | ![Services](docs/screenshots/desktop/services.png) |

### Booking and AI Assistant

| Booking | AI Beauty Assistant |
|---|---|
| ![Booking](docs/screenshots/desktop/booking.png) | ![AI Assistant](docs/screenshots/desktop/beauty-assistant.png) |

### Payment and Admin Dashboard

| Payment | Admin Dashboard |
|---|---|
| ![Payment](docs/screenshots/desktop/booking-form.png) | ![Admin Dashboard](docs/screenshots/desktop/admin-dashboard.png) |

### Mobile View

| Homepage | Services |
|---|---|
| ![Mobile Homepage](docs/screenshots/mobile/homepage.jpeg) | ![Mobile Services](docs/screenshots/mobile/services.jpeg) |

| Booking | AI Beauty Assistant |
|---|---|
| ![Mobile Booking](docs/screenshots/mobile/booking.jpeg) | ![Mobile AI Assistant](docs/screenshots/mobile/beauty-assistant.jpeg) |

## Project Documentation

For detailed information about the project, technologies, architecture, features and AI integration, see [Project Documentation](project_documentation.md).

## Deployment

The frontend is deployed on Vercel and connected to the GitHub repository.

**Live Website:** https://lumiere-salon-website-black.vercel.app/

## Security Considerations

- Environment files are excluded from Git using `.gitignore`.
- Database access is controlled using Supabase Row Level Security.
- Sensitive API credentials are kept on the server side.
- Administrative routes require authentication.
- Public appointment availability is provided without exposing customer appointment details.

## Future Enhancements

- Integration with a real payment gateway.
- Email and SMS appointment notifications.
- Customer accounts and booking history.
- More advanced appointment analytics.
- Enhanced AI-based personalised service recommendations.

## Author

**Developed as an internship practical assessment project.**

GitHub: https://github.com/Aminarasmi

---

*LUMIÈRE – Beauty, Care & Serenity.*

## Project Documentation

For detailed information about the project, technologies,
architecture, features and AI integration, see
[Project Documentation](project_documentation.md).