function Experience() {
    const experiences = [
        {
            year: '2024 - Present',
            title: 'Freelance Full Stack Developer',
            description: 'Building custom applications for global clients. Specializing in MERN stack, AI/ML integration, delivering exceptional user experiences and scalable solutions.',
            technologies: ['React', 'Node.js', 'MongoDB', 'Python', 'AI/ML']
        },
        {
            year: 'May 2024 – July 2024',
            title: 'Community Tech & Sustainability Intern – Chapalgaon Gram Panchayat',
            description: 'Led digital literacy workshops for rural students, promoted sustainability through tree plantation and rain-pipe irrigation, and enhanced community engagement and leadership skills.',
            technologies: ['Community Development', 'Leadership', 'Sustainability', 'Education']
        },
        {
            year: 'May 2024 – July 2024',
            title: 'Community Tech & Sustainability Intern – Chapalgaon Gram Panchayat',
            description: 'Led digital literacy workshops for rural students, promoted sustainability through tree plantation and rain-pipe irrigation, and enhanced community engagement and leadership skills.',
            technologies: ['Community Development', 'Leadership', 'Sustainability', 'Education']
        }
    ];

    return (
        <section id="experience" className="experience">
            <div className="content-wrapper">
                <div className="section-head">
                    <h2>Experience</h2>
                </div>
                <div className="timeline">
                    <div className="line"></div>
                    {experiences.map((exp, index) => (
                        <div key={index} className="timeline-block">
                            <div className="dot"></div>
                            <div className="card">
                                <span className="year">{exp.year}</span>
                                <h3>{exp.title}</h3>
                                <p>{exp.description}</p>
                                <div className="tech-tags">
                                    {exp.technologies.map((tech, i) => (
                                        <span key={i}>{tech}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Experience;
