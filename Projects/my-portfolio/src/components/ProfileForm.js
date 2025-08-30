// src/components/ProfileForm.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function ProfileForm({ setUserDetails, userDetails }) {
    const [formData, setFormData] = useState(userDetails);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Ensure setUserDetails is called with correct data
        setUserDetails(formData); 
        localStorage.setItem('userDetails', JSON.stringify(formData)); // Save to localStorage
        navigate('/');
    };

    return (
        <div className="profile-form">
            <h2>Complete Your Profile</h2>
            <form onSubmit={handleSubmit}>
                <label>
                    Name:
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </label>
                <label>
                    Date of Birth:
                    <input
                        type="date"
                        name="dob"
                        value={formData.dob}
                        onChange={handleChange}
                        required
                    />
                </label>
                <label>
                    Address:
                    <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                    />
                </label>
                <label>
                    About Me:
                    <textarea
                        name="aboutMe"
                        value={formData.aboutMe}
                        onChange={handleChange}
                    />
                </label>
                <button type="submit">Save and Continue</button>
            </form>
        </div>
    );
}

export default ProfileForm;
