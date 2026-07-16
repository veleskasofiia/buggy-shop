"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!form.email.trim() || !form.password.trim()) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password,
    });

    if (authError || !data.user) {
      setError("Invalid email or password. Please try again.");
      setLoading(false);
      return;
    }

    const name = data.user.user_metadata?.full_name || data.user.email || "User";
    localStorage.setItem("craftly_session", JSON.stringify({ name, email: data.user.email }));
    window.dispatchEvent(new Event("auth-updated"));
    router.push("/");
  }

  function set(field: string, value: string) {
    setForm(f => ({ ...f, [field]: value }));
    // BUG #12: error message does not clear when user starts typing after a failed login
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">🛍️ Craftly</div>
        <h1 className="auth-title">Welcome back</h1>
        <p className="auth-sub">Sign in to your Craftly account.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" value={form.email} onChange={e => set("email", e.target.value)} placeholder="jane@example.com" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={form.password} onChange={e => set("password", e.target.value)} placeholder="Your password" />
          </div>

          {error && <div className="auth-error">{error}</div>}

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="auth-switch">Don&apos;t have an account? <Link href="/auth/signup">Sign up</Link></p>
      </div>
    </div>
  );
}
