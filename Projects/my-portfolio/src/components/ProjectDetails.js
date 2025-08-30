import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

// Mock project data
const projectData = {
    1: { title: "Project 1", description: "Detailed description for Project 1." },
    // Add more projects here if needed
};

function ProjectDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const project = projectData[id];

    if (!project) {
        return (
            <div className="project-details-container">
                <div className="project-card">
                    <h2>Project Not Found</h2>
                    <button className="back-button" onClick={() => navigate('/projects')}>
                        Back to Projects
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="project-details-container">
            <div className="project-card">
                <h1>{project.title}</h1>
                <p>{project.description}</p>
                <button className="back-button" onClick={() => navigate('/projects')}>
                    Back to Projects
                </button>
            </div>
        </div>
    );
}

export default ProjectDetails;
