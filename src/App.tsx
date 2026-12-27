import React, { useState, useEffect } from 'react';
import { Linkedin, Github, ScrollText} from 'lucide-react';
import emailjs from '@emailjs/browser';

import './App.css';

import backgroundImage from './components/images/USC-Village.jpeg';
import publicn from './components/images/publications.png';

import githubLogo from './components/images/github-logo.png';
import linkedinLogo from './components/images/linkedin-logo.png';
import locPin from './components/images/location-pin.png';

import profileImage from './components/images/rhea-profile - Copy.jpeg';
import awsLogo from './components/images/aws-logo.png';
import cLogo from './components/images/c-logo.png';
import cenecLogo from './components/images/cenec-logo.png';
import cssLogo from './components/images/css-logo.png';
import flaskLogo from './components/images/flask-logo.png';
import gitLogo from './components/images/git-logo.png';
/*import hadoopLogo from './components/images/hadoop-logo.png';*/
import htmlLogo from './components/images/html-5.png';
/*import javaLogo from './components/images/java-logo.png';*/
import javascriptLogo from './components/images/javascript-logo.png';
/*import kerasLogo from './components/images/keras-logo.png';*/
import kpitLogo from './components/images/kpit-logo.png';
import jupyterLogo from './components/images/logos-jupyter.png';
import matplotlibLogo from './components/images/matplotlib-logo.png';
import mysqlLogo from './components/images/mysql-logo.png';
import nodejsLogo from './components/images/nodejs-logo.png';
import numpyLogo from './components/images/numpy-logo.png';
import pandasLogo from './components/images/pandas-logo.png';
/*import pysparkLogo from './components/images/pyspark-logo.png';*/
import pythonLogo from './components/images/python-logo.png';
import pytorchLogo from './components/images/pytorch-logo.png';

import rheaAbout from './components/images/Linkedin-Profile-Picture - Copy.png';
import reactLogo from './components/images/react-logo.png';
import scikitLogo from './components/images/scikitlearn-logo.png';
import streamlitLogo from './components/images/streamlit-logo.png';
/*import tableauLogo from './components/images/tableau-logo.png';
import tensorflowLogo from './components/images/tensorflow-logo.png';
import vscodeLogo from './components/images/vscode.png';*/
import dockerLogo from './components/images/docker-logo.png';
import fastapiLogo from './components/images/fastapi-logo.png';
import kafkaLogo from './components/images/kafka-logo.png';

import WavingHandGif from './components/gifs/waving.gif';
import capstone from './components/images/capstone.png';
/*import wordle from './components/images/wordle.png';*/
import grids from './components/images/GRIDS-output.png';
/*import movierec from './components/images/movie-recommendation.png';*/
import streamora from './components/images/streamora-thumbnail.png';
import storeops from './components/images/agentic-capstone-thumbnail.png';
import assistant from './components/images/agentic-hw3-thumbnail.png';
import multiagent from './components/images/agentic-hw2-thumbnail.png';
import mcpagent from './components/images/agentic-hw1-thumbnail.png';
import redisLogo from './components/images/redis-logo.png';
import typescriptLogo from './components/images/typescript-logo.png';
import langchainLogo from './components/images/langchain-logo.png';
import huggingfaceLogo from './components/images/huggingface-logo.png';
import gcpLogo from './components/images/google-cloud-logo.png';

