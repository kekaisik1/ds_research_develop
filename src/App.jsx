import { useState } from 'react';
import { topics, getStats } from './data/resources';
import './index.css';

// Icons as simple SVG components
const LinkIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="resource-icon">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);

const RocketIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
  </svg>
);

const ChevronDown = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6,9 12,15 18,9" />
  </svg>
);

// Navbar Component
function Navbar() {
  const quickLinks = [
    { id: 1, label: "ML Fundamentals" },
    { id: 3, label: "Deep Learning" },
    { id: 5, label: "LLMs" },
    { id: 7, label: "Agents" },
    { id: 9, label: "Diffusion" },
  ];

  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <div className="navbar-logo">DS Learning Path</div>
        <div className="navbar-links">
          {quickLinks.map(link => (
            <a
              key={link.id}
              href={`#topic-${link.id}`}
              className="navbar-link"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

// Hero Component
function Hero() {
  const stats = getStats();

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-badge">
          <span className="hero-badge-dot"></span>
          Curated Learning Resources
        </div>
        <h1 className="hero-title">
          <span className="hero-title-gradient">Master Data Science</span>
          <br />& Machine Learning
        </h1>
        <p className="hero-subtitle">
          A structured path from fundamentals to cutting-edge research.
          Curated resources organized by topic and skill level to accelerate your learning journey.
        </p>
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-value">{stats.topics}</div>
            <div className="hero-stat-label">Topic Areas</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">{stats.resources}+</div>
            <div className="hero-stat-label">Resources</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">3</div>
            <div className="hero-stat-label">Skill Levels</div>
          </div>
        </div>
        <div className="level-legend">
          <div className="level-item">
            <span className="level-dot junior"></span>
            Junior — Start here
          </div>
          <div className="level-item">
            <span className="level-dot middle"></span>
            Middle — Go deeper
          </div>
          <div className="level-item">
            <span className="level-dot research"></span>
            Research — Advanced
          </div>
        </div>
      </div>
    </section>
  );
}

// Resource Item Component
function ResourceItem({ resource }) {
  return (
    <div className="resource-item">
      <LinkIcon />
      <div className="resource-content">
        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="resource-link"
        >
          {resource.title}
          {resource.tag && <span className="resource-tag">{resource.tag}</span>}
        </a>
        <p className="resource-description">{resource.description}</p>
      </div>
    </div>
  );
}

// Level Section Component
function LevelSection({ level, resources }) {
  if (!resources || resources.length === 0) return null;

  const labels = {
    junior: "Start here",
    middle: "Go deeper",
    research: "Advanced / Research"
  };

  return (
    <div className="level-section">
      <div className="level-header">
        <span className={`level-badge ${level}`}>
          {level}
        </span>
        <span className="level-label">{labels[level]}</span>
      </div>
      <div className="resource-list">
        {resources.map((resource, idx) => (
          <ResourceItem key={idx} resource={resource} />
        ))}
      </div>
    </div>
  );
}

// Topic Card Component
function TopicCard({ topic, isExpanded, onToggle }) {
  return (
    <div
      id={`topic-${topic.id}`}
      className={`topic-card ${isExpanded ? 'expanded' : ''}`}
    >
      <div className="topic-header" onClick={onToggle}>
        <div className="topic-number">{topic.id}</div>
        <div className="topic-info">
          <h3 className="topic-title">{topic.title}</h3>
          <p className="topic-goal">{topic.goal}</p>
        </div>
        <div className="topic-expand-icon">
          <ChevronDown />
        </div>
      </div>

      <div className="topic-content">
        <div className="learning-path">
          <div className="learning-path-title">
            <RocketIcon />
            Recommended Path
          </div>
          <div className="learning-path-content">
            {topic.learningPath.split(' → ').map((step, idx, arr) => (
              <span key={idx}>
                {step}
                {idx < arr.length - 1 && <span className="learning-path-arrow"> → </span>}
              </span>
            ))}
          </div>
        </div>

        <LevelSection level="junior" resources={topic.levels.junior} />
        <LevelSection level="middle" resources={topic.levels.middle} />
        <LevelSection level="research" resources={topic.levels.research} />
      </div>
    </div>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-text">
          Made with <span className="footer-heart">♥</span> for aspiring data scientists & ML engineers
        </p>
      </div>
    </footer>
  );
}

// Main App Component
function App() {
  const [expandedTopics, setExpandedTopics] = useState(new Set([1]));

  const toggleTopic = (id) => {
    setExpandedTopics(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <>
      <Navbar />
      <Hero />
      <section className="topics-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Learning Topics</h2>
            <p className="section-subtitle">Click on any topic to explore resources</p>
          </div>
          {topics.map(topic => (
            <TopicCard
              key={topic.id}
              topic={topic}
              isExpanded={expandedTopics.has(topic.id)}
              onToggle={() => toggleTopic(topic.id)}
            />
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}

export default App;
