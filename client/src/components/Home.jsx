import { useState, useEffect } from 'react';

function Home() {
    const [stats, setStats] = useState({ projects: 0, years: 0 });

    useEffect(() => {
        const animateCounter = (target, setter, key) => {
            let current = 0;
            const increment = target / 40;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    setter(prev => ({ ...prev, [key]: target }));
                    clearInterval(timer);
                } else {
                    setter(prev => ({ ...prev, [key]: Math.floor(current) }));
                }
            }, 40);
        };

        animateCounter(5, setStats, 'projects');
        animateCounter(3, setStats, 'years');
    }, []);

    return (
        <section id="home" className="hero">
            <div className="hero-wrapper">
                <div className="hero-text">
                    <div className="badge">
                        <span className="dot"></span>
                        Available for internships & opportunities
                    </div>
                    <h1 className="title">
                        Full Stack<br />
                        <span className="gradient-text">Developer</span>
                    </h1>
                    <p className="subtitle">
                        Passionate about AI/ML and building impactful solutions with MERN stack and modern technologies
                    </p>
                    <div className="buttons">
                        <a href="#projects" className="btn-primary">
                            <span>View Work</span>
                            <i className="fas fa-arrow-right"></i>
                        </a>
                        <a href="#about" className="btn-outline">Learn More</a>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="code-window">
                        <div className="window-header">
                            <div className="dots">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                            <span className="file-name">portfolio.js</span>
                        </div>
                        <div className="code-content">
                            <code>
                                <span className="keyword">const</span> <span className="var">developer</span> = {'{'}
                                <br />
                                <span className="prop">name</span>: <span className="string">"Samarth Vilas Shinde"</span>,
                                <br />
                                <span className="prop">role</span>: <span className="string">"Full Stack Dev"</span>,
                                <br />
                                <span className="prop">year</span>: <span className="string">"3rd Year CSE"</span>,
                                <br />
                                <span className="prop">skills</span>: [<span className="string">"MERN"</span>, <span className="string">"AI/ML"</span>, <span className="string">"Java"</span>],
                                <br />
                                <span className="prop">passion</span>: <span className="string">"Building ✨"</span>
                                <br />
                                {'};'}
                            </code>
                        </div>
                    </div>

                    <div className="stats-mini">
                        <div className="stat">
                            <span className="num">{stats.projects}+</span>
                            <span className="label">Projects</span>
                        </div>
                        <div className="stat">
                            <span className="num">{stats.years}</span>
                            <span className="label">Year CSE</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="scroll-down">
                <div className="mouse-icon"></div>
            </div>
        </section>
    );
}

export default Home;
