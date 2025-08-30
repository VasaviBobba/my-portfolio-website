// App.js
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';
import Login from './components/Login';
import './App.css';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userDetails, setUserDetails] = useState({
        name: '',
        dob: '',
        address: '',
    });
    const [isCheckingLogin, setIsCheckingLogin] = useState(true);  // Track if we are checking login state

    useEffect(() => {
        // Simulate checking localStorage for user details
        const savedUserDetails = JSON.parse(localStorage.getItem('currentUserDetails'));
        
        // If user details exist in localStorage, set user as logged in
        if (savedUserDetails) {
            setUserDetails(savedUserDetails);
            setIsLoggedIn(true);
        }

        // After checking localStorage, set isCheckingLogin to false to render the appropriate page
        setIsCheckingLogin(false);
    }, []);

    const handleLogin = (username, password) => {
        const savedUser = JSON.parse(localStorage.getItem(username));
        if (savedUser && savedUser.password === password) {
            setUserDetails(savedUser.details);
            setIsLoggedIn(true);
            localStorage.setItem('currentUserDetails', JSON.stringify(savedUser.details));
        } else {
            alert('Invalid username or password');
        }
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        localStorage.removeItem('currentUserDetails');
    };

    // Render the loading state while we're checking the login state
    if (isCheckingLogin) {
        return <div>Loading...</div>;  // Optionally display a loading spinner or message
    }

    return (
        <Router>
            <div className="App">
                {/* Show Login page if not logged in */}
                {isLoggedIn ? (
                    <>
                        <header>
                            <h1>{userDetails.name ? `${userDetails.name}'s Portfolio` : "User's Portfolio"}</h1>
                            <nav>
                                <ul>
                                    <li><Link to="/">Home</Link></li>
                                    <li><Link to="/about">About</Link></li>
                                    <li><Link to="/projects">Projects</Link></li>
                                    <li><button onClick={handleLogout}>Logout</button></li>
                                </ul>
                            </nav>
                        </header>
                        <main>
                            <Routes>
                                <Route 
                                    path="/" 
                                    element={
                                        <Home 
                                            userDetails={userDetails} 
                                            setUserDetails={setUserDetails} 
                                        />
                                    } 
                                />
                                <Route 
                                    path="/about" 
                                    element={
                                        <About 
                                            userDetails={userDetails} 
                                            setUserDetails={setUserDetails} 
                                        />
                                    } 
                                />
                                <Route path="/projects" element={<Projects />} />
                            </Routes>
                        </main>
                    </>
                ) : (
                    // Show Login page first if not logged in
                    <Routes>
                        <Route path="/" element={<Login onLogin={handleLogin} />} />
                    </Routes>
                )}
            </div>
        </Router>
    );
}

export default App;
