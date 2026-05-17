import { useState } from 'react';
import { sendMessage } from '../api';

function Connect() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await sendMessage(formData);
            setStatus('Message sent successfully! 🎉');
            setFormData({ name: '', email: '', message: '' });
            setTimeout(() => setStatus(''), 3000);
        } catch (error) {
            setStatus('Failed to send message. Please try again.');
        }
    };

    return (
        <section className="connect" id="connect">
            <div className="content-wrapper">
                <h2>Let's Build Something Amazing</h2>
                <p>Open to opportunities and collaborations</p>
                
                <div className="social-grid">
                    <a 
                        href="https://github.com/Samarth7194" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="social-card"
                        aria-label="Visit my GitHub profile"
                    >
                        <i className="fab fa-github"></i>
                        <span>GitHub</span>
                    </a>
                    
                    <a 
                        href="https://www.linkedin.com/in/samarth-shinde-a314902bb/" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="social-card"
                        aria-label="Connect on LinkedIn"
                    >
                        <i className="fab fa-linkedin-in"></i>
                        <span>LinkedIn</span>
                    </a>
                    
                    <a 
                        href="https://leetcode.com/u/Samarth_S13/" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="social-card"
                        aria-label="View my LeetCode profile"
                    >
                        <i className="fas fa-code"></i>
                        <span>LeetCode</span>
                    </a>
                    
                    <a 
                        href="https://www.instagram.com/samarth_shinde_4/" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="social-card"
                        aria-label="Follow me on Instagram"
                    >
                        <i className="fab fa-instagram"></i>
                        <span>Instagram</span>
                    </a>
                    
                    <a 
                        href="mailto:samarth131204@gmail.com" 
                        className="social-card"
                        aria-label="Send me an email"
                    >
                        <i className="fas fa-envelope"></i>
                        <span>Email</span>
                    </a>
                </div>
            </div>
        </section>
    );
}

export default Connect;
