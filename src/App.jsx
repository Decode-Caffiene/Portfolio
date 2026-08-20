import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  Code2,
  Database,
  GitBranch,
  Menu,
  Mail,
  MapPin,
  Server,
  Wrench,
  X,
} from "lucide-react";
import { TypeAnimation } from "react-type-animation";
import heroImage from "./assets/ishan.png";
import groceryImg from "./assets/grocery.png";
import taskyImg from "./assets/tasky.png";
import resumeImg from "./assets/resume.png";
import workflowImg from "./assets/worflow.png";
import yatrigoImg from "./assets/Yatrigo.png";
import "./App.css";

/* ─── IMAGE MODAL COMPONENT ─────────────────────────────────────────── */
const ImageModal = ({ image, onClose }) => {
  if (!image) return null;

  return (
    <div className="image-modal-overlay" onClick={onClose}>
      <div className="image-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="image-modal-close" onClick={onClose}>
          <X size={28} />
        </button>
        <img src={image} alt="Project preview" className="image-modal-img" />
      </div>
    </div>
  );
};

/* ─── LOADER COMPONENT ─────────────────────────────────────────── */
const Loader = ({ isLoading }) => {
  return (
    <div className={`loader-overlay ${isLoading ? "" : "hidden"}`}>
      <div className="loader-content">
        <svg viewBox="0 0 200 300" className="loader-svg">
          {/* Crescent Moon */}
          <path
            d="M 100 30 C 85 30 75 40 75 55 C 75 70 85 80 100 80 C 90 80 82 72 82 60 C 82 48 90 40 100 40 Z"
            className="loader-element moon"
            fill="currentColor"
          />

          {/* Vertical line (stem) */}
          <line
            x1="100"
            y1="90"
            x2="100"
            y2="200"
            className="loader-element stem"
            strokeWidth="8"
          />

          {/* Leaf/Curve on right */}
          <path
            d="M 100 130 Q 130 140 135 170 Q 140 190 120 200"
            className="loader-element leaf"
            strokeWidth="8"
          />

          {/* Base line */}
          <line
            x1="70"
            y1="210"
            x2="130"
            y2="210"
            className="loader-element base"
            strokeWidth="8"
          />
        </svg>
        <p className="loader-text">Building...</p>
      </div>
    </div>
  );
};

