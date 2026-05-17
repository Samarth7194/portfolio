import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Connect from './components/Connect';
import Footer from './components/Footer';
import Particles from './components/Particles';
import AdminDashboard from './components/AdminDashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/" element={
          <>
            <div className="bg-gradient"></div>
            <Particles />
            <Navbar />
            <Home />
            <About />
            <Experience />
            <Skills />
            <Projects />
            <Connect />
            <Footer />
          </>
        } />
      </Routes>
    </Router>
  );
}

export default App;
