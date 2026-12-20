# LUMIÈRE – Beauty Salon & Spa Website

A modern, responsive website for a luxury beauty salon and spa, built using React and Supabase. LUMIÈRE provides customers with an elegant online experience to explore beauty services, book appointments, and access a simple payment demonstration.

## ✨ Features

### Customer Website
- Luxury-inspired, responsive user interface.
- Home, About, Services, and Gallery pages.
- Browse salon services and pricing.
- Appointment booking with form validation.
- Service selection and appointment scheduling.
- Payment demonstration page.
- Booking success page.

### Admin Dashboard
- Secure admin login using Supabase Authentication.
- Dashboard with appointment statistics and business insights.
- View, search, filter, and sort appointments.
- Confirm or cancel appointments.
- Export appointment records to CSV.
- Customer management and booking history.
- Add, edit, and deactivate salon services.
- Admin profile and password management.
- Monthly appointment activity insights.

## 🛠️ Technologies Used

- **Frontend:** React.js, JavaScript, HTML5, CSS3
- **Build Tool:** Vite
- **Backend & Database:** Supabase
- **Authentication:** Supabase Authentication
- **Version Control:** Git and GitHub

## 📁 Project Structure

```text
lumiere-salon-website/
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── styles/
│   ├── lib/
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── package.json
├── index.html
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Aminarasmi/lumiere-salon-website.git
```

### 2. Navigate to the project folder

```bash
cd lumiere-salon-website
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure Supabase

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Replace the placeholder values with your own Supabase project credentials.

**Important:** Never upload your `.env` file or Supabase secret/service-role keys to GitHub.

### 5. Run the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the website.

## 🗄️ Database

The project uses Supabase with the following main tables:

- `services` – Stores salon services, categories, descriptions, and prices.
- `appointments` – Stores customer appointment bookings and their status.
- `profiles` – Stores administrator profile and role information.

Row Level Security (RLS) policies are used to control database access.

The database schema and policies must be configured in your own Supabase project before running the application.

## 🔮 Future Improvements

- Integration with a real payment gateway.
- Enhanced service analytics and reporting.
- Online appointment availability management.
- Improved gallery with additional salon images.

## 👩‍💻 Developer

**Aminarasmi**

GitHub: [Aminarasmi](https://github.com/Aminarasmi)

---

*LUMIÈRE – Beauty, Elegance, and Care.*
