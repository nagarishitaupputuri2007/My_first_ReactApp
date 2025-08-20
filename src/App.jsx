import { useEffect } from 'react';
import './App.css'

function App() {
  useEffect(() => {
    // Create falling leaves
    const createLeaf = () => {
      const leaf = document.createElement('div');
      leaf.innerHTML = '🍁';
      leaf.style.position = 'fixed';
      leaf.style.top = '-50px';
      leaf.style.left = Math.random() * window.innerWidth + 'px';
      leaf.style.fontSize = (Math.random() * 20 + 10) + 'px';
      leaf.style.opacity = Math.random() * 0.5 + 0.5;
      leaf.style.animation = `fall ${Math.random() * 3 + 5}s linear infinite`;
      leaf.style.zIndex = '0';
      leaf.style.pointerEvents = 'none';
      document.body.appendChild(leaf);
      
      // Remove leaf after animation completes
      setTimeout(() => {
        leaf.remove();
      }, 10000);
    };

    // Create initial leaves
    for (let i = 0; i < 15; i++) {
      setTimeout(createLeaf, i * 1000);
    }

    // Create new leaf every 300-800ms
    const interval = setInterval(() => {
      createLeaf();
    }, Math.random() * 500 + 300);

    return () => clearInterval(interval);
  }, []);
  return (
    <div className="app autumn-theme">
      <header className="header">
        <div className="welcome-icon">
          <span>🍂</span>
        </div>
        <h1>Welcome to My First React App!</h1>
        <h2>Hello, I'm Naga Rishita Upputuri</h2>
      </header>
      
      <section className="content">
        <div className="card">
          <h3>About Me</h3>
          <p>I'm a passionate developer who loves creating amazing web experiences. I enjoy turning ideas into reality through code and constantly learning new technologies.</p>
        </div>
        
        <div className="card">
          <h3>My Favorite Thing About Programming</h3>
          <p>What excites me most about programming is the ability to solve complex problems and build things that can make a difference in people's lives.</p>
        </div>
        
        <div className="card">
          <h3>What I'm Excited to Learn in React</h3>
          <ul>
            <li>Building reusable components</li>
            <li>State management</li>
            <li>React hooks</li>
            <li>Performance optimization</li>
            <li>Building full-stack applications</li>
          </ul>
        </div>
      </section>
      
      <footer className="footer">
        <p>Created with ❤️ using React and Vite</p>
      </footer>
    </div>
  )
}

export default App
