import React, { useState, useEffect } from 'react';
import './Projects.css';

function Projects() {
    const [projects, setProjects] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Load saved projects from localStorage when the component mounts
    useEffect(() => {
        const savedProjects = JSON.parse(localStorage.getItem('projects')) || [];
        setProjects(savedProjects);
    }, []);

    // Save projects to localStorage whenever projects change
    useEffect(() => {
        localStorage.setItem('projects', JSON.stringify(projects));
    }, [projects]);

    const handleAddProject = () => {
        if (title && description) {
            const newProject = { title, description };
            setProjects([...projects, newProject]);
            setTitle('');
            setDescription('');
            setIsModalOpen(false); // Close modal after saving
        }
    };

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    return (
        <div className="projects-container">
            <h2>My Projects</h2>
            <button className="open-modal-button" onClick={openModal}>Add New Project</button>

            {/* Modal */}
            {isModalOpen && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>Add Project</h3>
                        <label>Project Title:</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="modal-input"
                        />
                        <label>Project Description:</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="modal-textarea"
                        />
                        <div className="modal-buttons">
                            <button onClick={handleAddProject}>Save Project</button>
                            <button onClick={closeModal} className="cancel-button">Cancel</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Project list */}
            <div className="project-list">
                {projects.map((project, index) => (
                    <div key={index} className="project-item">
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Projects;
