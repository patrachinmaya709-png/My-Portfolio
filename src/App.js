import React from 'react';
import { motion } from 'framer-motion';
import './App.css';

const heroVariant = {
  hidden: { opacity: 0, y: -50 },
  visible: { opacity: 1, y: 0, transition: { duration: 1 } },
};

const fadeInVariant = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1 } },
};

const projects = [
  {
    title: "Restaurant Management System",
    description:
      "Full-stack Restaurant Management System with React, Node.js, Express.js, and MongoDB. Features user authentication, order management, and responsive UI.",
    tech: "React.js, Node.js, Express.js, MongoDB",
    link: "https://github.com/chirag-357/restaurant-management-system",
  },
  {
    title: "Hate Speech Detection Framework",
    description:
      "Developed a Generative Multi-Task Learning framework using BERT and NLP for robust hate speech detection and content moderation.",
    tech: "Python, BERT, NLP",
    link: "https://github.com/chirag-357/hate-speech-detection",
  },
];

// Skills data
const skillsData = [
  {
    category: "Programming Languages",
    icon: "💻",
    skills: [
      { name: "Java", level: "Advanced", experience: "2+ years" },
      { name: "Python", level: "Advanced", experience: "2+ years" },
      { name: "JavaScript", level: "Advanced", experience: "2+ years" }
    ],
  },
  {
    category: "Frontend",
    icon: "🖥️",
    skills: [
      { name: "React.js", level: "Advanced", experience: "1+ years" },
      { name: "Bootstrap", level: "Intermediate", experience: "1+ years" },
      { name: "HTML/CSS", level: "Advanced", experience: "2+ years" },
      { name: "EJS", level: "Intermediate", experience: "1+ years" }
    ],
  },
  {
    category: "Backend",
    icon: "🗄️",
    skills: [
      { name: "Node.js", level: "Advanced", experience: "1+ years" },
      { name: "Express.js", level: "Advanced", experience: "1+ years" }
    ],
  },
  {
    category: "Databases",
    icon: "🗃️",
    skills: [
      { name: "MongoDB", level: "Advanced", experience: "1+ years" },
      { name: "MySQL", level: "Intermediate", experience: "1+ years" },
      { name: "PostgreSQL", level: "Intermediate", experience: "1+ years" }
    ],
  },
  {
    category: "AI / ML / Others",
    icon: "🤖",
    skills: [
      { name: "Machine Learning", level: "Advanced", experience: "1+ years" },
      { name: "NLP", level: "Intermediate", experience: "1+ years" },
      { name: "DSA", level: "Advanced", experience: "2+ years" },
      { name: "Ubuntu", level: "Advanced", experience: "1+ years" },
      { name: "Windows Server 2019", level: "Intermediate", experience: "1+ years" }
    ],
  }
];

function SkillBadge({ level }) {
  const levelColors = {
    Expert: "#22c55e",
    Advanced: "#2563eb",
    Intermediate: "#d97706",
    Beginner: "#64748b",
  };
  return (
    <span
      className={`skill-badge ${level.toLowerCase()}`}
      style={{ background: levelColors[level] || "#64748b" }}
    >
      {level}
    </span>
  );
}

function App() {
  return (
    <div className="app">
      {/* Hero Section */}
      <motion.section
        className="hero"
        variants={heroVariant}
        initial="hidden"
        animate="visible"
      >
        <h1 id="Logo">CCP</h1>
        <h1>Chinmaya Chidananda Patra</h1>
        <p>Full-Stack Developer | AI/ML Enthusiast</p>
        <a href="#projects" className="btn">
          View My Work
        </a>
        <a
          href="/Chinmaya_Chidananda_Patra-Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
          style={{ marginTop: "1rem" }}
        >
          Download Resume
        </a>
      </motion.section>

      {/* About Section */}
      <motion.section
        className="about"
        variants={fadeInVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        id="about"
      >
        <h2>About Me</h2>
        <p>
          Results-driven Computer Science Engineering graduate with a specialization in Artificial Intelligence and Machine Learning. <br />
          Skilled in frontend and backend web development, working with Ubuntu environments and databases such as MySQL and PostgreSQL. Strong in Python, Java, React.js, Node.js, Express.js, and frameworks for machine learning and NLP. Eager to deliver impactful IT solutions through clean code and creative problem-solving.
        </p>
      </motion.section>

      {/* Projects Section */}
      <motion.section
        className="projects"
        id="projects"
      >
        <h2>Projects</h2>
        <div className="project-list">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              className="project-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.3 }}
              viewport={{ once: true }}
            >
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p>
                <b>Tech:</b> {project.tech}
              </p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-small"
              >
                View Code
              </a>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Skills Section */}
      <motion.section
        className="skills-section"
        variants={fadeInVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        id="skills"
      >
        <h2>Skills</h2>
        {skillsData.map((cat, idx) => (
          <div className="skills-category-card" key={cat.category}>
            <div className="skills-category-title">
              <span className="category-icon">{cat.icon}</span>
              <span>{cat.category}</span>
              <span className="skills-count">{cat.skills.length} skills</span>
            </div>
            <div className="skills-list">
              {cat.skills.map((sk, skidx) => (
                <div key={skidx} className="skill-card">
                  <div className="skill-name-row">
                    <span className="skill-name">{sk.name}</span>
                    <SkillBadge level={sk.level} />
                  </div>
                  <div className="skill-experience">↳ {sk.experience}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </motion.section>

      {/* Experience Section */}
      <motion.section
        className="experience"
        variants={fadeInVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        id="experience"
      >
        <h2>Experience</h2>
        <div className="timeline">
          <div className="timeline-item">
            <h3>FullStack Intern - WebStack Academy (June 2024 – Aug 2024)</h3>
            <ul>
              <li>
                Developed a full-stack Restaurant Management System web application using React.js for the frontend and Node.js/Express.js for the backend.
              </li>
              <li>
                Implemented user authentication, order management, and menu update features for efficient restaurant operations.
              </li>
              <li>
                Used MongoDB for efficient data storage and retrieval of menus, orders, and customer details.
              </li>
              <li>
                Applied full-stack development principles, integrating all parts for seamless project delivery.
              </li>
            </ul>
          </div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        className="contact"
        variants={fadeInVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        id="contact"
      >
        <h2>Contact Me</h2>
        <p>
          Email:{" "}
          <a href="mailto:patrachinmaya1224@gmail.com">
            patrachinmaya1224@gmail.com
          </a>
        </p>
        <p>Phone: +91 7684011447</p>
        <p>
          LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/chinmaya-chidananda-patra-049055365"
            target="_blank"
            rel="noopener noreferrer"
          >
            linkedin.com/in/chinmaya-chidananda-patra-049055365
          </a>
        </p>
        <p>
          GitHub:{" "}
          <a
            href="https://github.com/chirag-357"
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/chirag-357
          </a>
        </p>
      </motion.section>
    </div>
  );
}

export default App;
