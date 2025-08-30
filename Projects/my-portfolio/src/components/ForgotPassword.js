import React, { useState } from 'react';
import './ForgotPassword.css';

function ForgotPassword({ setShowForgotPassword }) {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handlePasswordReset = (e) => {
        e.preventDefault();
        // Mock password reset process
        setMessage("If an account with that email exists, a password reset link has been sent.");
        setEmail('');
        setTimeout(() => setShowForgotPassword(false), 4000);  // Redirect back to login after 4 seconds
    };

    return (
        <div className="forgot-password-container">
            <div className="forgot-password-card">
                <h1>Password Reset</h1>
                <p className="instruction">
                    Enter your email address and we’ll send you instructions to reset your password.
                </p>
                <form onSubmit={handlePasswordReset} className="forgot-password-form">
                    {message && <p className="success-message">{message}</p>}
                    <label>Email:</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        required
                    />
                    <button type="submit" className="btn-reset">Send Reset Link</button>
                </form>
                <button onClick={() => setShowForgotPassword(false)} className="back-to-login">
                    Back to Login
                </button>
            </div>
        </div>
    );
}

export default ForgotPassword;
