// components/About.js
import React, { useState, useEffect } from 'react';

function About({ userDetails, setUserDetails }) {
    const [name, setName] = useState(userDetails.name || '');
    const [dob, setDob] = useState(userDetails.dob || '');
    const [address, setAddress] = useState(userDetails.address || '');
    const [email, setEmail] = useState(userDetails.email || '');
    const [phone, setPhone] = useState(userDetails.phone || '');
    const [bio, setBio] = useState(userDetails.bio || '');
    const [profileImage, setProfileImage] = useState(userDetails.profileImage || '');

    useEffect(() => {
        const savedDetails = JSON.parse(localStorage.getItem('currentUserDetails'));
        if (savedDetails) {
            setUserDetails(savedDetails);
            setName(savedDetails.name);
            setDob(savedDetails.dob);
            setAddress(savedDetails.address);
            setEmail(savedDetails.email);
            setPhone(savedDetails.phone);
            setBio(savedDetails.bio);
            setProfileImage(savedDetails.profileImage);
        }
    }, [setUserDetails]);

    const handleSaveDetails = () => {
        const updatedDetails = {
            name,
            dob,
            address,
            email,
            phone,
            bio,
            profileImage,
        };
        setUserDetails(updatedDetails);
        localStorage.setItem('currentUserDetails', JSON.stringify(updatedDetails));
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.onloadend = () => {
            setProfileImage(reader.result);
        };
        if (file) {
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="about">
            <h2>About Me</h2>
            <input type="file" accept="image/*" onChange={handleImageUpload} />
            {profileImage && (
                <img src={profileImage} alt="Profile" className="profile-image" />
            )}
            <div>
                <label>Name:</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
                <label>Date of Birth:</label>
                <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} />
            </div>
            <div>
                <label>Address:</label>
                <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} />
            </div>
            <div>
                <label>Email:</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div>
                <label>Phone:</label>
                <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div>
                <label>Bio:</label>
                <textarea value={bio} onChange={(e) => setBio(e.target.value)} />
            </div>
            <button onClick={handleSaveDetails}>Save Details</button>
        </div>
    );
}

export default About;
