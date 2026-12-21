
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import "../styles/AdminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [resetMessage, setResetMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    if (loading) return;

    setError("");
    setLoading(true);

    try {
      // Step 1: Authenticate with Supabase
      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim().toLowerCase(),
          password,
        });

      if (loginError || !data?.user) {
        setError("Invalid email or password. Please try again.");
        return;
      }

      // Step 2: Verify administrator role
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", data.user.id)
        .single();

      if (profileError || profile?.role !== "admin") {
        // Remove the session if the user is not an administrator
        const { error: signOutError } = await supabase.auth.signOut();

        if (signOutError) {
          console.error("Sign-out error:", signOutError);
        }

        setError("You do not have administrator access.");
        return;
      }

      // Step 3: Navigate to admin dashboard
      navigate("/admin", { replace: true });

    } catch (err) {
      console.error("Admin login error:", err);

      setError(
        "Unable to sign in. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };
   const handleForgotPassword = async () => {
  setError("");
  setResetMessage("");

  const adminEmail = email.trim().toLowerCase();

  if (!adminEmail) {
    setError("Please enter your admin email address first.");
    return;
  }

  setResetLoading(true);

  try {
    const { error } = await supabase.auth.resetPasswordForEmail(
      adminEmail,
      {
        redirectTo: `${window.location.origin}/reset-password`,
      }
    );

    if (error) {
      throw error;
    }

    setResetMessage(
      "If an account exists for this email, a password recovery link will be sent."
    );
  } catch (err) {
    console.error("Password reset error:", err);
    setError("Unable to send the recovery email. Please try again.");
  } finally {
    setResetLoading(false);
  }
};
  return (
    <main className="admin-login-page">
      <div className="admin-login-card">

        <div className="login-brand">
          <h1>LUMIÈRE</h1>
          <span>BEAUTY & SPA</span>
        </div>

        <div className="login-heading">
          <span className="login-label">ADMINISTRATION</span>
          <h2>Welcome Back</h2>
          <p>Sign in to manage your salon.</p>
        </div>

        <form onSubmit={handleLogin} className="admin-login-form">

          <div className="login-field">
            <label htmlFor="admin-email">Email Address</label>
            <input
              id="admin-email"
              type="email"
              placeholder="Enter your admin email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              autoComplete="username"
              required
              disabled={loading}
            />
          </div>

          <div className="login-field">
            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              autoComplete="current-password"
              required
              disabled={loading}
            />
          </div>
          <div className="forgot-password-wrapper">
              <button
                type="button"
                className="forgot-password-link"
                onClick={handleForgotPassword}
                disabled={resetLoading || loading}
              >
                {resetLoading ? "SENDING..." : "Forgot Password?"}
              </button>
            </div>

            {resetMessage && (
              <p className="login-success" role="status">
                {resetMessage}
              </p>
            )}
          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="admin-login-button"
            disabled={loading}
          >
            {loading ? "SIGNING IN..." : "SIGN IN"}
          </button>

        </form>

        <p className="login-footer">
          LUMIÈRE BEAUTY & SPA
        </p>

      </div>
    </main>
  );
}

export default AdminLogin;
