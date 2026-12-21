# LUMIÈRE – Beauty Salon & Spa Website

## 1. Project Overview

LUMIÈRE is a responsive beauty salon and spa website developed to provide customers with information about salon services, appointment booking facilities and beauty-related assistance.

The website combines a customer-facing interface with an administrative dashboard, database integration and an AI-powered Beauty Assistant.

## 2. Technologies Used

- **Frontend:** React.js, Vite
- **Languages:** HTML, CSS, JavaScript
- **Routing:** React Router
- **Backend and Database:** Supabase
- **AI Integration:** Google Gemini API
- **Server-side Functions:** Supabase Edge Functions
- **Version Control:** Git and GitHub
- **Deployment:** Vercel

## 3. Features Implemented

### Customer Features
- Responsive homepage and navigation.
- About page describing the salon.
- Services page displaying available treatments.
- Gallery showcasing salon-related images.
- Appointment booking with service, date and time selection.
- Booking availability and overlapping appointment checks.
- Contact form with database integration.
- Payment demonstration page and booking confirmation.

### Administrative Features
- Admin login and protected dashboard.
- Appointment management.
- Customer information management.
- Enquiry management.
- Service management.
- Profile section.

### AI-Powered Feature
The website includes a Gemini-powered AI Beauty Assistant that responds to beauty and salon-related questions.

The assistant communicates with the Gemini API through a Supabase Edge Function. API credentials are maintained on the server side.

## 4. Database Integration

Supabase is used to manage:
- Appointments
- Services
- Customer enquiries
- User profiles and administrative roles

Row Level Security (RLS) policies help control database access.

## 5. Project Structure

The main project folders include:

- `public/` – Public images and assets.
- `src/components/` – Reusable React components.
- `src/pages/` – Website pages.
- `src/styles/` – CSS and responsive styles.
- `src/lib/` – Supabase client configuration.
- `supabase/functions/` – Server-side Edge Functions.
- `docs/screenshots/` – Project screenshots.

## 6. AI Tools Used

- **Google Gemini API:** Powers the website's AI Beauty Assistant.
- **ChatGPT:** Used as a development assistant for coding guidance, debugging, explanations and documentation.

## 7. Testing

The following functionality was tested during development:

- Website navigation.
- Appointment submission.
- Booking availability checks.
- Payment demonstration workflow.
- Admin login and dashboard access.
- AI Beauty Assistant responses.
- Desktop and mobile responsiveness.

## 8. Deployment

**Live Website:**  
https://lumiere-salon-website-black.vercel.app/

**GitHub Repository:**  
https://github.com/Aminarasmi/lumiere-salon-website

The website is deployed using Vercel, with source code maintained in GitHub.

## 9. Limitations and Future Enhancements

- Integration of a real payment gateway.
- Enhanced appointment analytics.
- Additional customer account functionality.
- Improved automated testing.
- Further improvements to the AI assistant.

**Note:** The current UPI and card payment workflow is simulated for demonstration purposes. No actual payment is processed.

## 10. Conclusion

LUMIÈRE demonstrates the development of a responsive salon website with database-backed appointment booking, administrative management and AI-powered customer assistance. The project combines modern frontend technologies, backend integration and cloud deployment to provide a complete web application.