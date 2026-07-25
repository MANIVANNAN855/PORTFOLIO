import { useState, useEffect } from 'react';
import './App.css'; // Optional additional styles
import NetworkBackground from './components/NetworkBackground';

const FONTS = [
  "'Outfit', sans-serif",
  "'Syne', sans-serif",
  "'Playfair Display', serif",
  "'Space Mono', monospace",
  "'Bebas Neue', sans-serif"
];

function App() {
  const [fontIndex, setFontIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [showLoader, setShowLoader] = useState(true);
  const [fadeOutLoader, setFadeOutLoader] = useState(false);

  useEffect(() => {
    // Handle the intro splash screen timing
    const fadeTimer = setTimeout(() => setFadeOutLoader(true), 2000);
    const removeTimer = setTimeout(() => setShowLoader(false), 2800);
    return () => { clearTimeout(fadeTimer); clearTimeout(removeTimer); };
  }, []);

  useEffect(() => {
    // Change font every 3 seconds
    const interval = setInterval(() => {
      setFontIndex((prev) => (prev + 1) % FONTS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToProjects = (e) => {
    e.preventDefault();
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ fontFamily: FONTS[fontIndex], transition: 'all 0.4s ease-in-out', position: 'relative', minHeight: '100vh' }}>
      
      {/* Intro Splash Screen */}
      {showLoader && (
        <div style={{
          position: 'fixed', inset: 0, background: '#020617', zIndex: 9999,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: fadeOutLoader ? 0 : 1, transition: 'opacity 0.8s ease-in-out'
        }}>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 8vw, 4rem)', color: '#f8fafc', textTransform: 'uppercase', fontWeight: '800',
            background: 'linear-gradient(to right, #3b82f6, #8b5cf6, #10b981)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            animation: 'intro-text 2.5s ease-out forwards'
          }}>
            Manivannan
          </h1>
          <style>{`
            @keyframes intro-text {
              0% { opacity: 0; transform: translateY(20px) scale(0.9); letter-spacing: 0px; filter: blur(10px); }
              100% { opacity: 1; transform: translateY(0) scale(1); letter-spacing: 15px; filter: blur(0px); }
            }
          `}</style>
        </div>
      )}

      {/* Movable glowing background that follows cursor */}
      <NetworkBackground />

      {/* Custom Cursor Ring */}
      <div style={{
        position: 'fixed', top: 0, left: 0, width: '30px', height: '30px',
        border: '2px solid rgba(16, 185, 129, 0.5)', borderRadius: '50%', pointerEvents: 'none', zIndex: 99999,
        transform: `translate(${mousePos.x - 15}px, ${mousePos.y - 15}px)`,
        transition: 'transform 0.1s ease-out',
        boxShadow: '0 0 10px rgba(16, 185, 129, 0.2)'
      }} />
      
      {/* Custom Cursor Dot */}
      <div style={{
        position: 'fixed', top: 0, left: 0, width: '6px', height: '6px',
        backgroundColor: '#10b981', borderRadius: '50%', pointerEvents: 'none', zIndex: 100000,
        transform: `translate(${mousePos.x - 3}px, ${mousePos.y - 3}px)`
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <header className="header">
          <nav className="nav-container">
            <a href="#" className="logo" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: '#f8fafc', fontWeight: '900', fontSize: '1.8rem', letterSpacing: '2px', fontFamily: '"Playfair Display", serif' }}>
              MANIVANNAN D
            </a>
            <ul className="nav-links">
              <li><a href="#about">About</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </header>

        <main>
          <section id="hero" className="hero">
            <div className="hero-content">
              <h1 style={{ transition: 'all 0.4s ease-in-out' }}>
                Hello, I'm an <br/>
                <span className="highlight" style={{ fontSize: '1.1em' }}>AI & Data Science Engineer</span>
              </h1>
              <p style={{ fontSize: '1.3rem', maxWidth: '500px', margin: '2rem 0' }}>
                I build intelligent models, analyze complex datasets, and develop full-stack solutions to solve real-world problems.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <a href="#projects" className="btn" onClick={scrollToProjects} style={{ padding: '1.2rem 2.5rem', fontSize: '1.1rem' }}>
                  View My Work
                </a>
                <a href="/Manivannan_Resume.pdf" download="Manivannan_Resume.pdf" target="_blank" rel="noopener noreferrer" style={{ 
                  display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                  padding: '1.2rem 2.5rem', fontSize: '1.1rem', borderRadius: '50px', 
                  border: '2px solid rgba(59, 130, 246, 0.5)', color: '#f8fafc', textDecoration: 'none', 
                  fontWeight: '600', transition: 'all 0.3s ease', background: 'rgba(59, 130, 246, 0.1)'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(59, 130, 246, 0.2)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(59, 130, 246, 0.1)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                  Resume
                </a>
              </div>
            </div>
            <div className="hero-graphic">
              <div className="shape shape-1"></div>
              <div className="shape shape-2"></div>
              <div className="shape shape-3"></div>
              <div style={{
                position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                width: '320px', height: '400px', background: 'rgba(255, 255, 255, 0.03)',
                backdropFilter: 'blur(16px)', border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '24px', zIndex: 5, display: 'flex', flexDirection: 'column',
                justifyContent: 'flex-end', alignItems: 'center', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                overflow: 'hidden'
              }}>
                <img src="/profile.jpg" alt="Manivannan" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: -1, filter: 'contrast(1.1) brightness(0.9)' }} />
                <div style={{ background: 'linear-gradient(to top, rgba(2,6,23,1) 0%, rgba(2,6,23,0) 100%)', width: '100%', padding: '3rem 1rem 1.5rem 1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                  <h3 style={{ margin: 0, fontSize: '1.8rem', color: '#f8fafc', fontWeight: '800' }}>AI & DS</h3>
                  <p style={{ margin: '0.4rem 0 0 0', color: '#10b981', letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: '700' }}>Data Driven</p>
                </div>
              </div>
            </div>
          </section>

          {/* About Section */}
          <section id="about" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '8rem 2rem', width: '100%', maxWidth: '1200px', margin: '0 auto' }}>
              
              <div style={{ width: '100%', marginBottom: '4rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <div style={{ width: '30px', height: '1px', background: '#10b981' }}></div>
                  <span style={{ color: '#94a3b8', letterSpacing: '3px', fontSize: '0.8rem', fontWeight: '600', textTransform: 'uppercase' }}>ABOUT</span>
                </div>
                <h2 style={{ fontSize: '3.5rem', color: '#f8fafc', margin: 0, fontWeight: '700', lineHeight: '1.2' }}>
                  Building intelligence, not just interfaces<span style={{ color: '#10b981' }}>.</span>
                </h2>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', width: '100%' }}>
                
                {/* Left Card: Profile Details */}
                <div style={{ 
                  flex: '1', minWidth: '280px', background: 'rgba(255, 255, 255, 0.02)', 
                  border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '24px', padding: '2.5rem',
                  backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
                  backgroundSize: '20px 20px', display: 'flex', flexDirection: 'column'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2.5rem' }}>
                    <img src="/profile.jpg" alt="Manivannan D" style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(255,255,255,0.1)' }} />
                    <div>
                      <h3 style={{ fontSize: '1.8rem', color: '#f8fafc', marginBottom: '0.2rem', marginTop: 0 }}>Manivannan D</h3>
                      <p style={{ color: '#94a3b8', fontSize: '0.95rem', margin: 0 }}>AI & Data Science Engineer</p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginBottom: '3rem', flexGrow: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.8rem' }}>
                      <span style={{ color: '#64748b', fontSize: '0.95rem' }}>Focus</span>
                      <span style={{ color: '#e2e8f0', fontSize: '0.95rem', fontWeight: '500', textAlign: 'right' }}>Web Apps · UI/UX · Frontend Developer</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.8rem' }}>
                      <span style={{ color: '#64748b', fontSize: '0.95rem' }}>Education</span>
                      <span style={{ color: '#e2e8f0', fontSize: '0.95rem', fontWeight: '500', textAlign: 'right' }}>Kongu Engineering College</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.8rem' }}>
                      <span style={{ color: '#64748b', fontSize: '0.95rem' }}>Status</span>
                      <span style={{ color: '#e2e8f0', fontSize: '0.95rem', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ width: '8px', height: '8px', background: '#10b981', borderRadius: '50%', display: 'inline-block', boxShadow: '0 0 10px #10b981' }}></span> Open to work
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#64748b', fontSize: '0.95rem' }}>Location</span>
                      <span style={{ color: '#e2e8f0', fontSize: '0.95rem', fontWeight: '500' }}>Erode, Tamil Nadu</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <a href="/Manivannan_Resume.pdf" target="_blank" rel="noopener noreferrer" style={{
                      flex: 1, padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                      color: '#f8fafc', textDecoration: 'none', borderRadius: '12px', textAlign: 'center', fontSize: '0.95rem',
                      fontWeight: '600', transition: 'all 0.3s'
                    }} onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'} onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}>
                      Preview Resume
                    </a>
                    <a href="/Manivannan_Resume.pdf" download="Manivannan_Resume.pdf" style={{
                      flex: 1, padding: '1rem', background: '#f8fafc', color: '#020617', border: 'none',
                      textDecoration: 'none', borderRadius: '12px', textAlign: 'center', fontSize: '0.95rem',
                      fontWeight: '700', transition: 'all 0.3s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'
                    }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                      Download
                    </a>
                  </div>
                </div>

                {/* Right Column: Bio & Grid */}
                <div style={{ flex: '1.5', minWidth: '280px', display: 'flex', flexDirection: 'column', gap: '2rem', justifyContent: 'center' }}>
                  
                  <p style={{ color: '#94a3b8', fontSize: '1.2rem', lineHeight: '1.8', margin: 0 }}>
                    I am an <strong style={{ color: '#f8fafc', fontWeight: '600' }}>AI & Data Science Engineer</strong> and B.Tech student with hands-on experience building <span style={{ color: '#10b981', fontWeight: '600' }}>machine learning models, deep learning networks</span>, and full-stack web applications. I focus on bridging the gap between complex algorithms and practical real-world functionality, building <span style={{ color: '#10b981', fontWeight: '600' }}>scalable, efficient, and data-driven</span> solutions with a strong emphasis on clean code and performance.
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '1rem' }}>
                    
                    {/* Stat Card 1 */}
                    <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '16px', padding: '2rem 1.5rem', transition: 'all 0.3s' }}
                         onMouseEnter={(e) => e.currentTarget.style.borderColor = '#10b981'} onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)'}>
                      <h3 style={{ fontSize: '2.5rem', color: '#10b981', fontWeight: '900', margin: '0 0 0.5rem 0', fontFamily: 'Impact, sans-serif', letterSpacing: '2px' }}>2+</h3>
                      <p style={{ color: '#64748b', fontSize: '0.95rem', margin: 0 }}>Advanced AI/ML Projects</p>
                    </div>

                    {/* Stat Card 2 */}
                    <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '16px', padding: '2rem 1.5rem', transition: 'all 0.3s' }}
                         onMouseEnter={(e) => e.currentTarget.style.borderColor = '#10b981'} onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)'}>
                      <h3 style={{ fontSize: '2.5rem', color: '#10b981', fontWeight: '900', margin: '0 0 0.5rem 0', fontFamily: 'Impact, sans-serif', letterSpacing: '2px' }}>2027</h3>
                      <p style={{ color: '#64748b', fontSize: '0.95rem', margin: 0 }}>B.Tech Graduation Year</p>
                    </div>

                    {/* Stat Card 3 */}
                    <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '16px', padding: '2rem 1.5rem', transition: 'all 0.3s' }}
                         onMouseEnter={(e) => e.currentTarget.style.borderColor = '#10b981'} onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)'}>
                      <h3 style={{ fontSize: '2.5rem', color: '#10b981', fontWeight: '900', margin: '0 0 0.5rem 0', fontFamily: 'Impact, sans-serif', letterSpacing: '2px' }}>AI/DS</h3>
                      <p style={{ color: '#64748b', fontSize: '0.95rem', margin: 0 }}>Deep Learning Specialist</p>
                    </div>

                    {/* Stat Card 4 */}
                    <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '16px', padding: '2rem 1.5rem', transition: 'all 0.3s' }}
                         onMouseEnter={(e) => e.currentTarget.style.borderColor = '#10b981'} onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)'}>
                      <h3 style={{ fontSize: '2.5rem', color: '#10b981', fontWeight: '900', margin: '0 0 0.5rem 0', fontFamily: 'Impact, sans-serif', letterSpacing: '2px' }}>MERN</h3>
                      <p style={{ color: '#64748b', fontSize: '0.95rem', margin: 0 }}>Fullstack Development</p>
                    </div>

                  </div>
                </div>
              </div>
          </section>
          
          {/* Frameworks Section */}
          <section id="frameworks" style={{ padding: '6rem 2rem', width: '100%', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ marginBottom: '4rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <div style={{ width: '30px', height: '1px', background: '#10b981' }}></div>
                <span style={{ color: '#94a3b8', letterSpacing: '3px', fontSize: '0.8rem', fontWeight: '600', textTransform: 'uppercase' }}>TECH STACK</span>
              </div>
              <h2 style={{ fontSize: '3.5rem', color: '#f8fafc', margin: 0, fontWeight: '700' }}>Frameworks <span style={{ color: '#10b981' }}>.</span></h2>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem', maxWidth: '900px', margin: '0 auto' }}>
              {['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'TensorFlow', 'PyTorch', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Git'].map((fw) => (
                <div key={fw} style={{
                  padding: '1rem 2rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '50px', color: '#e2e8f0', fontSize: '1.05rem', fontWeight: '500',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', cursor: 'default'
                }}
                onMouseEnter={(e) => { 
                  e.currentTarget.style.borderColor = '#3b82f6'; 
                  e.currentTarget.style.color = '#3b82f6'; 
                  e.currentTarget.style.background = 'rgba(59,130,246,0.05)';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 10px 20px -10px rgba(59,130,246,0.5)';
                }}
                onMouseLeave={(e) => { 
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; 
                  e.currentTarget.style.color = '#e2e8f0'; 
                  e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
                >
                  {fw}
                </div>
              ))}
            </div>
          </section>

          <section id="projects" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '6rem 2rem' }}>
              <div style={{ width: '100%', maxWidth: '1000px', marginBottom: '4rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <div style={{ width: '30px', height: '1px', background: '#10b981' }}></div>
                  <span style={{ color: '#94a3b8', letterSpacing: '3px', fontSize: '0.8rem', fontWeight: '600', textTransform: 'uppercase' }}>PORTFOLIO</span>
                </div>
                <h2 style={{ fontSize: '3.5rem', color: '#f8fafc', margin: 0, fontWeight: '700' }}>Selected Projects <span style={{ color: '#10b981' }}>.</span></h2>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', width: '100%', maxWidth: '1000px' }}>
                
                {/* Project 1: Onam KEC */}
                <a href="https://onam-kec.vercel.app" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                  <div style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '24px',
                    padding: '2rem',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    height: '100%'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-10px)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.currentTarget.style.boxShadow = '0 20px 40px -10px rgba(0,0,0,0.5)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                  >
                    <div style={{ height: '150px', background: 'linear-gradient(135deg, #3b82f622, #10b98122)', borderRadius: '16px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                      <img src="/onam_logo.png" alt="Onam KEC Logo" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }} /> 
                    </div>
                    <h3 style={{ color: '#f8fafc', fontSize: '1.5rem', marginBottom: '0.5rem' }}>Onam KEC</h3>
                    <p style={{ color: '#94a3b8', fontSize: '0.95rem', marginBottom: '1rem' }}>
                      Event Management Platform
                    </p>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                      <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', fontSize: '0.75rem', color: '#cbd5e1' }}>React.js</span>
                      <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', fontSize: '0.75rem', color: '#cbd5e1' }}>Tailwind CSS</span>
                      <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', fontSize: '0.75rem', color: '#cbd5e1' }}>Vite</span>
                    </div>
                    <span style={{ display: 'inline-block', padding: '0.4rem 1rem', background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '600' }}>View Project ↗</span>
                  </div>
                </a>

                {/* Project 2: RPM TEX */}
                <a href="https://rpm-tex.vercel.app" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                  <div style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '24px',
                    padding: '2rem',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    height: '100%'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-10px)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.currentTarget.style.boxShadow = '0 20px 40px -10px rgba(0,0,0,0.5)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                  >
                    <div style={{ height: '150px', background: 'linear-gradient(135deg, #8b5cf622, #ec489922)', borderRadius: '16px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                      <img src="/rpm_tex_logo.png" alt="RPM TEX Logo" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }} />
                    </div>
                    <h3 style={{ color: '#f8fafc', fontSize: '1.5rem', marginBottom: '0.5rem' }}>RPM TEX</h3>
                    <p style={{ color: '#94a3b8', fontSize: '0.95rem', marginBottom: '1rem' }}>
                      Textile Business Dashboard
                    </p>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                      <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', fontSize: '0.75rem', color: '#cbd5e1' }}>MERN Stack</span>
                      <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', fontSize: '0.75rem', color: '#cbd5e1' }}>Node.js</span>
                      <span style={{ padding: '0.3rem 0.8rem', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', fontSize: '0.75rem', color: '#cbd5e1' }}>Express</span>
                    </div>
                    <span style={{ display: 'inline-block', padding: '0.4rem 1rem', background: 'rgba(139, 92, 246, 0.1)', color: '#8b5cf6', borderRadius: '50px', fontSize: '0.85rem', fontWeight: '600' }}>View Project ↗</span>
                  </div>
                </a>

              </div>
          </section>



          {/* Education Section */}
          <section id="education" style={{ padding: '6rem 2rem', width: '100%', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ marginBottom: '4rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <div style={{ width: '30px', height: '1px', background: '#10b981' }}></div>
                <span style={{ color: '#94a3b8', letterSpacing: '3px', fontSize: '0.8rem', fontWeight: '600' }}>EDUCATION</span>
              </div>
              <h2 style={{ fontSize: '3.5rem', color: '#f8fafc', margin: 0, fontWeight: '700' }}>Foundations <span style={{ color: '#10b981' }}>.</span></h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
              {/* Card 1 */}
              <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '20px', padding: '2.5rem', transition: 'all 0.3s' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                  <div style={{ width: '50px', height: '50px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                  </div>
                  <span style={{ background: 'rgba(255,255,255,0.05)', padding: '0.4rem 1rem', borderRadius: '50px', color: '#cbd5e1', fontSize: '0.85rem' }}>2023 — 2027</span>
                </div>
                <h3 style={{ color: '#f8fafc', fontSize: '1.5rem', marginBottom: '0.5rem' }}>Kongu Engineering College</h3>
                <p style={{ color: '#94a3b8', fontSize: '1rem', marginBottom: '2rem' }}>B.Tech — Artificial Intelligence & Data Science</p>
                <span style={{ color: '#10b981', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px' }}>CURRENTLY PURSUING</span>
              </div>

              {/* Card 2 */}
              <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '20px', padding: '2.5rem', transition: 'all 0.3s' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                  <div style={{ width: '50px', height: '50px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                  </div>
                  <span style={{ background: 'rgba(255,255,255,0.05)', padding: '0.4rem 1rem', borderRadius: '50px', color: '#cbd5e1', fontSize: '0.85rem' }}>2021 — 2023</span>
                </div>
                <h3 style={{ color: '#f8fafc', fontSize: '1.5rem', marginBottom: '0.5rem' }}>Kongu Polytechnic College</h3>
                <p style={{ color: '#94a3b8', fontSize: '1rem', marginBottom: '2rem' }}>Diploma — 82% with First Class</p>
                <span style={{ color: '#10b981', fontSize: '0.8rem', fontWeight: '700', letterSpacing: '1px' }}>COMPLETED</span>
              </div>
            </div>
          </section>

          {/* Certifications Section */}
          <section id="certifications" style={{ padding: '6rem 2rem', width: '100%', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ marginBottom: '4rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <div style={{ width: '30px', height: '1px', background: '#10b981' }}></div>
                <span style={{ color: '#94a3b8', letterSpacing: '3px', fontSize: '0.8rem', fontWeight: '600' }}>CERTIFICATIONS</span>
              </div>
              <h2 style={{ fontSize: '3.5rem', color: '#f8fafc', margin: 0, fontWeight: '700' }}>Verified credentials <span style={{ color: '#10b981' }}>.</span></h2>
              <p style={{ color: '#94a3b8', fontSize: '1.1rem', marginTop: '1rem' }}>Click a card to view the certificate.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
              {/* Cert 1 */}
              <a href="https://learn.nvidia.com/certificates?id=DtB8vwWURJO8Ej34QdThGA" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                <div style={{ height: '100%', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', transition: 'all 0.3s' }} className="cert-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ width: '48px', height: '48px', background: 'rgba(118, 185, 0, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#76b900" strokeWidth="2"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>
                    </div>
                    <div>
                      <h4 style={{ color: '#f8fafc', margin: 0, fontSize: '1.1rem', lineHeight: '1.3', marginBottom: '0.2rem' }}>Generative AI with<br/>Diffusion Models</h4>
                      <span style={{ color: '#64748b', fontSize: '0.9rem' }}>NVIDIA</span>
                    </div>
                  </div>
                  <div className="cert-arrow" style={{ width: '32px', height: '32px', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s', flexShrink: 0 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><path d="M7 17l9.2-9.2M17 17V7H7"/></svg>
                  </div>
                </div>
              </a>

              {/* Cert 2 */}
              <a href="/java.pdf" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                <div style={{ height: '100%', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', transition: 'all 0.3s' }} className="cert-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ width: '48px', height: '48px', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>
                    </div>
                    <div>
                      <h4 style={{ color: '#f8fafc', margin: 0, fontSize: '1.1rem', lineHeight: '1.3', marginBottom: '0.2rem' }}>AI Foundations<br/>Associate</h4>
                      <span style={{ color: '#64748b', fontSize: '0.9rem' }}>Oracle</span>
                    </div>
                  </div>
                  <div className="cert-arrow" style={{ width: '32px', height: '32px', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s', flexShrink: 0 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><path d="M7 17l9.2-9.2M17 17V7H7"/></svg>
                  </div>
                </div>
              </a>

              {/* Cert 3 */}
              <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', transition: 'all 0.3s' }} className="cert-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                  <div style={{ width: '48px', height: '48px', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
                  </div>
                  <div>
                    <h4 style={{ color: '#f8fafc', margin: 0, fontSize: '1.1rem' }}>Generative AI<br/>Fundamentals</h4>
                    <span style={{ color: '#64748b', fontSize: '0.9rem' }}>GenAI</span>
                  </div>
                </div>
                <div className="cert-arrow" style={{ width: '32px', height: '32px', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><path d="M7 17l9.2-9.2M17 17V7H7"/></svg>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" style={{ padding: '6rem 2rem', width: '100%', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ marginBottom: '4rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <div style={{ width: '30px', height: '1px', background: '#10b981' }}></div>
                <span style={{ color: '#94a3b8', letterSpacing: '3px', fontSize: '0.8rem', fontWeight: '600' }}>CONTACT</span>
              </div>
              <h2 style={{ fontSize: '3.5rem', color: '#f8fafc', margin: 0, fontWeight: '700' }}>Let's build something <span style={{ color: '#10b981' }}>.</span></h2>
              <p style={{ color: '#94a3b8', fontSize: '1.1rem', marginTop: '1rem', maxWidth: '600px', lineHeight: '1.6' }}>Open to freelance projects, internships and full-time opportunities. Reach out — I usually reply within a day.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem' }}>
              {/* Left Column - Contact Info */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <a href="https://instagram.com/mani._zz" target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
                  <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', transition: 'all 0.3s' }} className="cert-card">
                    <div style={{ width: '48px', height: '48px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                    </div>
                    <div>
                      <span style={{ color: '#64748b', fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase' }}>INSTAGRAM</span>
                      <h4 style={{ color: '#f8fafc', margin: '0.2rem 0 0 0', fontSize: '1.1rem', fontFamily: 'inherit' }}>@mani._zz</h4>
                    </div>
                  </div>
                </a>
                
                <a href="mailto:dmanivannan850@gmail.com" style={{ textDecoration: 'none' }}>
                  <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', transition: 'all 0.3s' }} className="cert-card">
                    <div style={{ width: '48px', height: '48px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                    </div>
                    <div>
                      <span style={{ color: '#64748b', fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase' }}>EMAIL</span>
                      <h4 style={{ color: '#f8fafc', margin: '0.2rem 0 0 0', fontSize: '1.1rem', fontFamily: 'inherit' }}>dmanivannan850@gmail.com</h4>
                    </div>
                  </div>
                </a>

                <a href="tel:+917603960719" style={{ textDecoration: 'none' }}>
                  <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', transition: 'all 0.3s' }} className="cert-card">
                    <div style={{ width: '48px', height: '48px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                    </div>
                    <div>
                      <span style={{ color: '#64748b', fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase' }}>PHONE</span>
                      <h4 style={{ color: '#f8fafc', margin: '0.2rem 0 0 0', fontSize: '1.1rem', fontFamily: 'inherit' }}>+91 7603960719</h4>
                    </div>
                  </div>
                </a>
              </div>

              {/* Right Column - Contact Form */}
              <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '24px', padding: '3rem' }}>
                <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                    <div style={{ flex: '1 1 200px' }}>
                      <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', letterSpacing: '1px', marginBottom: '0.5rem', textTransform: 'uppercase' }}>NAME</label>
                      <input type="text" placeholder="Your name" style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#f8fafc', fontSize: '1rem', outline: 'none' }} />
                    </div>
                    <div style={{ flex: '1 1 200px' }}>
                      <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', letterSpacing: '1px', marginBottom: '0.5rem', textTransform: 'uppercase' }}>EMAIL</label>
                      <input type="email" placeholder="you@example.com" style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#f8fafc', fontSize: '1rem', outline: 'none' }} />
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.8rem', letterSpacing: '1px', marginBottom: '0.5rem', textTransform: 'uppercase' }}>MESSAGE</label>
                    <textarea placeholder="Tell me about your project..." rows="5" style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#f8fafc', fontSize: '1rem', outline: 'none', resize: 'none' }}></textarea>
                  </div>
                  <button type="button" style={{ alignSelf: 'flex-start', background: '#f8fafc', color: '#020617', border: 'none', padding: '1rem 2rem', borderRadius: '50px', fontSize: '1rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', marginTop: '1rem', transition: 'all 0.3s' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 20px -10px rgba(255,255,255,0.5)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                    Send Message
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                  </button>
                </form>
              </div>
            </div>
          </section>

        </main>

        {/* Footer Section */}
        <footer style={{ borderTop: '1px solid rgba(255,255,255,0.05)', padding: '3rem 2rem', marginTop: '2rem', display: 'flex', justifyContent: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '45px', height: '45px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.02)' }}>
              <span style={{ color: '#10b981', fontWeight: '800', fontSize: '1.2rem', fontFamily: '"Playfair Display", serif', letterSpacing: '1px' }}>MD</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontSize: '1.1rem', color: '#f8fafc' }}>
                Manivannan D. <span style={{ color: '#64748b' }}>—</span> Full-Stack Web Developer
              </div>
              <div style={{ fontSize: '0.9rem', color: '#64748b', marginTop: '0.2rem' }}>
                © 2026 All Rights Reserved
              </div>
            </div>
          </div>
        </footer>

      </div>
    </div>
  )
}

export default App
