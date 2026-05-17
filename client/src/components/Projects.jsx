import { useState, useEffect } from 'react';
import { getProjects } from '../api';

function Projects() {
    const [projects, setProjects] = useState([]);

    const defaultProjects = [
        {
            title: 'AI-Powered ATS Resume Scorer',
            description: 'An intelligent resume screening system using BERT and Neural Networks to score resumes against job descriptions and provide AI-driven optimization suggestions.',
            category: 'AI/ML',
            technologies: ['Python', 'BERT', 'Neural Networks', 'Flask', 'React'],
            liveLink: '#',
            githubLink: '#',
            gradient: 'gradient-1'
        },
        {
            title: 'Automatic Energy Meter',
            description: 'Designed a smart meter to display real-time voltage and current readings using Arduino Uno with sensors for accurate power consumption measurement.',
            category: 'IoT',
            technologies: ['Arduino', 'C++', 'IoT', 'Wokwi'],
            liveLink: '#',
            githubLink: '#',
            gradient: 'gradient-2'
        }
    ];

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const { data } = await getProjects();
            if (data.data && data.data.length > 0) {
                setProjects(data.data);
            } else {
                setProjects(defaultProjects);
            }
        } catch (error) {
            console.log('Using default projects');
            setProjects(defaultProjects);
        }
    };

    return (
        <section id="projects" className="projects">
            <div className="content-wrapper">
                <div className="section-head">
                    <h2>Featured Work</h2>
                </div>
                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <div className="project" key={index}>
                            <div className={`project-img ${project.gradient}`}></div>
                            <div className="project-info">
                                <span className="tag">{project.category}</span>
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="stack">
                                    {project.technologies.map((tech, i) => (
                                        <span key={i}>{tech}</span>
                                    ))}
                                </div>
                                <div className="links">
                                    <a href={project.liveLink}>
                                        <i className="fas fa-external-link-alt"></i> Live
                                    </a>
                                    <a href={project.githubLink}>
                                        <i className="fab fa-github"></i> Code
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;
