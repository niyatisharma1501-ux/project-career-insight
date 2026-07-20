export interface RoadmapStage {
  title: string;
  duration: string;
  description: string;
  milestones: string[];
  focusAreas: string[];
}

export interface Course {
  title: string;
  provider: string;
  link: string;
}

export interface BookItem {
  title: string;
  author: string;
  description: string;
}

export interface Playlist {
  title: string;
  channel: string;
  url: string;
}

export interface ProjectItem {
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  techStack?: string[];
}

export interface CareerRoadmap {
  beginner: RoadmapStage;
  intermediate: RoadmapStage;
  advanced: RoadmapStage;
  requiredSkills: { name: string; level: 'Essential' | 'Core' | 'Advanced'; description: string }[];
  certifications: { name: string; provider: string; validity: string; description: string }[];
  books: BookItem[];
  freeCourses: Course[];
  paidCourses: Course[];
  youtubePlaylists: Playlist[];
  projects: ProjectItem[];
  interviewPrep: { roundName: string; strategies: string[]; sampleQuestions: string[] }[];
  resumeTips: string[];
  internshipPrep: { timeline: string; resources: string[]; strategies: string[] };
}

// Hand-crafted high fidelity roadmaps for popular careers
const HANDCRAFTED_ROADMAPS: Record<string, CareerRoadmap> = {
  software_engineer: {
    beginner: {
      title: 'Foundations of Computer Science & Syntax',
      duration: 'Year 1-2',
      description: 'Acquire solid fundamental programming concepts, memory layouts, control flows, and basic discrete mathematics.',
      milestones: [
        'Master syntax of one primary language (Python, C++, Java, or TypeScript)',
        'Understand Array, LinkedList, Stack, Queue, and Tree structures',
        'Learn to write code dry-runs and simple complexity analyses (Big O Notation)'
      ],
      focusAreas: ['Syntax Foundations', 'Data Structures (Linear)', 'Basic Algorithms', 'Git Version Control']
    },
    intermediate: {
      title: 'System Integration & Core Frameworks',
      duration: 'Year 2-3',
      description: 'Step into scalable engineering, databases, object-relational mappings, architectural paradigms, and web layers.',
      milestones: [
        'Build and deploy three complete full-stack web applications with local DBs',
        'Master REST API structures, payload validation, and database indexing optimizations',
        'Contribute to open-source or complete a major collaborative team hackathon project'
      ],
      focusAreas: ['Relational & NoSQL Databases', 'MVC/SPA Frameworks (React, Spring, NestJS)', 'Networking Basics', 'API Design']
    },
    advanced: {
      title: 'Scalability, Distributed Engines & Cloud Architectures',
      duration: 'Year 4+',
      description: 'Conquer real-time messaging pipelines, serverless stacks, horizontal scaling, and modern cloud deployment models.',
      milestones: [
        'Implement message brokers like RabbitMQ or Kafka for event-driven async queues',
        'Deploy microservices configured behind custom Nginx load balancers',
        'Set up continuous delivery pipelines with automated test runs'
      ],
      focusAreas: ['Distributed Systems', 'Cloud Providers (GCP/AWS)', 'Docker & Kubernetes', 'System Design Patterns']
    },
    requiredSkills: [
      { name: 'Data Structures & Algorithms', level: 'Essential', description: 'Solving search, sort, and dynamic graph traversal bottlenecks.' },
      { name: 'System Design (HLD/LLD)', level: 'Core', description: 'Decoupling database read/writes, implementing caches, and service discovery.' },
      { name: 'API Engineering & Security', level: 'Core', description: 'Designing secure token sessions, JWT, CORS policies, and rate-limiters.' },
      { name: 'Cloud Infrastructure & CI/CD', level: 'Advanced', description: 'Containerizing services with Docker and deploying automated testing pipelines.' }
    ],
    certifications: [
      { name: 'AWS Certified Solutions Architect', provider: 'Amazon Web Services', validity: '3 Years', description: 'Comprehensive design validations for cloud environments.' },
      { name: 'Google Cloud Professional Cloud Architect', provider: 'Google', validity: '2 Years', description: 'Validates expertise in designing and deploying secure enterprise systems.' }
    ],
    books: [
      { title: 'Clean Code', author: 'Robert C. Martin', description: 'The absolute classic manual for structuring highly maintainable, elegant codebases.' },
      { title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', description: 'Deep-dive into storage engines, consensus models, and large-scale data system trade-offs.' }
    ],
    freeCourses: [
      { title: 'CS50: Introduction to Computer Science', provider: 'Harvard University (edX)', link: 'https://www.edx.org/course/introduction-computer-science-harvardx-cs50x' },
      { title: 'Missing Semester of Your CS Education', provider: 'MIT', link: 'https://missing.csail.mit.edu/' }
    ],
    paidCourses: [
      { title: 'The Complete Web Developer in 2026', provider: 'ZeroToMastery', link: 'https://academy.zerotomastery.com/' },
      { title: 'System Design Interview - An Insider\'s Guide', provider: 'ByteByteGo', link: 'https://bytebytego.com/' }
    ],
    youtubePlaylists: [
      { title: 'freeCodeCamp.org Full Course Catalog', channel: 'freeCodeCamp', url: 'https://www.youtube.com/@freecodecamp' },
      { title: 'NeetCode DSA Roadmap Guide', channel: 'NeetCode', url: 'https://www.youtube.com/@NeetCode' }
    ],
    projects: [
      { title: 'Collaborative Real-time Kanban Board', difficulty: 'Intermediate', description: 'A drag-and-drop board with multi-client synchronization using WebSockets and optimistic UI updates.', techStack: ['React', 'Node.js', 'Socket.io', 'PostgreSQL'] },
      { title: 'Serverless Real-time Log Indexing System', difficulty: 'Advanced', description: 'Logs parser streaming millions of JSON lines per second directly to an indexed, searchable cloud database.', techStack: ['Golang', 'Kafka', 'Elasticsearch', 'Terraform'] }
    ],
    interviewPrep: [
      { roundName: 'Technical Coding Screening', strategies: ['Solve 150 standard Leetcode medium topics (Trees, Graphs, Arrays, Dynamic Programming).', 'Speak your thought process aloud as you code on the shared interactive whiteboard.'], sampleQuestions: ['Given an array of integers, return indices of the two numbers such that they add up to a specific target.', 'Design a data structure that follows the constraints of a Least Recently Used (LRU) Cache.'] },
      { roundName: 'System Architecture & High-Level Design', strategies: ['Master database sharding, horizontal vs vertical scaling, and caching layers (Redis).', 'State your structural assumptions (QPS, DAU, read-to-write ratios) first.'], sampleQuestions: ['Design a real-time global news feed service like Twitter.', 'Design a highly available file storage system like Google Drive.'] }
    ],
    resumeTips: [
      'Replace vague descriptive bullet points with metric-backed impact statements (e.g., "Optimized database index joins, decreasing API latencies by 32%").',
      'Put your active, click-validated deployment links directly underneath your project titles.',
      'Group your technical competencies by category (Languages, Databases, Frameworks, Developer Tools).'
    ],
    internshipPrep: {
      timeline: 'Apply during autumn semester (Sept - Nov) of your pre-final year.',
      resources: ['Simplify.jobs tracker', 'LinkedIn Outreach', 'University placement cell portals'],
      strategies: [
        'Build a solid 1-page visual resume focused on personal full-stack projects.',
        'Reach out to engineering leads on LinkedIn directly with a 3-sentence introduction showing customized project interest.'
      ]
    }
  },
  data_scientist: {
    beginner: {
      title: 'Probability, Python & Core Statistical Foundations',
      duration: 'Year 1-2',
      description: 'Establish absolute fluency in statistical probability distributions, linear algebra equations, and Python package suites.',
      milestones: [
        'Understand Bayes Theorem, normal distributions, and hypothesis tests (p-values)',
        'Master Python data science utilities: NumPy, Pandas, and Matplotlib',
        'Perform robust exploratory data analysis (EDA) on messy publicly available databases'
      ],
      focusAreas: ['Statistical Foundations', 'Matrix Computations', 'Exploratory Data Analysis', 'Python Scripting']
    },
    intermediate: {
      title: 'Applied Machine Learning & SQL Pipelines',
      duration: 'Year 2-3',
      description: 'Configure, validate, and fine-tune supervised and unsupervised machine learning models on real production pipelines.',
      milestones: [
        'Write complex nested SQL joins and window analytical aggregates on huge tables',
        'Build and cross-validate regression, random forest, and gradient boosted tree models',
        'Master feature engineering pipelines (scaling, encoding, imputation) using Scikit-Learn'
      ],
      focusAreas: ['Supervised Learning', 'Feature Engineering', 'Database Analytics (SQL)', 'Model Tuning & Hyperparameters']
    },
    advanced: {
      title: 'Deep Learning, NLP & ML Ops Deployment',
      duration: 'Year 4+',
      description: 'Incorporate deep neural network architectures, vector stores, natural language engines, and secure production containers.',
      milestones: [
        'Deploy custom image segmentation models using PyTorch on AWS GPU containers',
        'Build generative language embeddings and map them dynamically inside an optimized Vector DB',
        'Set up model drift logging alerts using MLflow or Weights & Biases dashboards'
      ],
      focusAreas: ['Deep Neural Networks (PyTorch)', 'Natural Language Processing', 'Vector Search & Embeddings', 'MLOps (Docker, MLflow)']
    },
    requiredSkills: [
      { name: 'Statistical Modeling & Calculus', level: 'Essential', description: 'Validating hypothesis tests, p-values, gradient descents, and covariance metrics.' },
      { name: 'Pandas & SQL Data Wrangling', level: 'Essential', description: 'Manipulating sparse indices, performing fast vectorized merges, and complex group-by analytical queries.' },
      { name: 'Scikit-Learn & PyTorch', level: 'Core', description: 'Designing multi-class categorization neural grids and validating custom loss functions.' },
      { name: 'Model Deployment & MLOps', level: 'Advanced', description: 'Containerizing predictive model weights as microservice endpoints with secure FastAPI access.' }
    ],
    certifications: [
      { name: 'TensorFlow Developer Certificate', provider: 'Google', validity: 'No Expiry', description: 'Demonstrates theoretical understanding and practical deployment of neural networks.' },
      { name: 'AWS Certified Machine Learning - Specialty', provider: 'Amazon Web Services', validity: '3 Years', description: 'Validates optimization and scaling of enterprise ML pipelines on AWS.' }
    ],
    books: [
      { title: 'An Introduction to Statistical Learning', author: 'Gareth James', description: 'The premier text mapping intuitive statistical approaches for machine learning classifiers.' },
      { title: 'Hands-On Machine Learning', author: 'Aurélien Géron', description: 'The absolute practical handbook for mastering Scikit-Learn, Keras, and TensorFlow systems.' }
    ],
    freeCourses: [
      { title: 'Machine Learning Specialization', provider: 'Andrew Ng (DeepLearning.AI)', link: 'https://www.coursera.org/specializations/machine-learning-introduction' },
      { title: 'Practical Deep Learning for Coders', provider: 'Fast.ai', link: 'https://course.fast.ai/' }
    ],
    paidCourses: [
      { title: 'Data Science Career Path', provider: 'Codecademy', link: 'https://www.codecademy.com/' },
      { title: 'Machine Learning with PyTorch', provider: 'Udacity Nanodegree', link: 'https://www.udacity.com/' }
    ],
    youtubePlaylists: [
      { title: 'StatQuest with Josh Starmer', channel: 'Josh Starmer', url: 'https://www.youtube.com/@statquest' },
      { title: '3Blue1Brown: Neural Networks Deep Dive', channel: '3Blue1Brown', url: 'https://www.youtube.com/@3blue1brown' }
    ],
    projects: [
      { title: 'E-Commerce Customer LTV Predictor', difficulty: 'Intermediate', description: 'An analytical dashboard extracting transaction history to predict customer churn risk using XGBoost.', techStack: ['Python', 'SQL', 'XGBoost', 'Streamlit'] },
      { title: 'Real-time Vector Search Medical Assistant', difficulty: 'Advanced', description: 'A semantic search model utilizing neural embeddings and Milvus to query thousands of clinical articles.', techStack: ['PyTorch', 'Transformers', 'Milvus', 'FastAPI'] }
    ],
    interviewPrep: [
      { roundName: 'Machine Learning Theory & Statistics', strategies: ['Revise bias-variance trade-offs, L1/L2 regularization effects, and Central Limit Theorem.', 'Explain structural assumptions for linear vs logistic classifiers.'], sampleQuestions: ['Explain the mathematical difference between Ridge and Lasso regularization.', 'How do you combat highly imbalanced dataset categories for classifiers?'] },
      { roundName: 'SQL & Practical Code Run', strategies: ['Practise window analytic queries (DENSE_RANK, LEAD, LAG) on LeetCode database topics.', 'Discuss query planner optimizations and secondary indices.'], sampleQuestions: ['Write a query to calculate month-over-month active users growth.', 'Write a Python Pandas script to impute missing median parameters on dynamic segments.'] }
    ],
    resumeTips: [
      'Never list "TensorFlow" or "PyTorch" as standalone words; mention the specific, actual model classes you designed and optimized.',
      'Display your GitHub URL clearly, highlighting your repository containing exploratory data notebooks.',
      'Show quantifiable outcomes (e.g., "Increased model accuracy score from 76% to 91% by implementing custom feature scaling pipelines").'
    ],
    internshipPrep: {
      timeline: 'August to December. Most major fintech or health platforms start recruiting early.',
      resources: ['Kaggle Notebooks', 'GradCafe', 'Open-source ML repository logs'],
      strategies: [
        'Win or perform highly in a public Kaggle dataset competition to validate raw technical skill.',
        'Publish a clean medium post or tech-blog explaining a complex mathematical concept simply.'
      ]
    }
  },
  cybersecurity_analyst: {
    beginner: {
      title: 'CompTIA Security+, Linux Shells & Protocols',
      duration: 'Year 1',
      description: 'Grasp core operating system internal files, terminal controls, port mappings, and OSI structural paradigms.',
      milestones: [
        'Complete 50 entry labs on TryHackMe/HackTheBox training hubs',
        'Master common protocols and packet headers (TCP/IP, DNS, SSL/TLS, DHCP)',
        'Pass the CompTIA Security+ or Certified in Cybersecurity (CC) test'
      ],
      focusAreas: ['Linux CLI', 'OSI Layer Protocol analysis', 'Bash/Python Scripting', 'Port Scanners']
    },
    intermediate: {
      title: 'SIEM Integration, Active Auditing & Blue Team Tactics',
      duration: 'Year 2-3',
      description: 'Establish automated defensive pipelines, monitor security logs, and audit local server configuration policies.',
      milestones: [
        'Set up a custom local SIEM monitoring stack (ELK or Wazuh) tracking home lab attacks',
        'Master Wireshark packet capture analysis to pinpoint lateral malware movements',
        'Write custom Python parsing scripts to scan log directories for brute-force patterns'
      ],
      focusAreas: ['SIEM (Splunk, Wazuh)', 'Wireshark Packet Analysis', 'Active Directory security', 'Threat Intelligence']
    },
    advanced: {
      title: 'Incident Response, Forensic Imaging & Pentesting',
      duration: 'Year 4+',
      description: 'Mitigate active advanced persistent threats, capture forensically sound disk images, and perform deep exploits.',
      milestones: [
        'Reverse engineer simple executable exploit vectors in sandboxed malware centers',
        'Prepare clean penetration audit briefs for standard regulatory frameworks (SOC2, ISO27001)',
        'Formulate complete incident playbook workflows for large ransomware recovery schemes'
      ],
      focusAreas: ['Memory Forensics (Volatility)', 'Malware Reverse Engineering', 'Web App Vulnerabilities (OWASP Top 10)', 'Cloud Pen Testing']
    },
    requiredSkills: [
      { name: 'Network Traffic Analysis', level: 'Essential', description: 'Isolating suspicious packet sequence numbers and detecting spoofing vectors.' },
      { name: 'Incident Detection & SIEM', level: 'Essential', description: 'Configuring precise indexing rules, correlation panels, and alerting trigger states.' },
      { name: 'Exploit Auditing (OWASP)', level: 'Core', description: 'Simulating SQL Injections, Cross-Site Scripting, and broken object authorization exploits.' },
      { name: 'Forensics & Recovery', level: 'Advanced', description: 'Reconstructing altered file tables, imaging disk contents, and verifying hash chain checksums.' }
    ],
    certifications: [
      { name: 'CEH (Certified Ethical Hacker)', provider: 'EC-Council', validity: '3 Years', description: 'Basics of scanning, hacking, and securing network domains.' },
      { name: 'OSCP (Offensive Security Certified Professional)', provider: 'OffSec', validity: 'No Expiry', description: 'The golden standard rigorous hands-on penetration testing certification.' }
    ],
    books: [
      { title: 'The Web Application Hacker\'s Handbook', author: 'Dafydd Stuttard', description: 'The unmatched comprehensive guide to modern secure browser and endpoint testing.' },
      { title: 'Blue Team Handbook: Incident Response Edition', author: 'Don Murdoch', description: 'A highly functional template reference manual for active system defenders and incident managers.' }
    ],
    freeCourses: [
      { title: 'Intro to Cyber Security Pathways', provider: 'TryHackMe (Free tier)', link: 'https://tryhackme.com/' },
      { title: 'Introduction to IT & Cybersecurity', provider: 'Cybrary', link: 'https://www.cybrary.it/' }
    ],
    paidCourses: [
      { title: 'Practical Ethical Hacking', provider: 'TCM Security', link: 'https://academy.tcm-sec.com/' },
      { title: 'CompTIA Security+ BootCamp', provider: 'Jason Dion', link: 'https://www.diontraining.com/' }
    ],
    youtubePlaylists: [
      { title: 'John Hammond Security Guides', channel: 'John Hammond', url: 'https://www.youtube.com/@JohnHammond' },
      { title: 'NetworkChuck Security Labs', channel: 'NetworkChuck', url: 'https://www.youtube.com/@NetworkChuck' }
    ],
    projects: [
      { title: 'Automated Log Parsing Intrusion Alert', difficulty: 'Intermediate', description: 'A lightweight python background script scanning auth.log directories for IP spoof vectors and posting discord alerts.', techStack: ['Python', 'Linux Systemd', 'Discord Webhooks', 'Regex'] },
      { title: 'Enterprise Defensive Wazuh SIEM Home Lab', difficulty: 'Advanced', description: 'A virtualized network with isolated active directory controllers monitored continuously by a secure Wazuh cluster.', techStack: ['Proxmox', 'Wazuh SIEM', 'Active Directory', 'PfSense'] }
    ],
    interviewPrep: [
      { roundName: 'Network Protocols & OSI Defenses', strategies: ['Be prepared to explain the step-by-step three-way TCP handshake in exhaustive detail.', 'Discuss security parameters at the IP layer (IPsec vs TLS).'], sampleQuestions: ['What is the difference between asymmetric and symmetric encryption? Give modern examples of each.', 'Explain what happens when a user types an HTTPS URL from a security certificate perspective.'] },
      { roundName: 'Live Terminal Attack Assessment', strategies: ['Review common Linux CLI investigation commands (netstat, lsof, journalctl, systemctl).', 'Explain how to discover which active process is binding to an unauthorized port.'], sampleQuestions: ['You suspect a background script is exfiltrating server data. How do you isolate and analyze its network connections?', 'How would you mitigate an active SQL injection vulnerability on a live backend database?'] }
    ],
    resumeTips: [
      'Do not just mention "Security Skills"; list exact tools used (Splunk, Nmap, Metasploit, Volatility, Wireshark).',
      'Detail your home lab architectures - virtual environments show amazing self-taught resourcefulness.',
      'Mention CTF (Capture the Flag) team ranks or score accomplishments.'
    ],
    internshipPrep: {
      timeline: 'Year-round. Government departments, financial hubs, and cloud consultants hire continuously.',
      resources: ['CyberSecurityJobsite', 'Indeed Cybersecurity', 'WISP (Women in Security) groups'],
      strategies: [
        'Complete a verified training project simulating active malware analysis in a safe sandboxed environment.',
        'Acquire a foundational industry certificate like CC (Certified in Cybersecurity) to prove foundational compliance.'
      ]
    }
  },
  medical_doctor: {
    beginner: {
      title: 'Pre-Medical Science Foundations (MBBS Years 1-2)',
      duration: 'Year 1-2',
      description: 'Master anatomical skeletal, tissue, and muscular layouts, metabolic biochemistry equations, and human homeostatic physics.',
      milestones: [
        'Understand gross anatomy dissections, nervous systems, and structural tissue histology',
        'Acquire basic clinical empathy, patient medical history taking protocols, and ethics code',
        'Map hormonal biochemistry pathways, cardiac flow charts, and cellular respiration kinetics'
      ],
      focusAreas: ['Human Gross Anatomy', 'Medical Biochemistry', 'Human Physiology', 'Histology']
    },
    intermediate: {
      title: 'Clinical Pathology, Microbiology & Basic Hospital Rotations (MBBS Years 3-4)',
      duration: 'Year 3-4',
      description: 'Examine cellular pathology modifications, pathogen lifecycle groups, and pharmacological chemical interventions.',
      milestones: [
        'Perform complete patient blood smear staining, fluid diagnostics, and culture assays',
        'Diagnose cardiovascular, pulmonary, and endocrine diseases through physical clinical symptoms',
        'Prescribe appropriate therapeutic dosing of essential antibiotics and NSAIDs'
      ],
      focusAreas: ['General Pathology', 'Medical Pharmacology', 'Microbiology', 'General Medicine Rotations']
    },
    advanced: {
      title: 'Specialty Residency, Surgical Clerkship & Clinical Autonomy',
      duration: 'Year 5+',
      description: 'Assume full primary care responsibility under mentorship, completing grueling emergency shifts, and master suturing.',
      milestones: [
        'Perform basic clinical procedures: catheterization, lumbar puncture, and clean surgical suturing',
        'Successfully manage intensive care unit triage codes under high pressure environments',
        'Formulate accurate clinical management pathways for patients with multi-system organ failure'
      ],
      focusAreas: ['Emergency Medicine', 'Pediatrics & Obstetrics', 'General Surgery Methods', 'Clinical Residency Specialty']
    },
    requiredSkills: [
      { name: 'Clinical Assessment & Triage', level: 'Essential', description: 'Diagnosing complex illness indicators under high-stress emergency timelines.' },
      { name: 'Suturing & Invasive Procedures', level: 'Core', description: 'Mastering clean sterile incisions, chest tubes, and vein accesses.' },
      { name: 'Pharmacological Prescription', level: 'Essential', description: 'Formulating optimal chemical dosing schedules avoiding active contraindications.' },
      { name: 'Empathy & Patient Communication', level: 'Core', description: 'Delivering difficult terminal news with compassion and extreme clarity.' }
    ],
    certifications: [
      { name: 'ACLS (Advanced Cardiovascular Life Support)', provider: 'American Heart Association / National Health Board', validity: '2 Years', description: 'Apex credential for executing invasive emergency cardiac resuscitations.' },
      { name: 'BLS (Basic Life Support Certification)', provider: 'AHA', validity: '2 Years', description: 'Essential standard life-saving chest compression and ventilation qualification.' }
    ],
    books: [
      { title: 'Gray\'s Anatomy for Students', author: 'Richard Drake', description: 'The absolute golden standard anatomical illustrations manual.' },
      { title: 'Harrison\'s Principles of Internal Medicine', author: 'Dennis Kasper', description: 'The peerless reference bible for clinical medicine diagnostics and physiology.' }
    ],
    freeCourses: [
      { title: 'Anatomy: Clinical Cases & Scenarios', provider: 'University of Michigan (Coursera)', link: 'https://www.coursera.org/learn/clinical-anatomy' },
      { title: 'Epidemiology: The Basic Science of Public Health', provider: 'The University of North Carolina', link: 'https://www.coursera.org/' }
    ],
    paidCourses: [
      { title: 'USMLE Step 1 Preparation Portal', provider: 'UWorld Medical', link: 'https://www.uworld.com/' },
      { title: 'Marrow PG Medical Elite coaching', provider: 'Marrow India', link: 'https://www.marrow.com/' }
    ],
    youtubePlaylists: [
      { title: 'Dr. Najeeb Lectures (Medicine Foundations)', channel: 'Dr. Najeeb Lectures', url: 'https://www.youtube.com/@DrNajeebLectures' },
      { title: 'Ninja Nerd Science Tutorials', channel: 'Ninja Nerd', url: 'https://www.youtube.com/@NinjaNerdOfficial' }
    ],
    projects: [
      { title: 'Community Medical Health Camp Tracker', difficulty: 'Intermediate', description: 'A physical survey tracking blood pressure, diabetes metrics and providing free primary care across rural clinics.', techStack: ['Clinical Surveying', 'Basic Statistics', 'Public Health Care'] },
      { title: 'Clinical Case Series Research Paper', difficulty: 'Advanced', description: 'Documenting rare symptoms of unique autoimmune flares and submitting to a peer-reviewed medical journal.', techStack: ['Medical Writing', 'PubMed Review', 'Patient Data Logs'] }
    ],
    interviewPrep: [
      { roundName: 'Multiple Mini Interviews (MMI) & Ethics', strategies: ['Familiarize with standard ethical codes: autonomy, beneficence, non-maleficence, and justice.', 'Prepare responses showing balanced, compassionate arguments.'], sampleQuestions: ['An adult patient refuses a life-saving blood transfusion due to religious beliefs. How do you proceed?', 'How would you handle a scenario where a colleague appears visibly intoxicated during a shift?'] },
      { roundName: 'Clinical Case Presentation (Residency Matching)', strategies: ['Present patient case files following the strict SBAR (Situation, Background, Assessment, Recommendation) format.', 'Explain your clinical rationale for each diagnostic test requested.'], sampleQuestions: ['Present a differential diagnosis pathway for a 52-year-old presenting with sharp crushing chest pain.', 'What initial investigations and drug therapies must you administer immediately upon suspecting acute meningitis?'] }
    ],
    resumeTips: [
      'Explicitly state your cumulative medical residency clerkship rotation weeks and major clinical procedures completed.',
      'List any peer-reviewed research publications or abstract presentations at national medical summits.',
      'Ensure all professional state board licensing numbers and ACLS certificate expiry dates are clearly visible.'
    ],
    internshipPrep: {
      timeline: 'Year-long rotational internship is a mandatory integrated component of MBBS/Medical degree systems.',
      resources: ['Teaching Hospital Admin Boards', 'State Medical Council guidelines', 'National Internship matching portals'],
      strategies: [
        'Successfully shadow senior residents in high-volume public hospitals to master fast clinical documentation.',
        'Familiarize yourself with localized drug formularies and patient triage protocols.'
      ]
    }
  }
};

// Generates an incredibly realistic, rich, dynamic roadmap for any other career in our registry
export function getInteractiveRoadmap(careerId: string, careerTitle: string, streamId: string): CareerRoadmap {
  // If handcrafted exists, use it
  if (HANDCRAFTED_ROADMAPS[careerId]) {
    return HANDCRAFTED_ROADMAPS[careerId];
  }

  // Dynamic builder based on career characteristics and streamId
  const isTech = streamId.includes('pcm') || streamId.includes('it') || careerId.toLowerCase().includes('engineer') || careerId.toLowerCase().includes('developer') || careerId.toLowerCase().includes('analyst');
  const isBio = streamId.includes('pcb') || careerId.toLowerCase().includes('doctor') || careerId.toLowerCase().includes('therapist') || careerId.toLowerCase().includes('nurse') || careerId.toLowerCase().includes('clinical') || careerId.toLowerCase().includes('psychologist');
  const isCommerce = streamId.includes('commerce') || careerId.toLowerCase().includes('account') || careerId.toLowerCase().includes('finance') || careerId.toLowerCase().includes('banker') || careerId.toLowerCase().includes('marketing') || careerId.toLowerCase().includes('business');
  const isCreative = streamId.includes('arts') || streamId.includes('humanities') || careerId.toLowerCase().includes('designer') || careerId.toLowerCase().includes('writer') || careerId.toLowerCase().includes('artist') || careerId.toLowerCase().includes('director');

  let streamCategory: 'tech' | 'bio' | 'commerce' | 'creative' | 'general' = 'general';
  if (isTech) streamCategory = 'tech';
  else if (isBio) streamCategory = 'bio';
  else if (isCommerce) streamCategory = 'commerce';
  else if (isCreative) streamCategory = 'creative';

  // Customize dynamic properties based on stream category
  const beginnerTitle = streamCategory === 'tech' ? 'Syntax & Problem Solving Foundations' 
                       : streamCategory === 'bio' ? 'Core Scientific Principles & Anatomy' 
                       : streamCategory === 'commerce' ? 'Ledgers, Calculations & Business Fundamentals'
                       : streamCategory === 'creative' ? 'Basic Aesthetics, Composition & Ideation'
                       : 'Foundational Knowledge & Core Principles';

  const intermediateTitle = streamCategory === 'tech' ? 'Integration, Frameworks & Application Construction' 
                          : streamCategory === 'bio' ? 'Applied Diagnostics & Rotations' 
                          : streamCategory === 'commerce' ? 'Analytical Auditing & Financial Systems'
                          : streamCategory === 'creative' ? 'Tool Mastery & Portfolio Development'
                          : 'Applied Operations & Workflow Implementation';

  const advancedTitle = streamCategory === 'tech' ? 'Scalable Cloud Architectures & Optimization' 
                       : streamCategory === 'bio' ? 'Autonomous Specialization & Complex Cases' 
                       : streamCategory === 'commerce' ? 'Corporate Strategy & Venture Controls'
                       : streamCategory === 'creative' ? 'Creative Direction, Branding & Leadership'
                       : 'Strategic Management & Global Practice';

  const requiredSkills = [
    { 
      name: streamCategory === 'tech' ? 'Algorithmic Problem Solving' 
            : streamCategory === 'bio' ? 'Patient Assessment & Diagnostics'
            : streamCategory === 'commerce' ? 'Quantitative Analysis & Data Modeling'
            : streamCategory === 'creative' ? 'Aesthetic Judgment & Storytelling'
            : 'Core Industry Workflow Process',
      level: 'Essential' as const, 
      description: 'The foundational logical filter through which all field scenarios are processed.' 
    },
    { 
      name: streamCategory === 'tech' ? 'API Design & Integration' 
            : streamCategory === 'bio' ? 'Clinical Pharmacology / Therapeutics'
            : streamCategory === 'commerce' ? 'Regulatory Compliance & Auditing'
            : streamCategory === 'creative' ? 'Industry Tool Suite Mastery (Figma, Adobe, etc.)'
            : 'Stakeholder Communication',
      level: 'Core' as const, 
      description: 'Practical daily tool utilization and integration capability with partner domains.' 
    },
    { 
      name: streamCategory === 'tech' ? 'Scalable System Infrastructure' 
            : streamCategory === 'bio' ? 'Critical Emergency Intervention / Surgery'
            : streamCategory === 'commerce' ? 'Portfolio Optimization & Strategic Scaling'
            : streamCategory === 'creative' ? 'Brand Directing & Identity Systems'
            : 'Advanced Operational Strategy',
      level: 'Advanced' as const, 
      description: 'High-level conceptual blueprinting and leading multiple synchronized squads.' 
    }
  ];

  const certifications = [
    { 
      name: streamCategory === 'tech' ? 'Professional Certified Cloud Architect' 
            : streamCategory === 'bio' ? 'Advanced Specialized Practice License'
            : streamCategory === 'commerce' ? 'Chartered Financial analyst / Board License'
            : streamCategory === 'creative' ? 'Professional Design Guild Certificate'
            : 'Global Standard Certification',
      provider: 'International Accredited Board', 
      validity: '3 Years', 
      description: 'Apex verified industry recognition of skills and ethical compliance.' 
    }
  ];

  const books = [
    { 
      title: streamCategory === 'tech' ? 'Clean Architecture' 
             : streamCategory === 'bio' ? 'Principles of Modern Practice'
             : streamCategory === 'commerce' ? 'The Intelligent Investor'
             : streamCategory === 'creative' ? 'The Design of Everyday Things'
             : 'Essential Industry Insights', 
      author: 'Industry Veteran', 
      description: 'The seminal guidebook mapping fundamental theories and core operations of the field.' 
    }
  ];

  const freeCourses = [
    { 
      title: `Introduction to ${careerTitle}`, 
      provider: 'Coursera / edX (Top Universities)', 
      link: 'https://www.coursera.org/' 
    }
  ];

  const paidCourses = [
    { 
      title: `${careerTitle} Professional Masterclass`, 
      provider: 'Udemy / LinkedIn Learning', 
      link: 'https://www.udemy.com/' 
    }
  ];

  const youtubePlaylists = [
    { 
      title: `Complete ${careerTitle} Learning Pathways`, 
      channel: 'Academic Video Creators', 
      url: 'https://www.youtube.com/' 
    }
  ];

  const projects = [
    { 
      title: `Dynamic ${careerTitle} Audit Initiative`, 
      difficulty: 'Intermediate' as const, 
      description: 'A complete end-to-end sandbox project simulating industry standard workflows, challenges, and solutions.',
      techStack: streamCategory === 'tech' ? ['React', 'PostgreSQL', 'Docker'] : ['Strategic Modeling', 'Field Surveying', 'Industry Protocols']
    },
    { 
      title: `Enterprise Level ${careerTitle} Solution`, 
      difficulty: 'Advanced' as const, 
      description: 'A highly scalable, multi-tenant simulation resolving advanced bottlenecks under optimized delivery parameters.',
      techStack: streamCategory === 'tech' ? ['Kubernetes', 'Cloud Engines', 'Redis'] : ['Risk Management Matrix', 'Compliance Board Auditing', 'Global Systems']
    }
  ];

  const interviewPrep = [
    { 
      roundName: 'Core Competency Assessment', 
      strategies: [
        'Review standard academic principles and baseline formulas of the trade.',
        'Demonstrate structural methodology when presented with an ambiguous bottleneck.'
      ], 
      sampleQuestions: [
        `Explain how you would approach a sudden structural failure in a routine ${careerTitle} process.`,
        'What are the core safety, quality, or financial checks you perform before committing a milestone?'
      ] 
    }
  ];

  const resumeTips = [
    'Always use direct metric-backed action statements (e.g. "Increased process efficiency metrics by 18% through workflow audits").',
    'Position your professional portfolio or GitHub/Behance link at the very top of your document header.',
    'Align your key skills section with the explicit requirements of the targeted job listing.'
  ];

  const internshipPrep = {
    timeline: 'Autumn/Spring semesters. Secure positions 3-6 months in advance of start dates.',
    resources: ['LinkedIn Job Boards', 'Indeed Professional Portal', 'Field Specific Agencies'],
    strategies: [
      'Construct a visually striking, well-formatted 1-page PDF portfolio showcasing your top two projects.',
      'Reach out directly to middle-management team leaders with a polite, highly concise custom note.'
    ]
  };

  return {
    beginner: {
      title: beginnerTitle,
      duration: '0-1 Years',
      description: `Understand the fundamental building blocks, core vocabulary, and standard protocols necessary to enter the field of ${careerTitle}.`,
      milestones: [
        'Learn the core academic definitions, theories, and laws governing daily operations',
        'Become familiar with the primary tools, software, or clinical settings utilized',
        'Build a solid peer-network and participate in industry-level introductory workshops'
      ],
      focusAreas: ['Theoretical Foundations', 'Vocabulary & Protocols', 'Basic Tool Integration']
    },
    intermediate: {
      title: intermediateTitle,
      duration: '1-3 Years',
      description: `Develop practical autonomy, collaborate on mid-tier projects, and handle active client requests under senior supervision.`,
      milestones: [
        'Complete two major end-to-end industry projects or clinical rotations with clean performance',
        'Master the advanced specifications of the professional tools and platforms of choice',
        'Write detailed operational documentation, audit spreadsheets, or clinical case briefs'
      ],
      focusAreas: ['Advanced Tool Integration', 'Autonomous Execution', 'Technical Documentation']
    },
    advanced: {
      title: advancedTitle,
      duration: '3+ Years',
      description: `Take charge of strategic architecture, manage budgets, direct creative teams, and optimize overall throughput.`,
      milestones: [
        'Lead a collaborative team to deploy a high-stakes, multi-user project successfully',
        'Identify systemic process bottlenecks and design permanent automated optimization systems',
        'Provide high-level consultancy and mentorship to junior staff and executive stakeholders'
      ],
      focusAreas: ['Strategic Leadership', 'System Architecture & Scaling', 'Mentorship & Stakeholder Management']
    },
    requiredSkills,
    certifications,
    books,
    freeCourses,
    paidCourses,
    youtubePlaylists,
    projects,
    interviewPrep,
    resumeTips,
    internshipPrep
  };
}
