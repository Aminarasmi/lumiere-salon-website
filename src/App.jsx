
import { useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import { supabase } from "./lib/supabase";
import ResetPassword from "./pages/ResetPassword";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BeautyAssistant from "./components/BeautyAssistant";
import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Booking from "./pages/Booking";
import Payment from "./pages/Payment";
import PaymentSuccess from "./pages/PaymentSuccess";

function Placeholder({ title }) {
  return (
    <section className="placeholder-page">
      <span className="eyebrow">LUMIÈRE BEAUTY & SPA</span>
      <h1>{title}</h1>
      <p>Something beautiful is being created here.</p>
    </section>
  );
}

function App() {
  const location = useLocation();

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  const isAdminPage = location.pathname.startsWith("/admin");

  useEffect(() => {
    let mounted = true;

    const verifyAdmin = async (session) => {
      if (!session?.user) {
        if (mounted) {
          setIsAdminLoggedIn(false);
          setAuthLoading(false);
        }
        return;
      }

      const { data: profile, error } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", session.user.id)
        .single();

      if (mounted) {
        setIsAdminLoggedIn(!error && profile?.role === "admin");
        setAuthLoading(false);
      }
    };

    // Check the existing Supabase session
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        console.error("Session error:", error.message);
        if (mounted) {
          setIsAdminLoggedIn(false);
          setAuthLoading(false);
        }
        return;
      }

      verifyAdmin(data.session);
    });

    // Listen for login and logout changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      Promise.resolve().then(() => verifyAdmin(session));
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  return (
    <>
      {!isAdminPage && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/admin-login"
          element={<AdminLogin />}
        />

        <Route
          path="/admin"
          element={
            authLoading ? (
              <p>Checking administrator access...</p>
            ) : isAdminLoggedIn ? (
              <Admin />
            ) : (
              <Navigate to="/admin-login" replace />
            )
          }
        />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />

        <Route path="/contact" element={<Contact />} />
        
        <Route
          path="*"
          element={<Placeholder title="Page Not Found" />}
        />
      </Routes>

            {!isAdminPage && (
        <>
          <Footer />
          <BeautyAssistant />
        </>
      )}
    </>
  );
}

export default App;