/* ─── Inline LinkedIn SVG ─────────────────────────────────────────── */
const LinkedInIcon = ({ size = 18, className }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

/* ─── Inline Facebook SVG ─────────────────────────────────────────── */
const FacebookIcon = ({ size = 18, className }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

/* ─── Inline Instagram SVG ─────────────────────────────────────────── */
const InstagramIcon = ({ size = 18, className }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <circle cx="17.5" cy="6.5" r="1.5" />
  </svg>
);

/* ─── SOCIAL LINKS ─────────────────────────────────────────── */
const socialLinks = {
  facebook: "https://www.facebook.com/ishan.awasthi.353",
  github: "https://github.com/Decode-Caffiene",
  linkedin: "https://www.linkedin.com/in/ishan-awasthi-82a3203a3/",
  instagram: "https://www.instagram.com/ishan_awasthi042/",
};

const webDeveloperSkills = [
  "React",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "Bootstrap",
  "Node.js",
  "Express",
  "MongoDB",
  "MySQL",
  "RESTful APIs",
  "GraphQL",
  "Git & GitHub",
  "Docker",

  "Redux",

  "Vite",

  "Responsive Design",
  "Web Performance",

  "Agile",
];

const projects = [
  {
    title: "Yatrigo",
    description:
      "An AI Travel Planner that generates personalized travel itineraries based on user preferences and interests and communicate with people around the world.",
    stack: "Mongodb,Express,Nodejs, Python, NextJS",
    live_link:
      "https://yatrigo-an-ai-travel-planner-production-59fd.up.railway.app/login",
    link: "https://github.com/Decode-Caffiene/Yatrigo--An-AI-travel-planner-",
    image: yatrigoImg,
  },

  {
    title: "Workflow360",
    description: "Hybrid employment and freelancer management system",
    stack: "MERN Stack",
    link: "https://github.com/Decode-Caffiene/Workflow360",
    image: workflowImg,
  },
  {
    title: "TaskManagerTools",
    description:
      "Task Manager Tools for efficient task management and organization",
    stack: "MERN Stack",
    link: "https://github.com/Decode-Caffiene/TaskManagerTools",
    image: taskyImg,
  },
  {
    title: "Resume Builder",
    description:
      "A powerful resume builder application to create professional resumes",
    stack: "MERN Stack",
    link: "https://github.com/Decode-Caffiene/Resume-Builder",
    image: resumeImg,
  },

  {
    title: "Grocery Management System",
    description:
      "Complete grocery management system for inventory and sales tracking",
    stack: "MERN Stack",
    link: "https://github.com/Decode-Caffiene/Grocery-management-system",
    image: groceryImg,
  },
];

/* ─── MAIN COMPONENT ─────────────────────────────────────────── */
export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onMouse = (e) => setCursorPos({ x: e.clientX, y: e.clientY });

    window.addEventListener("mousemove", onMouse);
    return () => window.removeEventListener("mousemove", onMouse);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, message } = formData;
    const phoneNumber = "9179808243629"; // Nepal country code +977

    const whatsappMessage = `Hi! I received a message from your portfolio:\n\n*Name:* ${name}\n*Email:* ${email}\n\n*Message:*\n${message}`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank");
    setFormData({ name: "", email: "", message: "" });
  };

  const navItems = ["Home", "Skills", "Projects", "Contact"];

  return (
    <>
      <Loader isLoading={isLoading} />
      <ImageModal
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
      />

      {/* Cursor */}
      <div
        className="cursor-glow"
        style={{ left: cursorPos.x, top: cursorPos.y }}
      />

      {/* NAV */}
      <nav className={`nav-bar${scrolled ? " scrolled" : ""}`}>
        <div className="nav-inner">
          <a href="#home" className="nav-logo">
            Shrey Awasthi
          </a>

          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`}>{item}</a>
              </li>
            ))}
          </ul>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="nav-resume-btn"
          >
            Resume
          </a>

          <button
            type="button"
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="nav-mobile-menu">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <h1>
              <TypeAnimation
                sequence={[
                  "Hi, I'm Shrey Awasthi",
                  1000,
                  "नमस्ते, म श्रेय अवस्थी हूँ",
                  1000,
                  "Hola, soy Shrey Awasthi",
                  1000,
                  "Bonjour, je suis Shrey Awasthi",
                  1000,
                ]}
                wrapper="span"
                cursor={true}
                repeat={Infinity}
                style={{ display: "inline-block" }}
              />
            </h1>
            <p>
              Passionate Full Stack Developer specializing in the MERN stack
              with hands-on experience in building dynamic web applications.
              Skilled in developing both frontend and backend solutions to
              create seamless user experiences.
            </p>

            <div className="hero-actions">
              <a href="#contact">Let's Connect</a>
              <a href="#projects">View Work</a>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <img src={heroImage} alt="" />
          </div>
        </div>
      </section>

      <section id="skills" className="section">
        <div className="section-inner">
          <div className="section-heading">
            <span>Skills</span>
            <h2>What I build with</h2>
          </div>
        </div>

        <div className="skills-marquee">
          <div className="marquee-content">
            {webDeveloperSkills.map((skill) => (
              <div className="skill-badge" key={skill}>
                {skill}
              </div>
            ))}
            {webDeveloperSkills.map((skill) => (
              <div className="skill-badge" key={`${skill}-2`}>
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section projects-section">
        <div className="section-inner">
          <div className="section-heading">
            <span>Projects</span>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                {project.image && (
                  <div
                    className="project-image"
                    onClick={() => setSelectedImage(project.image)}
                  >
                    <img src={project.image} alt={project.title} />
                  </div>
                )}
                <div className="project-content">
                  <div>
                    <Wrench size={22} />
                    <h3>{project.title}</h3>
                  </div>
                  <p>{project.description}</p>
                  <div className="project-actions">
                    {project.live_link && (
                      <a
                        href={project.live_link}
                        target="_blank"
                        rel="noreferrer"
                        className="project-live-btn"
                      >
                        Live Project <ArrowUpRight size={16} />
                      </a>
                    )}
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="project-github-btn"
                      >
                        View on GitHub <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact-section">
        <div className="section-inner contact-grid">
          <div className="contact-copy">
            <div className="section-heading">
              <span>Contact</span>
              <h2>Let's build something</h2>
            </div>

            <div className="contact-row">
              <Mail />
              <p>awasthishrey11@gmail.com</p>
            </div>

            <div className="contact-row">
              <MapPin />
              <p>Lalitpur, Nepal</p>
            </div>

            {/* SOCIAL */}
            <div className="social-links">
              <a
                href={socialLinks.linkedin}
                aria-label="LinkedIn profile"
                target="_blank"
                rel="noreferrer"
              >
                <LinkedInIcon size={18} />
              </a>

              <a
                href={socialLinks.facebook}
                aria-label="Facebook profile"
                target="_blank"
                rel="noreferrer"
              >
                <FacebookIcon />
              </a>

              <a
                href={socialLinks.instagram}
                aria-label="Instagram profile"
                target="_blank"
                rel="noreferrer"
              >
                <InstagramIcon />
              </a>
            </div>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit}>
            <input
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Name"
              required
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Email"
              required
            />

            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Message"
              required
            />

            <button type="submit">Send</button>
          </form>
        </div>
      </section>
    </>
  );
}
