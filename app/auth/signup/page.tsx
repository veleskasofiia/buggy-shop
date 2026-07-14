"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 6) e.password = "Password must be at least 6 characters";
    // BUG #10: confirm password is never checked against password — mismatched passwords accepted
    if (!form.confirm) e.confirm = "Please confirm your password";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    const users = JSON.parse(localStorage.getItem("craftly_users") || "[]");
    const exists = users.find((u: { email: string }) => u.email === form.email);
    if (exists) {
      setErrors({ email: "An account with this email already exists" });
      setLoading(false);
      return;
    }

    users.push({ name: form.name, email: form.email, password: form.password });
    localStorage.setItem("craftly_users", JSON.stringify(users));
    localStorage.setItem("craftly_session", JSON.stringify({ name: form.name, email: form.email }));
    window.dispatchEvent(new Event("auth-updated"));

    setTimeout(() => router.push("/"), 600);
  }

  function set(field: string, value: string) {
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: "" }));
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">🛍️ Craftly</div>
        <h1 className="auth-title">Create your account</h1>
        <p className="auth-sub">Join thousands of shoppers discovering handmade goods.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input value={form.name} onChange={e => set("name", e.target.value)} placeholder="Jane Smith" />
            {errors.name && <div className="form-error">{errors.name}</div>}
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" value={form.email} onChange={e => set("email", e.target.value)} placeholder="jane@example.com" />
            {errors.email && <div className="form-error">{errors.email}</div>}
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" value={form.password} onChange={e => set("password", e.target.value)} placeholder="At least 6 characters" />
            {errors.password && <div className="form-error">{errors.password}</div>}
          </div>
          <div className="form-group">
            <label>Confirm Password</label>
            <input type="password" value={form.confirm} onChange={e => set("confirm", e.target.value)} placeholder="Repeat your password" />
            {errors.confirm && <div className="form-error">{errors.confirm}</div>}
          </div>

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p className="auth-switch">Already have an account? <Link href="/auth/login">Sign in</Link></p>
      </div>
    </div>
  );
}
