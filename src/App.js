
import React, { useState } from "react";
import "./App.css";

const features = [
  ["01", "Reusable Components", "Build reusable components and keep your application organized."],
  ["02", "Responsive Design", "Create layouts for desktop, tablet and mobile screens."],
  ["03", "Developer Friendly", "Start quickly with a clean and flexible development workflow."],
  ["04", "Accessible Themes", "Switch themes with an accessible and keyboard-friendly control."]
];

function App() {
  const [isDark, setIsDark] = useState(true);

  return (
    <div className={`starter-app ${isDark ? "dark-theme" : "light-theme"}`}>
      <nav className="navbar">
        <a href="#home" className="brand">
          <span className="brand-icon">R</span>
          ReactStarter
        </a>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#getting-started">Get Started</a>

          <button
            type="button"
            className="theme-toggle"
            onClick={() => setIsDark((current) => !current)}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            aria-pressed={!isDark}
          >
            {isDark ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>

          <a href="https://react.dev/" target="_blank" rel="noreferrer">
            React Docs ↗
          </a>
        </div>
      </nav>

      <main>
        <section className="hero" id="home">
          <div>
            <span className="eyebrow">YOUR NEXT PROJECT STARTS HERE</span>
            <h1>
              Build something <span>amazing with React.</span>
            </h1>
            <p>
              A clean and flexible starting point for your next web application.
              Focus on building great experiences instead of starting from scratch.
            </p>

            <div className="hero-actions">
              <a href="#getting-started" className="primary-button">
                Get Started →
              </a>
              <a
                href="https://react.dev/learn"
                target="_blank"
                rel="noreferrer"
                className="secondary-button"
              >
                Explore React
              </a>
            </div>
          </div>

          <div className="code-card">
            <div className="code-header">● ● ● &nbsp; App.jsx</div>
            <pre>{`import React from "react";

function App() {
  return <h1>Hello, React!</h1>;
}

export default App;`}</pre>
            <div className="code-footer">● Ready to build</div>
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <span className="eyebrow">WHY THIS STARTER?</span>
            <h2>Everything you need to begin.</h2>
            <p>A simple foundation for your next great idea.</p>
          </div>

          <div className="feature-grid">
            {features.map(([number, title, description]) => (
              <article className="feature-card" key={number}>
                <span className="feature-number">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="getting-started" id="getting-started">
          <div>
            <span className="eyebrow">LET'S BUILD</span>
            <h2>Your next idea starts with one command.</h2>
            <p>Install dependencies and start your development server.</p>
          </div>

          <div className="command-box">
            <code>$ npm install</code>
            <code>$ npm start</code>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="brand">
          <span className="brand-icon">R</span>
          ReactStarter
        </a>
        <p>Built with React. Ready for your next idea.</p>
      </footer>
    </div>
  );
}

export default App;
