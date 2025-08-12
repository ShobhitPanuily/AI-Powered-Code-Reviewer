import "./About.css";

export default function About() {
  return (
    <div className="about-container">
      <h1>About AI Powered Code Reviewer</h1>
      <p>
        This tool leverages advanced AI models to analyze your code and provide 
        instant, actionable feedback. Whether you’re debugging, optimizing, or 
        ensuring best practices — our AI acts like your personal senior code reviewer.
      </p>
      <ul>
        <li>Detects syntax & logic errors</li>
        <li>Suggests performance improvements</li>
        <li>Improves code readability</li>
        <li>Supports multiple programming languages</li>
      </ul>
    </div>
  );
}
