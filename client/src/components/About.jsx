function About() {
    return (
        <section id="about" className="about">
            <div className="content-wrapper">
                <div className="section-head">
                    <h2>About Me</h2>
                </div>
                <div className="about-layout">
                    <div className="profile-side">
                        <div className="avatar-card">
                            <div className="profile-photo">
                                <img src="/your-photo.jpg" alt="Samarth" onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.nextElementSibling.style.display = 'flex';
                                }} />
                                <div className="photo-placeholder">
                                    <i className="fas fa-user"></i>
                                </div>
                            </div>
                        </div>
                        <h3>Samarth Shide </h3>
                        <p className="role">Full Stack Developer & AI/ML Engineer</p>
                        <div className="tags">
                            <span>🇮🇳 India</span>
                            <span>Student</span>
                            <span> AI/ML</span>
                        </div>
                    </div>
                    <div className="content-side">
                        <p className="lead">
                            I’m a passionate developer who transforms complex challenges into elegant, user-focused digital solutions. With expertise in the MERN stack, AI/ML, and Data Structures & Algorithms (DSA), I build scalable and intelligent applications that merge creativity with performance. I believe in writing clean, efficient, and meaningful code.
                        </p>
                        <p>
                           Driven by innovation and precision, I strive to craft digital experiences that leave a lasting impact and reflect true technical excellence.
                        </p>
                        <div className="expertise-cards">
                            <div className="exp-card">
                                <i className="fas fa-code"></i>
                                <div>
                                    <h4>Web Development</h4>
                                    <p>MERN Stack apps</p>
                                </div>
                            </div>
                            <div className="exp-card">
                                <i className="fas fa-brain"></i>
                                <div>
                                    <h4>AI/ML & GenAI</h4>
                                    <p>Intelligent solutions</p>
                                </div>
                            </div>
                            <div className="exp-card">
                                <i className="fas fa-database"></i>
                                <div>
                                    <h4>DSA & Algorithms</h4>
                                    <p>Problem solving</p>
                                </div>
                            </div>
                            <div className="exp-card">
                                <i className="fas fa-eye"></i>
                                <div>
                                    <h4>Computer Vision</h4>
                                    <p>Image processing</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
