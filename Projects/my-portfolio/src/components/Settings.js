import React, { useState } from 'react';

function Settings({ setIsLoggedIn }) {
    const [newPassword, setNewPassword] = useState('');

    const handleLogout = () => {
        setIsLoggedIn(false);
    };

    const handlePasswordChange = () => {
        const user = JSON.parse(localStorage.getItem('userDetails'));
        if (user) {
            user.password = newPassword;
            localStorage.setItem('userDetails', JSON.stringify(user));
            alert('Password updated successfully');
        }
    };

    return (
        <div className="settings">
            <h2>Settings</h2>
            <div>
                <label>New Password:</label>
                <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                />
                <button onClick={handlePasswordChange}>Change Password</button>
            </div>
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
}

export default Settings;
