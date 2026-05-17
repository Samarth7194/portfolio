import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, getProjects, createProject, deleteProject, getMessages, deleteMessage } from '../api';

function AdminDashboard() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [activeTab, setActiveTab] = useState('projects');
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [projects, setProjects] = useState([]);
    const [messages, setMessages] = useState([]);
    const [newProject, setNewProject] = useState({
        title: '',
        description: '',
        category: 'Full Stack',
        technologies: '',
        liveLink: '#',
        githubLink: '#',
        gradient: 'gradient-1'
    });
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            setIsLoggedIn(true);
            fetchData();
        }
    }, []);

    const fetchData = async () => {
        try {
            const projectsRes = await getProjects();
            setProjects(projectsRes.data.data || []);
            const messagesRes = await getMessages();
            setMessages(messagesRes.data.data || []);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const { data } = await login(credentials);
            localStorage.setItem('token', data.token);
            setIsLoggedIn(true);
            fetchData();
        } catch (error) {
            alert('Login failed: ' + (error.response?.data?.message || 'Invalid credentials'));
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        setIsLoggedIn(false);
        navigate('/');
    };

    const handleCreateProject = async (e) => {
        e.preventDefault();
        try {
            const projectData = {
                ...newProject,
                technologies: newProject.technologies.split(',').map(t => t.trim())
            };
            await createProject(projectData);
            alert('Project created successfully!');
            setNewProject({
                title: '',
                description: '',
                category: 'Full Stack',
                technologies: '',
                liveLink: '#',
                githubLink: '#',
                gradient: 'gradient-1'
            });
            fetchData();
        } catch (error) {
            alert('Error creating project: ' + error.response?.data?.message);
        }
    };

    const handleDeleteProject = async (id) => {
        if (window.confirm('Are you sure you want to delete this project?')) {
            try {
                await deleteProject(id);
                alert('Project deleted!');
                fetchData();
            } catch (error) {
                alert('Error deleting project');
            }
        }
    };

    const handleDeleteMessage = async (id) => {
        if (window.confirm('Delete this message?')) {
            try {
                await deleteMessage(id);
                alert('Message deleted!');
                fetchData();
            } catch (error) {
                alert('Error deleting message');
            }
        }
    };

    if (!isLoggedIn) {
        return (
            <div style={styles.loginContainer}>
                <form onSubmit={handleLogin} style={styles.loginForm}>
                    <h2 style={styles.loginTitle}>Admin Login</h2>
                    <input
                        type="text"
                        placeholder="Username"
                        value={credentials.username}
                        onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                        style={styles.input}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={credentials.password}
                        onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                        style={styles.input}
                        required
                    />
                    <button type="submit" style={styles.loginButton}>Login</button>
                    <button type="button" onClick={() => navigate('/')} style={styles.backButton}>
                        Back to Portfolio
                    </button>
                </form>
            </div>
        );
    }

    return (
        <div style={styles.dashboard}>
            <div style={styles.header}>
                <h1>Admin Dashboard</h1>
                <button onClick={handleLogout} style={styles.logoutButton}>Logout</button>
            </div>

            <div style={styles.tabs}>
                <button
                    onClick={() => setActiveTab('projects')}
                    style={{ ...styles.tab, ...(activeTab === 'projects' ? styles.activeTab : {}) }}
                >
                    Projects ({projects.length})
                </button>
                <button
                    onClick={() => setActiveTab('messages')}
                    style={{ ...styles.tab, ...(activeTab === 'messages' ? styles.activeTab : {}) }}
                >
                    Messages ({messages.length})
                </button>
            </div>

            {activeTab === 'projects' && (
                <div style={styles.content}>
                    <h2>Create New Project</h2>
                    <form onSubmit={handleCreateProject} style={styles.form}>
                        <input
                            type="text"
                            placeholder="Project Title"
                            value={newProject.title}
                            onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                            style={styles.input}
                            required
                        />
                        <textarea
                            placeholder="Description"
                            value={newProject.description}
                            onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                            style={styles.textarea}
                            required
                        />
                        <select
                            value={newProject.category}
                            onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                            style={styles.input}
                        >
                            <option>Full Stack</option>
                            <option>AI/ML</option>
                            <option>Computer Vision</option>
                            <option>GenAI</option>
                            <option>SaaS</option>
                        </select>
                        <input
                            type="text"
                            placeholder="Technologies (comma separated)"
                            value={newProject.technologies}
                            onChange={(e) => setNewProject({ ...newProject, technologies: e.target.value })}
                            style={styles.input}
                            required
                        />
                        <input
                            type="text"
                            placeholder="Live Link"
                            value={newProject.liveLink}
                            onChange={(e) => setNewProject({ ...newProject, liveLink: e.target.value })}
                            style={styles.input}
                        />
                        <input
                            type="text"
                            placeholder="GitHub Link"
                            value={newProject.githubLink}
                            onChange={(e) => setNewProject({ ...newProject, githubLink: e.target.value })}
                            style={styles.input}
                        />
                        <button type="submit" style={styles.submitButton}>Create Project</button>
                    </form>

                    <h2 style={{ marginTop: '3rem' }}>All Projects</h2>
                    <div style={styles.projectsList}>
                        {projects.map(project => (
                            <div key={project._id} style={styles.projectCard}>
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div style={styles.techTags}>
                                    {project.technologies.map((tech, i) => (
                                        <span key={i} style={styles.techTag}>{tech}</span>
                                    ))}
                                </div>
                                <button
                                    onClick={() => handleDeleteProject(project._id)}
                                    style={styles.deleteButton}
                                >
                                    Delete
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === 'messages' && (
                <div style={styles.content}>
                    <h2>Messages</h2>
                    {messages.length === 0 ? (
                        <p>No messages yet.</p>
                    ) : (
                        <div style={styles.messagesList}>
                            {messages.map(msg => (
                                <div key={msg._id} style={styles.messageCard}>
                                    <div style={styles.messageHeader}>
                                        <strong>{msg.name}</strong>
                                        <span style={styles.messageEmail}>{msg.email}</span>
                                    </div>
                                    <p style={styles.messageText}>{msg.message}</p>
                                    <div style={styles.messageFooter}>
                                        <small>{new Date(msg.createdAt).toLocaleString()}</small>
                                        <button
                                            onClick={() => handleDeleteMessage(msg._id)}
                                            style={styles.deleteButton}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

const styles = {
    loginContainer: {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    loginForm: {
        background: 'white',
        padding: '3rem',
        borderRadius: '20px',
        width: '400px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
    },
    loginTitle: {
        marginBottom: '2rem',
        textAlign: 'center',
        color: '#333',
    },
    input: {
        width: '100%',
        padding: '12px',
        marginBottom: '1rem',
        border: '2px solid #e0e0e0',
        borderRadius: '8px',
        fontSize: '16px',
    },
    textarea: {
        width: '100%',
        padding: '12px',
        marginBottom: '1rem',
        border: '2px solid #e0e0e0',
        borderRadius: '8px',
        fontSize: '16px',
        minHeight: '100px',
        fontFamily: 'inherit',
    },
    loginButton: {
        width: '100%',
        padding: '12px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '16px',
        fontWeight: '600',
        cursor: 'pointer',
        marginBottom: '1rem',
    },
    backButton: {
        width: '100%',
        padding: '12px',
        background: 'transparent',
        color: '#667eea',
        border: '2px solid #667eea',
        borderRadius: '8px',
        fontSize: '16px',
        fontWeight: '600',
        cursor: 'pointer',
    },
    dashboard: {
        minHeight: '100vh',
        background: '#f5f5f5',
        padding: '2rem',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem',
        background: 'white',
        padding: '1.5rem 2rem',
        borderRadius: '12px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    },
    logoutButton: {
        padding: '10px 24px',
        background: '#ef4444',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: '600',
    },
    tabs: {
        display: 'flex',
        gap: '1rem',
        marginBottom: '2rem',
    },
    tab: {
        padding: '12px 24px',
        background: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: '600',
        color: '#666',
    },
    activeTab: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
    },
    content: {
        background: 'white',
        padding: '2rem',
        borderRadius: '12px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    },
    form: {
        marginBottom: '2rem',
    },
    submitButton: {
        padding: '12px 32px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontWeight: '600',
        fontSize: '16px',
    },
    projectsList: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '1.5rem',
        marginTop: '1rem',
    },
    projectCard: {
        padding: '1.5rem',
        background: '#f9f9f9',
        borderRadius: '12px',
        border: '1px solid #e0e0e0',
    },
    techTags: {
        display: 'flex',
        gap: '0.5rem',
        flexWrap: 'wrap',
        margin: '1rem 0',
    },
    techTag: {
        padding: '4px 12px',
        background: '#e0e0e0',
        borderRadius: '20px',
        fontSize: '12px',
    },
    deleteButton: {
        padding: '8px 16px',
        background: '#ef4444',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        marginTop: '1rem',
    },
    messagesList: {
        marginTop: '1rem',
    },
    messageCard: {
        padding: '1.5rem',
        background: '#f9f9f9',
        borderRadius: '12px',
        marginBottom: '1rem',
        border: '1px solid #e0e0e0',
    },
    messageHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: '0.5rem',
    },
    messageEmail: {
        color: '#666',
        fontSize: '14px',
    },
    messageText: {
        margin: '1rem 0',
        lineHeight: '1.6',
    },
    messageFooter: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '1rem',
    },
};

export default AdminDashboard;