const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;
const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [formData, setFormData] = useState({
    from_name: '',
    reply_to: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);

  useEffect(() => {
    // Initialize EmailJS with your public key from environment variable
    if (publicKey) {
      emailjs.init(publicKey);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'publication', 'resume','contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResumeDownload = (variant: 'aillm' | 'ai' | 'swe' | 'fde') => {
  const files = {
    aillm: { href: '/resume/Rhea_Pandita_AI_Agents.pdf', name: 'Rhea_Pandita_AI_Agents.pdf' },
    ai:  { href: '/resume/Rhea_Pandita_Resume_AI.pdf',  name: 'Rhea_Pandita_Resume_AI.pdf' },
    swe: { href: '/resume/Rhea_Pandita_Resume_SWE.pdf', name: 'Rhea_Pandita_Resume_SWE.pdf' },
    fde: { href: '/resume/Rhea_Pandita_Resume_FDE.pdf', name: 'Rhea_Pandita_Resume_FDE.pdf' },
  };
  const link = document.createElement('a');
  link.href = files[variant].href;
  link.download = files[variant].name;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async () => {
    if (!serviceId || !templateId || !publicKey) {
      console.error('EmailJS configuration is missing');
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const result = await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.from_name,
          email: formData.reply_to,
          message: formData.message,
          to_name: 'Rhea Pandita'
        },
        publicKey
      );
      
      console.log('SUCCESS!', result.text);
      setSubmitStatus('success');
      // Reset form
      setFormData({
        from_name: '',
        reply_to: '',
        message: ''
      });
    } catch (error) {
      console.log('FAILED...', error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const skills = [
    { name: 'Python', url: 'https://www.python.org', icon: pythonLogo },
  { name: 'C', url: 'https://en.wikipedia.org/wiki/C_(programming_language)', icon: cLogo },
  { name: 'JavaScript', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', icon: javascriptLogo },
  { name: 'HTML', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML', icon: htmlLogo },
  { name: 'CSS', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS', icon: cssLogo },
  { name: 'MySQL', url: 'https://www.mysql.com', icon: mysqlLogo },
  { name: 'React', url: 'https://react.dev', icon: reactLogo },
  { name: 'Node.js', url: 'https://nodejs.org', icon: nodejsLogo },
  { name: 'FastAPI', url: 'https://fastapi.tiangolo.com', icon: fastapiLogo },
  { name: 'Flask', url: 'https://flask.palletsprojects.com', icon: flaskLogo },
  { name: 'Docker', url: 'https://www.docker.com', icon: dockerLogo },
  { name: 'Kafka', url: 'https://kafka.apache.org', icon: kafkaLogo },
  { name: 'AWS', url: 'https://aws.amazon.com', icon: awsLogo },
  { name: 'Git', url: 'https://git-scm.com', icon: gitLogo },
  { name: 'PyTorch', url: 'https://pytorch.org', icon: pytorchLogo },
  { name: 'Scikit-learn', url: 'https://scikit-learn.org', icon: scikitLogo },
  { name: 'Numpy', url: 'https://numpy.org', icon: numpyLogo },
  { name: 'Pandas', url: 'https://pandas.pydata.org', icon: pandasLogo },
  { name: 'Matplotlib', url: 'https://matplotlib.org', icon: matplotlibLogo },
  { name: 'Streamlit', url: 'https://streamlit.io', icon: streamlitLogo },
  { name: 'Jupyter Notebook', url: 'https://jupyter.org', icon: jupyterLogo },
  { name: 'LangChain', url: 'https://www.langchain.com', icon: langchainLogo },
  { name: 'TypeScript', url: 'https://www.typescriptlang.org', icon: typescriptLogo },
  { name: 'Redis', url: 'https://redis.io', icon: redisLogo },
  { name: 'Google Cloud', url: 'https://cloud.google.com', icon: gcpLogo },
  { name: 'HuggingFace', url: 'https://huggingface.co', icon: huggingfaceLogo },
    /*{ name: 'VSCode', url: 'https://code.visualstudio.com', icon: vscodeLogo },*/
    /*{ name: 'PySpark', url: 'https://spark.apache.org/docs/latest/api/python/', icon: pysparkLogo },*/
    /*{ name: 'Hadoop', url: 'https://hadoop.apache.org', icon: hadoopLogo },*/
    /*{ name: 'Tableau', url: 'https://www.tableau.com', icon: tableauLogo },*/
    /*{ name: 'Tensorflow', url: 'https://www.tensorflow.org', icon: tensorflowLogo },*/
    /*{ name: 'Keras', url: 'https://keras.io', icon: kerasLogo },*/
    /*{ name: 'Java', url: 'https://www.java.com', icon: javaLogo },*/

  ];

  type TechItem = { name: string; logo: string };

  type Project = {
  title: string;
  description: string;
  image: string;
  github?: string;
  demo?: string;
  demoVideo?: string;
  originalRepo?: string;
  accessNote?: string;
  techStack?: TechItem[];
};

  const projects: Project[] = [
        {
      title: 'Multi-Agent AI Store Operations Manager',
      description: 'A team of five AI agents (general manager, strategy, merchandising, procurement and finance) that ran an online store for a full simulated year on an open-source e-commerce benchmark, growing ¥100,000 to ¥800,416 (8.00×) with no bankruptcy at about $1.84 of cloud cost. Agents communicate over signed A2A messages, a single controlled executor is the only component that can act, and risky moves pause for human approval. I built restart-safe SQLite memory (changed 2/2 decisions after a restart, 20/20 runs isolated, 14 repeat purchases from failed suppliers refused), agentic policy retrieval with citations (83–92% held-out section accuracy vs a 67% baseline, 747 cited lookups), and a local/cloud router that keeps finance on-device (100% exact vs 20% in the cloud, 0 of 51 cloud payloads leaking secrets). I also red-teamed the live system with 5 attack types in 8 setups, exposing a forged-approval gap (3 of 5 accepted) that was fixed to 0 of 5. Built with Aniruth Sundararajan, who built the agent team, self-correcting planning, human approval and execution guardrails.',
      image: storeops,
      demoVideo: 'https://youtu.be/9CtukEX96ZI',
      accessNote: 'Source code available to employers on request: rheasuneelpandita@gmail.com',
      techStack: [
        { name: 'Python', logo: pythonLogo },
        { name: 'LangGraph / LangChain', logo: langchainLogo },
        { name: 'FastAPI', logo: fastapiLogo },
      ]
    },
    {
    title: 'Multi-Agent Immigration Policy Assistant',
    description: 'A LangGraph supervisor routing research, data and summary agents over a Chroma index of 17 official U.S. government sources and 231K rows of USCIS H-1B data, with live web search via Tavily MCP. A cost-aware router sends 76% of LLM calls to Gemini Flash and complex reasoning to GPT-5.4, with traced fallback when a provider fails. Scored 0.95 faithfulness and 0.84–0.89 context precision on RAGAS across 24 reference-checked questions, at $0.003 per simple query. Caught a regulation that corpus-only answers presented as current but a court had blocked, and found that recency prompting had made the error worse.',
    image: multiagent,
    demoVideo: 'https://youtu.be/OBH2qOUX_tk',
    accessNote: 'Source code available to employers on request: rheasuneelpandita@gmail.com',
    techStack: [
      { name: 'Python', logo: pythonLogo },
      { name: 'LangGraph / LangChain', logo: langchainLogo },
      { name: 'FastAPI', logo: fastapiLogo },
      { name: 'Docker', logo: dockerLogo },
      { name: 'Google Cloud', logo: gcpLogo },
    ]
    },
      {
      title: 'Personal AI Assistant: Hybrid Cloud/Local LLM Agent',
      description: 'A proactive assistant on Hermes Agent, deployed as a long-running Google Cloud Run instance and used through Telegram: scheduled morning briefings and evening recaps, meeting and email alerts, and calendar, email, web-research and weather tools. A task-aware router sends simple and private requests to Gemma 4 on my laptop GPU (Ollama, reached privately over Tailscale) and reasoning-heavy work to GPT-4.1-mini, 2–3× faster at $0 for simple tasks and about $0.003 per cloud request, under a daily cloud-token cap. Private requests are held rather than rerouted when the local model is offline. Every email send needs approval in Telegram and replies are limited to an allowlist; 3 of 3 prompt-injection attacks were blocked. Ran 48 hours continuously with 0 crashes across 15 planned restarts, restoring memory from Cloud Storage snapshots taken every 10 minutes. Covered by 58 offline tests.',
      image: assistant,
      demoVideo: 'https://youtu.be/wBWyljnSYpQ',
      accessNote: 'Source code available to employers on request: rheasuneelpandita@gmail.com',
      techStack: [
        { name: 'Python', logo: pythonLogo },
        { name: 'Docker', logo: dockerLogo },
        { name: 'Google Cloud', logo: gcpLogo },
      ]
    },
    {
      title: 'Streamora: AI-Powered Streaming Recommendation System',
      description: 'A full-stack AI-powered streaming recommendation platform built with transformer-based sequential models, multi-profile accounts, and real-time Watch Together sessions.',
      image: streamora,
      github: 'https://github.com/RP-1106/Streamora-Recommendation-System',
      demoVideo: 'https://youtu.be/6JtSAc9Zq68',

      techStack: [
        { name: 'Python', logo: pythonLogo },
        { name: 'React', logo: reactLogo },
        { name: 'Docker', logo: dockerLogo },
        { name: 'FastAPI', logo: fastapiLogo },
        { name: 'Kafka', logo: kafkaLogo },
        { name: 'Numpy', logo: numpyLogo },
        { name: 'Pandas', logo: pandasLogo },
        { name: 'PyTorch', logo: pytorchLogo },
        { name: 'scikit-learn', logo: scikitLogo },
      ]
    },
    {
      title: 'AI-Assisted Personal Finance Management System',
      description: 'Deployed a privacy-focused RAG-based financial management tool on Streamlit Cloud. Migrated vector retrieval from ChromaDB to FAISS with LLaMA-3.3-70B, reducing response latency 98% (60s → 0.57s). Expanded knowledge base to 379 entries; achieved faithfulness 0.95 and semantic similarity 0.73 on evaluation.',
      image: capstone,
      github: 'https://github.com/RP-1106/capstone-project',
      demo: 'https://paisavault-capstone-project.streamlit.app',
      originalRepo: 'https://github.com/shrutishrinivasan/capstone-project',
      techStack: [
        { name: 'Python', logo: pythonLogo },
        { name: 'Streamlit', logo: streamlitLogo },
        { name: 'MySQL', logo: mysqlLogo },
        { name: 'Numpy', logo: numpyLogo },
        { name: 'Pandas', logo: pandasLogo },
        { name: 'PyTorch', logo: pytorchLogo },
        { name: 'scikit-learn', logo: scikitLogo },
      ]
    },
    {
      title: 'ICU Respiratory Deterioration Prediction',
      description: 'A leakage-safe landmark prediction framework on MIMIC-IV (91K ICU stays, 35.5M lab records) forecasting new advanced respiratory support at 3/6/12h horizons. Identified an outcome-dependent data cutoff that made window length a proxy for the label, then rebuilt the pipeline honestly — test AUROC 0.83/0.77/0.72, AUPRC 2.4–3.6× chance.',
      image: grids,
      github: 'https://github.com/RP-1106/ICU-MM-Deterioration',   
      originalRepo: 'https://github.com/ayushdeo/ICU-MM',
      techStack: [
        { name: 'Python', logo: pythonLogo },
        { name: 'PyTorch', logo: pytorchLogo },
        { name: 'Numpy', logo: numpyLogo },
        { name: 'Pandas', logo: pandasLogo },
        { name: 'scikit-learn', logo: scikitLogo },
      ]
    },
    {
      title: 'Tool-Using MCP Agent Service',
      description: 'A LangGraph ReAct agent on Cloud Run reaching three MCP servers (filesystem over stdio, Tavily and GitHub over streamable HTTP) with per-server tool allowlists (17 of 41 tools exposed), bounded timeouts and retries, and a guard that classifies every failure mode and hands it back to the model as a readable error. When a server is down, the agent falls back to the remaining tools. Covered by 18 offline tests including a purpose-built fault-injection server that crashes mid-call, disappears after discovery and returns schema-breaking results.',
      image: mcpagent,
      demoVideo: 'https://youtu.be/ro8vBPjgdzM',
      accessNote: 'Source code available to employers on request: rheasuneelpandita@gmail.com',
      techStack: [
        { name: 'Python', logo: pythonLogo },
        { name: 'LangGraph / LangChain', logo: langchainLogo },
        { name: 'FastAPI', logo: fastapiLogo },
        { name: 'Docker', logo: dockerLogo },
        { name: 'Google Cloud', logo: gcpLogo },
      ]
    },
    /*
     {
      title: 'Engagement-Aware Movie Recommendation System',
      description: 'Leverage content similarity, user engagement patterns and contextual embeddings to improve sequential movie recommendations and maximize sustained interaction',
      image: movierec,
      github: 'https://github.com/RP-1106/ML-Project-Movie-Recommendation',
      techStack: [
        { name: 'Python', logo: pythonLogo },
        { name: 'Numpy', logo: numpyLogo },
        { name: 'Pandas', logo: pandasLogo },
        { name: 'PyTorch', logo: pytorchLogo },
        { name: 'scikit-learn', logo: scikitLogo },
      ]
    },
    */
    /*{
      title: 'ICU Deterioration Prediction System',
      description: 'An interpretable multimodal ML system for early ICU respiratory failure prediction, combining clinical notes, lab trends, and chest X-ray embeddings across 91K patient stays.',
      image: grids,
      github: 'https://github.com/ayushdeo/ICU-MM',
      techStack: [
        { name: 'Python', logo: pythonLogo },
        { name: 'Streamlit', logo: streamlitLogo },
        { name: 'Numpy', logo: numpyLogo },
        { name: 'Pandas', logo: pandasLogo },
        { name: 'PyTorch', logo: pytorchLogo },
        { name: 'scikit-learn', logo: scikitLogo },
      ]
    }*/
    /*,
    {
      title: 'Wordle with Hints',
      description: 'This project is inspired by two games - Wordle and Pimantle. The user must guess the word within 7 tries with 3 hints. We used word and sentence embeddings to create associations between words, their meanings and other words for the hints. NOTE: I am working on updating this codebase.' ,
      image: wordle,
      github: 'https://github.com/RP-1106/NLP-Wordle-Code',
      techStack: [
        { name: 'Python', logo: pythonLogo },
        { name: 'Streamlit', logo: streamlitLogo },
        { name: 'Numpy', logo: numpyLogo },
        { name: 'Pandas', logo: pandasLogo },
        { name: 'scikit-learn', logo: scikitLogo }
      ]
    }
      */
  ];

  const heroStyle = {
    backgroundImage: `url(${backgroundImage})`
  };

  type Experience = {
  role: string;
  company: string;
  logo: string;
  startDate: string;
  endDate: string;
  bullets: string[];
  link?: string;
};

  const experiences: Experience[] = [
    {
      role: 'Graduate Research Assistant',
      company: 'USC Center for the Neuroscience of Embodied Cognition (CeNEC, A-Z Lab)',
      logo: cenecLogo,
      startDate: 'Aug 2025',
      endDate: 'Present',
      bullets: [
        'Built a rate-limited LLM inference pipeline (deque-based scheduler + retry/backoff) enabling reliable batch evaluation across GPT-OSS-120B, Claude-Opus-4.x, LLaMA-3.3-70B, and Qwen-32B.',
        'Architected a modular evaluation framework (prompt orchestration, API parsing, structured logging), achieving 98% output extraction across 158 annotated multimodal samples.',
        'Developed automated logging system (Python, Pandas) tracking per-sample outputs and aggregate metrics for reproducible cross-model benchmarking at scale',
      ],
      link: 'https://dornsife.usc.edu/cenec/content/'
    },
    {
      role: 'Machine Learning Intern',
      company: 'KPIT Technologies',
      logo: kpitLogo,
      startDate: 'June 2024',
      endDate: 'Aug 2024',
      bullets: [
        'Engineered a Python-based CAD processing pipeline to parse IGES/STEP files and extract structured geometry for automated backend modification of 3D designs.',
        'Built geometric reconstruction algorithms mapping 2D shapes to 3D counterparts, enabling scalable CAD parameter editing across multiple files.',
      ]
    },
    {
      role: 'Machine Learning Intern',
      company: 'KPIT Technologies',
      logo: kpitLogo,
      startDate: 'May 2023',
      endDate: 'Aug 2023',
      bullets: [
        'Co-authored and presented a paper titled "Accelerating Automotive Design".',
        'Built a text-to-image generation system using Stable Diffusion v1-4 (HuggingFace Diffusers), leveraging CLIP text encoder, latent U-Net, and VAE to generate automotive design concepts from natural language prompts.',
        'Developed an image-to-3D pipeline using GLPN (vinvino02/glpn-nyu) (monocular depth estimation) and Open3D (Poisson reconstruction) to output .obj meshes for rapid prototyping.',
      ]
    }
  ];

  const publication = [
    {
      image: publicn,
      Paper: 'Accelerating Automotive Design: Harnessing AI Models for Efficient 3D Design and Development of Automobile Systems and Subsystems',
      Authors: 'Tirupathi Rao Althi, Vikram Kothamachu, Rhea Pandita',
      Conference: '2023 IEEE International Transportation Electrification Conference (ITEC-India), Chennai, India, 2023',
      Link: 'https://ieeexplore.ieee.org/document/10471378',
    }
  ];

  return (
    <div className="portfolio">
      <nav className="navbar">
        <div className="nav-container">
          <div className="social-links">
            <a href="https://www.linkedin.com/in/rhea-pandita/" target="_blank" rel="noopener noreferrer" className="social-icon">
              <Linkedin size={24} />
            </a>
            <a href="https://github.com/RP-1106/" target="_blank" rel="noopener noreferrer" className="social-icon">
              <Github size={24} />
            </a>
          </div>
          
          <div className="nav-links">
            {['home', 'about', 'skills', 'projects', 'experience', 'publication','contact'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`nav-link ${activeSection === section ? 'active' : ''}`}
              >
                {section}
              </button>
            ))}
            <button onClick={() => handleResumeDownload('aillm')} className="nav-link">
              resume (AI-Agents)
            </button>
            <button onClick={() => handleResumeDownload('ai')} className="nav-link">
              resume (AI/ML)
            </button>
            <button onClick={() => handleResumeDownload('swe')} className="nav-link">
              resume (SWE)
            </button>
            <button onClick={() => handleResumeDownload('fde')} className="nav-link">
              resume (FDE)
            </button>
          </div>
        </div>
      </nav>

      <section id="home" className="section hero-section hero-with-background" style={heroStyle}>
        <div className="hero-content">
          <div className="profile-image-container">
            <img
              src={profileImage}
              alt="Profile"
              className="profile-image"
            />
          </div>
          <h1 className="hero-name">Rhea Pandita</h1>
          <h3>MSCS @ University of Southern California | Graduate Research Assistant | LLM agents, evaluation & applied AI</h3>
          <div className="hero-quote">
            "Turning data into decisions"
          </div>
        </div>
      </section>

      <section id="about" className="section about-section">
        <div className="about-container">
          <div className="about-image-container">
            <img
              src={rheaAbout}
              alt="About"
              className="about-image"
            />
          </div>
          <div className="about-content">
            <h2 className="section-title">Hey There!<img src={WavingHandGif} alt="waving hand" className="wave-emoji" /> </h2>
            <p className="about-text">
              I'm a Master's student in Computer Science who builds AI systems that hold up in
              production: agents, retrieval pipelines and evaluation infrastructure. I care most
              about the gap between a system that demos well and one people can actually rely on,
              which usually comes down to knowing how it fails.
            </p>
            <br />
            <p className="about-text">
              As a Graduate Research Assistant at the USC CeNEC Lab, I build the inference and
              evaluation infrastructure used to benchmark frontier and open-weight models on
              causal and predictive reasoning over human-action video.
            </p>
            <br />
            <p className="about-text">
              <b>Interests:</b> <u>LLM agents, retrieval systems, model evaluation, and shipping
              AI into real workflows.</u>
            </p>
            <br />
            <p className="about-text">
              Outside of academics, I enjoy painting and traveling.
            </p>
            <br />
            <div className="education">
              <p className="about-text"><b>Education : </b></p>
              <p className="about-text"><b>MS Computer Science : University of Southern California (2025–Present)</b></p>
              <p className="about-text">B.Tech AI & Data Science : Shiv Nadar University Chennai (2021–2025)</p>
            </div >
          </div>
        </div>
      </section>

      <section id="skills" className="section skills-section">
        <div className="container">
          <h2 className="section-title center">Tech Stack</h2>
          <div className="skills-grid">
            {skills.map((skill, idx) => (
              <a
                key={idx}
                href={skill.url}
                target="_blank"
                rel="noopener noreferrer"
                className="skill-card"
              >
                <div className="skill-icon"><img src={skill.icon} alt={skill.name} className="skill-logo" /></div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="section projects-section">
        <div className="container">
          <h2 className="section-title center">Projects</h2>
          <div className="projects-grid">
            {projects.map((project, idx) => (
              <div key={idx} className="project-card">
                <img src={project.image} alt={project.title} className="project-image" />
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  
                  {project.techStack && (
                    <div className="tech-stack">
                      {project.techStack.map((tech, techIdx) => (
                        <img
                          key={techIdx}
                          src={tech.logo}
                          alt={tech.name}
                          title={tech.name}
                          className="tech-icon"
                        />
                      ))}
                    </div>
                  )}
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                        <Github size={24} />Github
                      </a>
                    )}
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link">
                        🌐 Live Demo
                      </a>
                    )}
                    {project.demoVideo && (
                      <a href={project.demoVideo} target="_blank" rel="noopener noreferrer" className="project-link">
                        ▶️ Watch Demo
                      </a>
                    )}
                    {project.originalRepo && (
                      <a href={project.originalRepo} target="_blank" rel="noopener noreferrer" className="project-link" style={{ fontSize: '0.8rem', opacity: 0.7 }}>
                        <Github size={18} />Original Repo
                      </a>
                    )}
                    {project.accessNote && (
                      <p style={{ fontSize: '0.78rem', opacity: 0.75, width: '100%', margin: '8px 0 0' }}>
                        {project.accessNote}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="section experience-section">
        <div className="container">
          <h2 className="section-title center">Experience</h2>
          <div className="experience-grid">
            {experiences.map((exp, idx) => (
              <div key={idx} className="experience-card">
                <h3 className="experience-role">{exp.role}</h3>
                <div className="experience-company">
                  <img src={exp.logo} alt={exp.company} className="company-logo" />
                  <span className="company-name">{exp.company}</span>
                </div>
                <div className="experience-dates">
                  {exp.startDate} - {exp.endDate}
                </div>
                <ul className="experience-bullets">
                  {exp.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="publication" className="section publications-section">
        <div className="container">
          <h2 className="section-title center">Publication</h2>
          <div className="publications-grid">
            {publication.map((pub, idx) => (
              <div key={idx} className="publication-card">
                <img src={pub.image} alt={pub.Paper} className="publication-image" />
                <div className="publication-content">
                  <h3 className="publication-title">{pub.Paper}</h3>
                  <p className="publication-description">{pub.Authors}</p>
                  <a href={pub.Link} target="_blank" rel="noopener noreferrer" className="publication-link"><ScrollText size={24} /><span>View Publication</span></a>
                  
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/*<section id="resume" className="section resume-section">
        <div className="container">
          <h2 className="section-title center">Resume</h2>
          <div className="resume-container">
            <div className="resume-viewer">
              <iframe
                src={resumePDF}
                title="Resume PDF"
                className="resume-pdf"
              />
            </div>
            <div className="resume-download">
              <a 
                href={resumePDF} 
                download="Rhea_Pandita_Resume.pdf"
                className="download-btn"
              >
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </section>*/}

      <section id="contact" className="section contact-section">
        <div className="container">
          <h2 className="section-title center">Contact</h2>
          <div className="contact-layout">
            <div className="contact-boxes-left">
              <div className="contact-box">
                <div className="contact-box-icon">
                  <img 
                    src={linkedinLogo} 
                    alt="LinkedIn" 
                    style={{ width: '100%', height: 'auto', maxWidth: '120px' }} 
                  />
                </div>
                <div className="contact-box-content">
                  <h3 className="contact-box-title">LinkedIn</h3>
                  <a href="https://linkedin.com/in/rhea-pandita" target="_blank" rel="noopener noreferrer" className="contact-box-link">
                    linkedin.com/in/rhea-pandita
                  </a>
                </div>
              </div>

              <div className="contact-box">
                <div className="contact-box-icon">
                  <img 
                    src={githubLogo}  
                    alt="GitHub" 
                    style={{ width: '100%', height: 'auto', maxWidth: '120px' }} 
                  />
                </div>
                <div className="contact-box-content">
                  <h3 className="contact-box-title">GitHub</h3>
                  <a href="https://github.com/RP-1106" target="_blank" rel="noopener noreferrer" className="contact-box-link">
                    github.com/RP-1106
                  </a>
                </div>
              </div>

              <div className="contact-box">
                <div className="contact-box-icon">
                  <img 
                    src={locPin} 
                    alt="Location" 
                    style={{ width: '100%', height: 'auto', maxWidth: '120px' }} 
                  />
                </div>
                <div className="contact-box-content">
                  <h3 className="contact-box-title">Location</h3>
                  <span className="contact-box-text">Los Angeles, CA</span>
                </div>
              </div>
            </div>

            <div className="contact-form-container">
              <div className="contact-form">
                <input 
                  type="text" 
                  name="from_name"
                  className="contact-input" 
                  placeholder="Your Name" 
                  value={formData.from_name}
                  onChange={handleChange}
                  required 
                />
                <input 
                  type="email" 
                  name="reply_to"
                  className="contact-input" 
                  placeholder="Your Email" 
                  value={formData.reply_to}
                  onChange={handleChange}
                  required 
                />
                <textarea 
                  name="message"
                  className="contact-textarea" 
                  placeholder="Your Message" 
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
                
                {submitStatus === 'success' && (
                  <div style={{ 
                    color: '#10b981', 
                    marginBottom: '1rem', 
                    padding: '0.75rem',
                    backgroundColor: '#d1fae5',
                    borderRadius: '0.375rem',
                    fontSize: '0.875rem',
                    textAlign: 'center'
                  }}>
                    ✓ Message sent successfully!
                  </div>
                )}
                
                {submitStatus === 'error' && (
                  <div style={{ 
                    color: '#ef4444', 
                    marginBottom: '1rem',
                    padding: '0.75rem',
                    backgroundColor: '#fee2e2',
                    borderRadius: '0.375rem',
                    fontSize: '0.875rem',
                    textAlign: 'center'
                  }}>
                    ✗ Failed to send message. Please try again.
                  </div>
                )}
                
                <button 
                  onClick={handleSubmit}
                  className="contact-submit-btn"
                  disabled={isSubmitting || !formData.from_name || !formData.reply_to || !formData.message}
                  style={{
                    opacity: (isSubmitting || !formData.from_name || !formData.reply_to || !formData.message) ? 0.6 : 1,
                    cursor: (isSubmitting || !formData.from_name || !formData.reply_to || !formData.message) ? 'not-allowed' : 'pointer'
                  }}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio; 
