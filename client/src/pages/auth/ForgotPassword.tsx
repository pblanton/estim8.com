import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { authApi } from '../../api/auth';
import logo from '../../assets/estim8-header-logo.png';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await authApi.forgotPassword(email.trim());
    } finally {
      // Always show the same confirmation, whether or not the email is registered, so this
      // form can't be used to discover who has an account.
      setBusy(false);
      setSent(true);
    }
  }

  if (sent) {
    return (
      <div className="centered-page">
        <div className="auth-card">
          <img src={logo} alt="estim8.com" className="brand-logo" />
          <h1>Check your email</h1>
          <p>
            If an account exists for <strong>{email.trim()}</strong>, we've sent a link to reset your password. It
            expires in 1 hour.
          </p>
          <div className="auth-links">
            <Link to="/login">Back to log in</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="centered-page">
      <div className="auth-card">
        <img src={logo} alt="estim8.com" className="brand-logo" />
        <h1>Reset your password</h1>
        <p>Enter the email on your account and we'll send you a link to reset your password.</p>
        <form className="form-stack" onSubmit={onSubmit}>
          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <button className="btn btn-primary" type="submit" disabled={busy}>
            {busy ? 'Sending…' : 'Send reset link'}
          </button>
        </form>
        <div className="auth-links">
          <Link to="/login">Back to log in</Link>
        </div>
      </div>
    </div>
  );
}
