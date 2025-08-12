import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      {/* HEADER */}
      <header className="landing-header">
        <div className="logo">
          Code<span>ReviewAI</span>
        </div>
        <nav>
          <button onClick={() => navigate("/product")} className="nav-btn">
            Try Code
          </button>
          <button onClick={() => navigate("/about")} className="nav-btn secondary">
            About
          </button>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero-section">
        <h1 className="animated-title">
          Review Code <br /> Like a Pro
        </h1>
        <p className="subtitle">
          AI-powered code reviews that catch bugs, suggest improvements, and
          boost readability — instantly.
        </p>
        <div className="cta-buttons">
          <button onClick={() => navigate("/product")} className="btn primary">
            Try it Now
          </button>
          <button onClick={() => navigate("/about")} className="btn secondary">
            Learn More
          </button>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section">
        <h2 className="neon-subtitle">Key Features</h2>
        <div className="features-grid">
          {[
            {
              title: "Catch Bugs Instantly",
              desc: "Detect common and complex issues before they reach production."
            },
            {
              title: "Smart Suggestions",
              desc: "Get AI-powered recommendations to improve performance and maintainability."
            },
            {
              title: "Readable Code",
              desc: "Automatically reformat and enhance your code for better readability."
            },
            {
              title: "Secure by Design",
              desc: "Identify potential vulnerabilities and risky code patterns."
            }
          ].map((feature, i) => (
            <div key={i} className="feature-card glass-card">
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* POWERED BY */}
      <section className="powered-section glass-card">
        <p>
          Powered by <strong>Google Gemini</strong> — combining cutting-edge AI
          capabilities with deep code understanding.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="landing-footer">
        <p>© 2025 CodeReviewAI. All rights reserved.</p>
      </footer>
    </div>
  );
}
