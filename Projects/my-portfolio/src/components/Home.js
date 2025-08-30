// Home.js
import React, { useState, useEffect } from 'react';

function Home({ userDetails, setUserDetails }) {
    const [formData, setFormData] = useState(userDetails);

    useEffect(() => {
        setFormData(userDetails); // Sync formData with userDetails prop
    }, [userDetails]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setUserDetails(formData); // Update userDetails in parent component (App.js)
        localStorage.setItem('currentUserDetails', JSON.stringify(formData)); // Persist in localStorage
    };

    return (
        <div>
            <h2>Welcome to My Portfolio</h2>
            {!userDetails.name ? (
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="date"
                        name="dob"
                        placeholder="Date of Birth"
                        value={formData.dob}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="text"
                        name="address"
                        placeholder="Enter your address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                    />
                    <button type="submit">Save Details</button>
                </form>
            ) : (
                <div>
                    <h3>Hello, {formData.name}!</h3>
                    <p>Date of Birth: {formData.dob}</p>
                    <p>Address: {formData.address}</p>
                </div>
            )}
        </div>
    );
}

export default Home;
