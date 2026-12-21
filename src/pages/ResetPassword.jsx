
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import "../styles/AdminLogin.css";

function ResetPassword() {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [validRecovery, setValidRecovery] = useState(false);

  useEffect(() => {
    let mounted = true;

    const checkRecoverySession = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (!mounted) return;

      const session = data?.session;
      const isRecovery =
        session?.user?.recovery_sent_at ||
        session?.user?.app_metadata?.provider === "email";

      if (error || !session || !isRecovery) {
        setError("Your password reset link is invalid or expired. Please request a new one.");
        setValidRecovery(false);
      } else {
        setValidRecovery(true);
      }

      setCheckingSession(false);
    };

    checkRecoverySession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY" && session) {
        setValidRecovery(true);
        setError("");
        setCheckingSession(false);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleUpdatePassword = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const { data: profile, error: profileError } =
        await supabase
          .from("profiles")
          .select("role")
          .eq("id", (await supabase.auth.getUser()).data.user?.id)
          .single();

      if (profileError || profile?.role !== "admin") {
        await supabase.auth.signOut();
        setError("You do not have administrator access.");
        setValidRecovery(false);
        return;
      }

      const { error: updateError } =
        await supabase.auth.updateUser({ password });

      if (updateError) {
        throw updateError;
      }

      setSuccess("Your password has been updated successfully.");

      await supabase.auth.signOut();

      setTimeout(() => {
        navigate("/admin-login", { replace: true });
      }, 2000);
    } catch (err) {
      console.error("Password update error:", err);
      setError("Unable to update your password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (checkingSession) {
    return (
      <main className="admin-login-page">
        <div className="admin-login-card">
          <p>Verifying your password reset link...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="admin-login-page">
      <div className="admin-login-card">

        <div className="login-brand">
          <h1>LUMIÈRE</h1>
          <span>BEAUTY & SPA</span>
        </div>

        <div className="login-heading">
          <span className="login-label">ADMINISTRATION</span>
          <h2>Reset Password</h2>
          <p>Choose a new password for your admin account.</p>
        </div>

        {validRecovery ? (
          <form
            onSubmit={handleUpdatePassword}
            className="admin-login-form"
          >
            <div className="login-field">
              <label htmlFor="new-password">New Password</label>
              <input
                id="new-password"
                type="password"
                placeholder="Enter new password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                minLength={8}
                required
                disabled={loading}
              />
            </div>

            <div className="login-field">
              <label htmlFor="confirm-password">
                Confirm New Password
              </label>
              <input
                id="confirm-password"
                type="password"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                minLength={8}
                required
                disabled={loading}
              />
            </div>

            {error && (
              <p className="login-error" role="alert">
                {error}
              </p>
            )}

            {success && (
              <p className="login-success" role="status">
                {success}
              </p>
            )}

            <button
              type="submit"
              className="admin-login-button"
              disabled={loading || !!success}
            >
              {loading ? "UPDATING..." : "UPDATE PASSWORD"}
            </button>
          </form>
        ) : (
          <>
            {error && (
              <p className="login-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="button"
              className="admin-login-button"
              onClick={() => navigate("/admin-login")}
            >
              BACK TO ADMIN LOGIN
            </button>
          </>
        )}

        <p className="login-footer">
          LUMIÈRE BEAUTY & SPA
        </p>

      </div>
    </main>
  );
}

export default ResetPassword;
