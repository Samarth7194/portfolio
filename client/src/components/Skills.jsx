import { useState, useEffect } from 'react';
import { getSkills } from '../api';
import { FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaNode, FaDatabase, FaGit } from 'react-icons/fa';
import { SiPython, SiTensorflow, SiPytorch, SiJava } from 'react-icons/si';

function Skills() {
    const [skills, setSkills] = useState([]);

    // Top 10 skills - using logos & grouping Python libs
    const defaultSkills = [
        { name: 'HTML', icon: <FaHtml5 color="#e34c26" size={30} /> },
        { name: 'CSS', icon: <FaCss3Alt color="#1572B6" size={30} /> },
        { name: 'JavaScript', icon: <FaJsSquare color="#f7df1e" size={30} /> },
        { name: 'React', icon: <FaReact color="#61dafb" size={30} /> },
        { name: 'Node.js', icon: <FaNode color="#339933" size={30} /> },
        { name: 'MongoDB', icon: <FaDatabase color="#47a248" size={30} /> },
        { name: 'Git', icon: <FaGit color="#f05032" size={30} /> },
        { name: 'Python Libraries', icon: <SiPython color="#3776AB" size={30} />, details: ['TensorFlow', 'PyTorch', 'Pandas', 'NumPy', 'Scikit-learn', 'OpenCV']},
        { name: 'REST API', icon: <FaDatabase color="#4db8ff" size={30} /> },
        { name: 'DSA in Java', icon: <SiJava color="#007396" size={30} /> }
    ];

    useEffect(() => {
        fetchSkills();
    }, []);

    const fetchSkills = async () => {
        try {
            const { data } = await getSkills();
            if (data.data && data.data.length > 0) {
                setSkills(data.data);
            } else {
                setSkills(defaultSkills);
            }
        } catch (error) {
            setSkills(defaultSkills);
        }
    };

    return (
        <section id="skills" className="skills">
            <div className="content-wrapper">
                <div className="section-head">
                    <h2>Skills & Technologies</h2>
                </div>
                <div className="skills-circular">
                    {skills.map((skill, index) => (
                        <div key={index} className="skill-bubble">
                            <div className="bubble-icon">{skill.icon}</div>
                            <span>{skill.name}</span>
                            {skill.details && (
                                <small style={{fontSize: '0.8rem', color: '#888'}}>
                                    {skill.details.join(', ')}
                                </small>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills;
