import React, { useState } from 'react';

function Signup({ onSignup, setShowSignup }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [address, setAddress] = useState('');
    const [dob, setDob] = useState('');

    const handleSignup = (e) => {
        e.preventDefault();
        const details = { name, address, dob };
        onSignup(username, password, details); // Send new user data to App component
    };

    return (
        <div>
            <h2>Signup</h2>
            <form onSubmit={handleSignup}>
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <input
                    type="text"
                    placeholder="Address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                />
                <input
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    required
                />
                <button type="submit">Signup</button>
                <button type="button" onClick={() => setShowSignup(false)}>Back to Login</button>
            </form>
        </div>
    );
}

export default Signup;
