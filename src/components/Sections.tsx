'use client';

import { useEffect, useRef } from 'react';
import Experience from '@/three/core/Experience';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const projects = [
  {
    id: 0,
    title: 'Event Hub',
    description: 'Event Hub – Smart College Event Management is a web-based system that simplifies college event creation, registration, and management. It allows organizers to manage events efficiently while enabling students to view, register, and receive updates through a single platform, reducing manual coordination and improving communication.',
    
  },
  {
    id: 1,
    title: 'E-learning Platform',
    description: 'EduVerse – Interactive Front is an e-learning platform designed to deliver engaging and interactive online education. It provides a user-friendly interface for accessing learning content, supporting features such as structured courses, interactive modules, and responsive design to enhance the learner experience. The platform focuses on improving accessibility, usability, and digital learning engagement through modern web technologies.',
              
  },
  {
    id: 2,
    title: 'Sentiment Analysis',
    description: 'Sentiment Analysis of Indian Scriptures: A Case Study of the Bhagavad Gita is a data-driven project that applies Natural Language Processing (NLP) techniques to analyze the emotional and philosophical tone of verses from the Bhagavad Gita. The study involves text preprocessing, sentiment classification, and analytical interpretation to identify patterns of positivity, neutrality, and intensity across chapters. This project demonstrates the application of machine learning/NLP methods to classical Indian texts, combining computational analysis with cultural and literary insights.',
              
  },
  {
    id: 3,
    title: 'Farmer-connect',
    description: '🚜💡 Empowering Farmers Through Technology: Meet Farmer Connect ! Proud to share the launch of our innovative mobile application – Farmer Connect, designed to revolutionize how farmers access markets and sell their produce. In many rural areas, farmers face exploitation due to intermediaries and lack real-time pricing or logistics support. Our solution? A Direct Market Access (DMA) platform that connects farmers directly with consumers, retailers, and wholesalers — ensuring better prices, fair trade, and improved livelihoods.',
              
  },
  {
    id: 4,
    title: 'Grocery Delivery Android Application',
    description: 'A Grocery Delivery Android Application is a mobile-based solution designed to simplify online grocery shopping and doorstep delivery. The application allows users to browse grocery products by category, view product details, add items to a cart, and place orders through a secure checkout process. It supports user authentication, order tracking, and real-time status updates, while enabling admins to manage products, inventory, and orders through a backend system. The app improves convenience, reduces in-store dependency, and provides a scalable digital platform for efficient grocery ordering and delivery management.',
              
  },
];

const skills = [
  'Systems Thinking',
  'Performance',
  'Architecture',
  'Optimization',
  'Engineering',
  'Problem Solving',
  'Code Quality',
  'User Experience',
];

export default function Sections() {
  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let experience: Experience | null = null;
    try {
      experience = Experience.getInstance();
    } catch (e) {
      // Experience not initialized yet
      return;
    }

    const world = experience.world;
    if (!world) return;

    // Ensure initial HERO state is set
    experience.emit('sectionChange', 'HERO');

    // Setup scroll triggers
    const sections = [
      { ref: heroRef, state: 'HERO' },
      { ref: aboutRef, state: 'ABOUT' },
      { ref: projectsRef, state: 'PROJECTS' },
      { ref: skillsRef, state: 'SKILLS' },
      { ref: contactRef, state: 'CONTACT' },
    ];

    sections.forEach(({ ref, state }) => {
      if (!ref.current) return;

      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => {
          experience.emit('sectionChange', state);
        },
        onEnterBack: () => {
          experience.emit('sectionChange', state);
        },
      });
    });

    // Animate elements on scroll
    gsap.utils.toArray('.project-card').forEach((card: any, i: number) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: i * 0.1,
          scrollTrigger: {
            trigger: card,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    });

    gsap.utils.toArray('.skill-item').forEach((skill: any, i: number) => {
      gsap.fromTo(
        skill,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          delay: i * 0.05,
          scrollTrigger: {
            trigger: skill,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    });

    // Wait for world to be ready
    const setupInteractions = () => {
      if (!world) {
        setTimeout(setupInteractions, 100);
        return;
      }

      // Project hover interactions
      const projectCards = document.querySelectorAll('.project-card');
      projectCards.forEach((card, index) => {
        card.addEventListener('mouseenter', () => {
          if (world) {
            world.projects.highlightSegment(index);
          }
        });

        card.addEventListener('mouseleave', () => {
          if (world) {
            world.projects.clearHighlight();
          }
        });
      });

      // Skills hover interactions
      const skillItems = document.querySelectorAll('.skill-item');
      skillItems.forEach((item, index) => {
        item.addEventListener('mouseenter', () => {
          if (world) {
            world.skills.highlightNode(index % world.skills.nodes.length);
          }
        });

        item.addEventListener('mouseleave', () => {
          if (world) {
            world.skills.clearHighlight();
          }
        });
      });
    };

    setupInteractions();

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="content">
      {/* Hero Section */}
      <section ref={heroRef} className="section hero-section">
        <h1 className="hero-name">Pritiprasanna Nayak</h1>
        <p className="hero-role">Software Engineer</p>
      </section>

      {/* About Section */}
      <section ref={aboutRef} className="section about-section">
        <p className="about-text">
          I am a Full Stack Developer with hands-on experience building and
              deploying web applications using the MERN stack and other
              technologies. My work focuses on writing clean, maintainable code
              and translating requirements into reliable, production-ready
              solutions. I have developed projects involving RESTful APIs,
              authentication, database design, and responsive user interfaces. I
              am comfortable working across the frontend and backend, debugging
              issues efficiently, and collaborating using Git-based workflows.

        </p>
        <p className="about-text">
          Currently, I am strengthening my skills in scalable application
              design, performance optimization, and real-world system patterns.
              I am seeking opportunities where I can contribute immediately,
              learn from experienced engineers, and grow within a professional
              development environment.
        </p>
      </section>

      {/* Projects Section */}
      <section ref={projectsRef} className="section projects-section">
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section ref={skillsRef} className="section skills-section">
        <div>
          {skills.map((skill, index) => (
            <span key={index} className="skill-item">
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} className="section contact-section">
        <a href="mailto:your.email@example.com" className="contact-button">
          Get in Touch
        </a>
      </section>
    </div>
  );
}
