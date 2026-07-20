import { Specialization, DefenceExam, DefenceStructure, CareerSpecializationInfo } from '../types';

// Detailed data for specializations, subfields, military positions, and exams
const specializationsMap: Record<string, CareerSpecializationInfo> = {
  // ==========================================
  // DESIGN & CREATIVE CAREERS
  // ==========================================
  ux_designer: {
    careerId: 'ux_designer',
    title: 'UX/UI & Product Designing Specializations',
    intro: 'Design is a vast field with distinct specializations focusing on human behavior, visual layouts, and physical aesthetics. Here are the core disciplines you can pursue:',
    subfields: [
      {
        name: 'UI (User Interface) Designing',
        description: 'Focuses entirely on the visual, interactive elements of a digital product—including typography pairing, color palettes, spacing rhythm, button styling, toggle behaviors, and light/dark theme transitions.',
        skillsRequired: ['Figma Mastery', 'Visual Design Principles', 'Typography & Spacing', 'Style Guide Creation'],
        demandSalary: 'Very High (6 - 18 LPA Entry)'
      },
      {
        name: 'UX (User Experience) Research & Strategy',
        description: 'Focuses on user behaviors, cognitive friction, user journey mapping, and information architecture. UX Researchers conduct interviews, build wireframe skeletons, run usability testing, and analyze hotmaps.',
        skillsRequired: ['User Interviewing', 'Interactive Wireframing', 'Cognitive Psychology', 'Hotmap Analytics'],
        demandSalary: 'Very High (7 - 20 LPA)'
      },
      {
        name: 'Product Designing (Digital)',
        description: 'Bridges UI/UX with business strategy. Product Designers oversee the holistic product life cycle, ensuring that visual layouts not only delight users but also optimize business conversion funnels and retention rates.',
        skillsRequired: ['Business Conversion Logic', 'Product Life-Cycle Auditing', 'System Design', 'Figma Prototyping'],
        demandSalary: 'Extreme (10 - 28 LPA)'
      },
      {
        name: 'Graphic Designing & Brand Identity',
        description: 'Focuses on vector vector icons, creative illustrations, corporate brand guides, and promotional visual marketing. This covers designing layouts for advertisements, social media, and product packaging.',
        skillsRequired: ['Adobe Illustrator', 'Photoshop', 'Brand Guideline Drafting', 'Visual Storytelling'],
        demandSalary: 'High (4 - 12 LPA)'
      },
      {
        name: 'Fashion Designing & Garment Styling',
        description: 'An apex creative discipline centered around textile science, garment construction, pattern drafting, and apparel styling. Designers create seasonal runway collections and fast-fashion consumer wear.',
        skillsRequired: ['Sketching & Draping', 'Textile Science', 'Pattern Making', 'Trend Forecasting'],
        demandSalary: 'High (5 - 16 LPA)'
      },
      {
        name: 'Interior & Spatial Designing',
        description: 'Designs indoor structural atmospheres, coordinating physical ergonomics, lighting, color psychology, and furniture layouts for commercial offices, residential luxury suites, and exhibition stages.',
        skillsRequired: ['AutoCAD', 'SketchUp', 'Material Science', 'Lighting & Ergonomics'],
        demandSalary: 'High (4.5 - 15 LPA)'
      }
    ]
  },
  digital_animator: {
    careerId: 'digital_animator',
    title: 'Digital Animation & VFX Specializations',
    intro: 'The entertainment and video gaming industries require highly specialized digital artists who can simulate reality and fantasy. Here are the core specializations:',
    subfields: [
      {
        name: '3D Character Rigging & Animation',
        description: 'Riggers build the internal virtual skeleton (joints, controllers, constraints) for 3D models. Animators then manipulate these rigs to create organic facial expressions, walk cycles, and lifelike combat actions.',
        skillsRequired: ['Maya', 'Keyframe Animation', 'Internal Skeletal Joint Mapping', 'Anatomy Physics'],
        demandSalary: 'Very High (5 - 16 LPA)'
      },
      {
        name: 'VFX (Visual Effects) & Dynamic Simulations',
        description: 'Simulates heavy physical particles like explosions, water splashes, fire smoke, and collapsing structural debris using advanced mathematical logic inside specialized physics engines.',
        skillsRequired: ['Houdini', 'Particle Physics Systems', 'Fluid Dynamics', 'Dynamic Constraints'],
        demandSalary: 'Very High (6 - 22 LPA)'
      },
      {
        name: '3D Modeling & Environment Artist',
        description: 'Creates static assets, virtual landscape structures, rocks, trees, historical buildings, and weapon props for AAA video game maps and animated cinematic backgrounds.',
        skillsRequired: ['ZBrush', 'Substance Painter', 'UV Mapping & Texturing', 'PBR Material Shaders'],
        demandSalary: 'High (4.5 - 14 LPA)'
      }
    ]
  },

  // ==========================================
  // MEDICAL & HEALTHCARE SPECIALIZATIONS
  // ==========================================
  medical_doctor: {
    careerId: 'medical_doctor',
    title: 'Medical MD/MS Super-Specializations',
    intro: 'After completing a 5.5-year MBBS degree, medical practitioners pursue PG degrees (MD - Doctor of Medicine or MS - Master of Surgery) to specialize. Here are the primary specialties:',
    subfields: [
      {
        name: 'Cardiology (MD / DM)',
        description: 'Specializes in diagnosing and treating congenital heart defects, coronary artery diseases, heart failures, and valvular heart diseases. Involves performing cardiac catheterizations and angioplasties.',
        skillsRequired: ['ECG Interpretation', 'Echocardiography', 'Emergency Resuscitation', 'Interventional Procedures'],
        demandSalary: 'Extreme (15 - 45 LPA Mid-Career)'
      },
      {
        name: 'Neurology & Neurosurgery (MD/DM or MS/MCh)',
        description: 'Deals with disorders of the nervous system, including the brain, spinal cord, nerves, and muscles. Neurosurgeons perform high-risk micro-surgeries to remove brain tumors and repair spinal traumas.',
        skillsRequired: ['Micro-Surgical Precision', 'EEG/EMG Analysis', 'Neuro-Anatomy', 'High Stress Stamina'],
        demandSalary: 'Extreme (20 - 65 LPA)'
      },
      {
        name: 'Pediatrics (MD / DCH)',
        description: 'Focuses on the medical care of infants, children, and adolescents. Specializes in developmental milestones, childhood vaccinations, pediatric infectious diseases, and pediatric emergencies.',
        skillsRequired: ['Child Diagnostics', 'Immunology', 'Parent Counseling', 'Patience & Empathy'],
        demandSalary: 'Very High (10 - 28 LPA)'
      },
      {
        name: 'Orthopedics & Joint Replacement (MS)',
        description: 'A surgical specialty dealing with conditions involving the musculoskeletal system. Orthopedic surgeons repair bone fractures, perform joint replacements (hips, knees), and treat spinal deformities.',
        skillsRequired: ['Surgical Reconstruction', 'Bone Biomechanics', 'Arthroscopy', 'Physical Diagnostics'],
        demandSalary: 'Extreme (12 - 35 LPA)'
      },
      {
        name: 'General Surgery & Surgical Oncology (MS / MCh)',
        description: 'General surgeons perform abdominal surgeries (appendix, gall bladder, hernias). Surgical oncologists specialize in the surgical removal of cancerous tumors with precise oncological margins.',
        skillsRequired: ['Laparoscopy', 'Tumor Biopsy', 'Suture Mechanics', 'Infection Controls'],
        demandSalary: 'Extreme (14 - 40 LPA)'
      },
      {
        name: 'Dermatology & Cosmetology (MD / DDVL)',
        description: 'Deals with clinical disorders of the skin, hair, and nails. Cosmetology includes specialized aesthetic laser therapies, acne scarring treatments, chemical peels, and clinical anti-aging procedures.',
        skillsRequired: ['Skin Biopsy', 'Laser Treatment Protocols', 'Aesthetic Perception', 'Pharmacology'],
        demandSalary: 'Very High (12 - 30 LPA)'
      }
    ]
  },

  // ==========================================
  // ENGINEERING FIELD SPECIALIZATIONS
  // ==========================================
  software_engineer: {
    careerId: 'software_engineer',
    title: 'Computer Science & Software Specializations',
    intro: 'Computer engineering is highly modular. Developers specialize in specific architectural layers of software development:',
    subfields: [
      {
        name: 'Computer Engineering (Hardware-Software)',
        description: 'Focuses on the bridge between physical electrical hardware and digital code. Deals with microprocessors, integrated circuit design, computer architectures, and embedded firmware compilation.',
        skillsRequired: ['Verilog / VHDL', 'Assembly & C', 'Microcontrollers', 'Circuit Debugging'],
        demandSalary: 'Very High (8 - 25 LPA)'
      },
      {
        name: 'Data Analyst & Business Intelligence Specialist',
        description: 'Transforms raw database tables into interactive graphical dashboards and insights. Focuses on query optimizations, metrics formulation, and telling stories through business reports.',
        skillsRequired: ['Advanced SQL', 'Tableau / PowerBI', 'Excel Modeling', 'Quantitative Math'],
        demandSalary: 'High (5 - 15 LPA)'
      },
      {
        name: 'AI, Machine Learning & NLP Engineering',
        description: 'Focuses on building predictive models, neural networks, and large language model systems. Specialists train classifiers, optimize weights, and write neural architectures to mimic human logic.',
        skillsRequired: ['Python', 'PyTorch / TensorFlow', 'Neural Network Tuning', 'Vector Databases'],
        demandSalary: 'Extreme (12 - 40 LPA)'
      },
      {
        name: 'Mechanical Engineering (Core Integration)',
        description: 'Applies physics principles to design physical tools, heating/cooling systems, industrial assembly lines, automotives, and heavy machinery.',
        skillsRequired: ['Thermodynamics', 'Solid Mechanics', 'CAD Modeling', 'Finite Element Analysis'],
        demandSalary: 'High (5 - 18 LPA)'
      },
      {
        name: 'Textile Engineering & Technology',
        description: 'A highly specialized industrial branch focused on chemical fiber manufacturing, textile machinery mechanics, color chemistry, smart bio-wearables, and fabric manufacturing processes.',
        skillsRequired: ['Fiber Physics', 'Polymer Chemistry', 'Weaving Mechanics', 'Dyeing Technologies'],
        demandSalary: 'High (4 - 12 LPA)'
      },
      {
        name: 'Civil & Structural Engineering',
        description: 'Focuses on the physics of load-bearing structures. Civil engineers calculate concrete stress, soil mechanics, and seismic tolerances to build safe bridges, skyscrapers, and highways.',
        skillsRequired: ['Structural Analysis', 'Concrete Technology', 'Geotechnical Math', 'AutoCAD Civil 3D'],
        demandSalary: 'High (4.5 - 16 LPA)'
      }
    ]
  },

  // ==========================================
  // DEFENSE & MILITARY SPECIALIZATIONS (ARMY, NAVY, AIR FORCE, EXAMS, RANKS)
  // ==========================================
  military_doctor: {
    careerId: 'military_doctor',
    title: 'Armed Forces Medical Services (AFMS) Structure',
    intro: 'AFMS officers are medical doctors integrated into the military hierarchy. Here is the comparative rank progression and the specific engineering/medical corps available:',
    subfields: [
      {
        name: 'Army Medical Corps (AMC)',
        description: 'Medical officers serve on standard army bases, field ambulances, high-altitude border bunkers, and tertiary military hospitals. They provide emergency trauma care under extreme conditions.',
        skillsRequired: ['Combat Life Support', 'Field Triage', 'Physical Drills', 'Trauma Resuscitation'],
        demandSalary: 'Military Scale (Captain to Lt. General)'
      },
      {
        name: 'Military Nursing Service (MNS)',
        description: 'A specialized branch consisting entirely of commissioned female nursing officers who administer clinical nursing care in military base hospitals across India.',
        skillsRequired: ['Critical Care Nursing', 'Ward Management', 'Base Etiquette', 'Empathy'],
        demandSalary: 'Military Scale (Lieutenant to Major General)'
      }
    ],
    defenceStructure: {
      armyRanks: ['Captain', 'Major', 'Lieutenant Colonel', 'Colonel', 'Brigadier', 'Major General', 'Lieutenant General'],
      navyRanks: ['Sub-Lieutenant', 'Lieutenant', 'Lieutenant Commander', 'Commander', 'Captain', 'Commodore', 'Rear Admiral', 'Vice Admiral'],
      airforceRanks: ['Flying Officer', 'Flight Lieutenant', 'Squadron Leader', 'Wing Commander', 'Group Captain', 'Air Commodore', 'Air Vice Marshal', 'Air Marshal'],
      engineerCorps: [
        'Corps of Engineers (Army): Handles active bridging, minesweeping, and combat road building.',
        'Corps of Signals (Army): Secures tactical battlefield communication channels, cryptology, and military radar nets.',
        'Electrical & Mechanical Engineers (EME, Army): Repairs combat tanks, missile systems, and heavy base weapon mounts.',
        'Naval Construction Branch (Navy): Designs heavy naval ship hulls, submarine compartments, and marine mechanical systems.',
        'Technical Aeronautical Branch (Air Force): Oversees fighter jet engine overhauls, avionics wiring, and payload calibrations.'
      ],
      description: 'Medical and engineering officers are fully integrated into the military chain of command. An Army AMC Doctor enters immediately as a Captain, a Navy Doctor as Sub-Lieutenant, and an Air Force Doctor as Flying Officer.'
    },
    defenceExams: [
      {
        name: 'NDA (National Defence Academy) Exam',
        conductedBy: 'UPSC (Union Public Service Commission)',
        eligibility: '12th Pass (PCM required for Air Force & Navy, any stream for Army). Age 16.5 - 19.5 years.',
        frequency: 'Twice a year (NDA I & II)',
        detailedSyllabus: 'Paper 1: Mathematics (Algebra, Calculus, Trig - 300 Marks). Paper 2: General Ability Test (English, Physics, Chemistry, History, Geography, Current Affairs - 600 Marks). Followed by a 5-day SSB Interview evaluating leadership traits.'
      },
      {
        name: 'CDS (Combined Defence Services) Exam',
        conductedBy: 'UPSC (Union Public Service Commission)',
        eligibility: 'Graduation in any stream (IMA/OTA); B.Tech required for Air Force & Navy. Age 19 - 25 years.',
        frequency: 'Twice a year (CDS I & II)',
        detailedSyllabus: 'Three Papers: English (100 Marks), General Knowledge (100 Marks), and Elementary Mathematics (100 Marks - waived for OTA applicants). Evaluates analytical skill, grammar, and national policy awareness.'
      },
      {
        name: 'AFCAT (Air Force Common Admission Test)',
        conductedBy: 'Indian Air Force (IAF)',
        eligibility: 'Graduation with minimum 60% (PCM in 12th required). B.Tech required for Technical Branch. Age 20 - 26 years.',
        frequency: 'Twice a year',
        detailedSyllabus: 'General Awareness, Verbal Ability in English, Numerical Ability, Reasoning and Military Aptitude (100 Questions, 300 Marks). Technical applicants also write the EKT (Engineering Knowledge Test) in mechanical/electrical concepts.'
      },
      {
        name: 'SSC Tech (Short Service Commission Technical)',
        conductedBy: 'Indian Army / Navy Selection Boards',
        eligibility: 'B.E. / B.Tech in Engineering (final year or completed). No written exam. Age 20 - 27 years.',
        frequency: 'Twice a year',
        detailedSyllabus: 'Direct selection based on engineering degree percentage. Shortlisted candidates are directly called for the 5-day SSB (Services Selection Board) Interview process consisting of psychological tests, group tasks, and personal interview.'
      }
    ]
  },
  intelligence_analyst: {
    careerId: 'intelligence_analyst',
    title: 'National Security & Geopolitical Intelligence Structure',
    intro: 'Intelligence analysis maps critical strategic and security threats. The field contains clear operational and structural divisions across the civilian and military frameworks:',
    subfields: [
      {
        name: 'SIGINT (Signals Intelligence)',
        description: 'Intercepts, deciphers, and analyzes satellite transmissions, radar signals, cryptographic encodings, and foreign wireless network communications.',
        skillsRequired: ['Cryptanalysis', 'RF Signaling', 'Wireshark Routing', 'Phreaking Analysis'],
        demandSalary: 'Government Gazetted Scale'
      },
      {
        name: 'HUMINT (Human Intelligence)',
        description: 'Focuses on building networks of confidential field assets, conducting debriefings, managing espionage operatives, and gathering on-ground physical intelligence.',
        skillsRequired: ['Interrogation Tactics', 'Psychological Profile Mapping', 'Extreme Vetting', 'Undercover Adaptation'],
        demandSalary: 'Class-A Secret Service Scale'
      },
      {
        name: 'OSINT (Open Source Intelligence)',
        description: 'Scrapes and analyzes public geo-satellite images, social media threads, forum conversations, and news media footprints to predict regional unrest or troop movements.',
        skillsRequired: ['Advanced Scrapers', 'GIS Location Mapping', 'Image Authentication', 'Data Verification'],
        demandSalary: 'High (6 - 18 LPA)'
      }
    ],
    defenceStructure: {
      armyRanks: ['Lieutenant (Entry)', 'Captain', 'Major', 'Lieutenant Colonel', 'Colonel', 'Brigadier', 'Major General', 'Lieutenant General'],
      navyRanks: ['Sub-Lieutenant (Entry)', 'Lieutenant', 'Lieutenant Commander', 'Commander', 'Captain', 'Commodore', 'Rear Admiral', 'Vice Admiral'],
      airforceRanks: ['Flying Officer (Entry)', 'Flight Lieutenant', 'Squadron Leader', 'Wing Commander', 'Group Captain', 'Air Commodore', 'Air Vice Marshal', 'Air Marshal'],
      engineerCorps: [
        'Military Intelligence (MI) Corps: Coordinates tactical base defenses, tactical counter-espionage, and interrogations.',
        'Defence Intelligence Agency (DIA): Coordinates joint tri-service SIGINT and imagery satellite databases.',
        'Aviation Research Centre (ARC): Operates specialized high-altitude surveillance aircraft for mapping borders.'
      ],
      description: 'Intelligence Analysts can be civilian officers (IB, RAW) recruited via UPSC or direct examinations like IB ACIO, or commissioned military officers belonging to the specialized Military Intelligence (MI) branch of the Army, Navy, or Air Force.'
    },
    defenceExams: [
      {
        name: 'IB ACIO (Intelligence Bureau Assistant Central Intelligence Officer) Exam',
        conductedBy: 'Ministry of Home Affairs (MHA)',
        eligibility: 'Graduation in any stream (Computer Science or Geopolitics preferred). Age 18 - 27 years.',
        frequency: 'Annually / Bi-annually',
        detailedSyllabus: 'Tier 1: 100 MCQs (Current Affairs, General Studies, Math, English, Reasoning). Tier 2: Descriptive Paper (Essay writing on national security, English comprehension). Tier 3: Rigorous Psychological Profile and Personal Interview.'
      },
      {
        name: 'UPSC Civil Services - Indian Foreign Service (IFS)',
        conductedBy: 'UPSC',
        eligibility: 'Graduation in any stream. Age 21 - 32 years.',
        frequency: 'Annually',
        detailedSyllabus: 'Three stages: Preliminary GS & CSAT, Written Mains (9 descriptive papers including Essay, General Studies I-IV, and Optionals), followed by a high-level Personality Test. Placements lead to overseas diplomatic missions.'
      }
    ]
  },
  military_tradesman: {
    careerId: 'military_tradesman',
    title: 'Military Equipment Maintenance & Mechanical Corps',
    intro: 'Technical soldiers maintain tactical readiness. Here is the structure of engineering and mechanics branches in the armed forces:',
    subfields: [
      {
        name: 'Armored Tank & Infantry Combat Repairs',
        description: 'Specializes in the physical and hydraulic repair of T-90 battle tanks, BMP infantry combat vehicles, and tactical mine-protected troop carriers in field workshops.',
        skillsRequired: ['Heavy Hydraulic Diagnostics', 'Combat Armor Welding', 'Heavy Diesel Mechanics', 'Track Link Repair'],
        demandSalary: 'Military Technical Scale'
      },
      {
        name: 'Aeronautical Avionics & Jet Overhauling',
        description: 'Oversees on-base engine maintenance, hydraulic fuel lines, electrical radars, and ejection seat mechanics for fighter jets and utility helicopters.',
        skillsRequired: ['Aviation Engine Mechanics', 'Radar Testing', 'Aircraft Electric Lines', 'Fighter Jet Wiring'],
        demandSalary: 'Technical Officer Scale'
      },
      {
        name: 'Marine Propulsions & Submarine Systems',
        description: 'Repairs high-horsepower turbine diesel propulsion motors, propeller shafts, bilge pumps, and pressurized water desalination machinery aboard warships and submarines.',
        skillsRequired: ['Marine Steam Turbines', 'Pressurized Seals', 'Underwater Welding', 'Sonar Hardware Repair'],
        demandSalary: 'Navy Engineering Scale'
      }
    ],
    defenceStructure: {
      armyRanks: ['Sepoy (Tradesman Entry)', 'Naik', 'Havildar', 'Naib Subedar', 'Subedar', 'Subedar Major', 'Lieutenant (On Commission)'],
      navyRanks: ['Seaman (Technical Entry)', 'Leading Seaman', 'Petty Officer', 'Chief Petty Officer', 'Master Chief Petty Officer II Class', 'Master Chief Petty Officer I Class'],
      airforceRanks: ['Aircraftman (Technical)', 'Leading Aircraftman', 'Corporal', 'Sergeant', 'Junior Warrant Officer', 'Warrant Officer', 'Master Warrant Officer'],
      engineerCorps: [
        'EME (Corps of Electronics and Mechanical Engineers, Army): Oversees repairs of all weapons and radars.',
        'Indian Naval Engineering Branch: Responsible for keep-floating operations of warships and submarines.',
        'Technical Airforce Mechanical Wing: Handles high-risk jet propulsion overhauls on base hangars.'
      ],
      description: 'Military Mechanics and Tradesmen enter as non-commissioned technical personnel (NCOs) or Junior Commissioned Officers (JCOs), keeping the heavy armaments, engines, and hulls operational.'
    },
    defenceExams: [
      {
        name: 'Agniveer Technical Rally (Army / Navy / Air Force)',
        conductedBy: 'Armed Forces Recruiting Command',
        eligibility: '10+2 Pass in Science (PCM) with minimum 50% marks, or 10th Pass with a 2-year ITI Diploma in mechanical/electrical trades. Age 17.5 - 21 years.',
        frequency: 'Continuous district rallies throughout the year',
        detailedSyllabus: 'Written Test (General Test evaluating Physics, Chemistry, Mathematics, and General English), followed by rigid Physical Fitness Drills (1.6 km run, pull-ups, zig-zag balance, 9-feet ditch jump) and comprehensive Military Medical tests.'
      }
    ]
  },
  cybersecurity_analyst: {
    careerId: 'cybersecurity_analyst',
    title: 'Defensive Cyber Security & Military Cyber Command',
    intro: 'Cyber defence is a critical national security domain. Analysts operate across civilian firms, military commands, and security agencies:',
    subfields: [
      {
        name: 'SOC (Security Operations Center) Analyst',
        description: 'Monitors real-time server traffic logs, correlates system triggers, and activates defensive protocols during DDoS, SQL Injection, or ransomware attacks.',
        skillsRequired: ['Log Auditing (SIEM)', 'Wireshark Packet Analysis', 'Firewall Scripting', 'Intrusion Detection'],
        demandSalary: 'Very High (5 - 15 LPA Entry)'
      },
      {
        name: 'Penetration Tester & Ethical Hacker',
        description: 'Proactively attacks company websites, code databases, and networks to identify security loops. Drafts comprehensive threat auditing reports before malicious hackers exploit them.',
        skillsRequired: ['Kali Linux', 'Metasploit Framework', 'Manual Code Auditing', 'Buffer Overflow Exploits'],
        demandSalary: 'Very High (6 - 20 LPA)'
      },
      {
        name: 'Defence Cyber Specialist (Military Command)',
        description: 'Commissioned officers serving in specialized cyber cells to defend national grids, satellite relays, and military databases, and conduct tactical cyber counter-strikes.',
        skillsRequired: ['Strategic Cryptanalysis', 'Military Network Hardening', 'Firmware Auditing', 'SCADA Security'],
        demandSalary: 'Military Rank Scale'
      }
    ],
    defenceStructure: {
      armyRanks: ['Lieutenant (Entry Officer)', 'Captain', 'Major', 'Lieutenant Colonel', 'Colonel', 'Brigadier', 'Major General'],
      navyRanks: ['Sub-Lieutenant', 'Lieutenant', 'Lieutenant Commander', 'Commander', 'Captain', 'Commodore', 'Rear Admiral'],
      airforceRanks: ['Flying Officer', 'Flight Lieutenant', 'Squadron Leader', 'Wing Commander', 'Group Captain', 'Air Commodore', 'Air Vice Marshal'],
      engineerCorps: [
        'Defence Cyber Agency (DCA): A joint tri-service military command handling national-level military cyber warfare.',
        'Signals Intelligence Directive: Coordinates intercept nets and decrypted cryptographic codes.',
        'Army Signal Corps: Maintains battlefield mobile internet lines and field encryption systems.'
      ],
      description: 'Cyber specialists in the military are typically commissioned via technical entries like SSC Tech or standard CDS/NDA exams, later routing to specialized Tri-Service organizations like the Defence Cyber Agency.'
    },
    defenceExams: [
      {
        name: 'NDA / CDS Technical Officer Entry',
        conductedBy: 'UPSC / Service Selection Boards',
        eligibility: 'B.E./B.Tech in Computer Science / IT / Cyber Security. Age 20 - 27 years.',
        frequency: 'Twice a year via SSC Tech entries',
        detailedSyllabus: 'Engineering Degree Merit shortlisting. Direct invitation to the 5-day Service Selection Board (SSB) Interview. Evaluates psychological traits, situational reactions, group command tasks, and personal interview.'
      }
    ]
  },
  defence_scientist: {
    careerId: 'defence_scientist',
    title: 'DRDO Research and Assessment Centre (RAC) Structure',
    intro: 'DRDO Scientists are high-level civilian research officers developing military technologies. Here is how they coordinate with the armed forces:',
    subfields: [
      {
        name: 'Missiles & Ballistics Propulsion',
        description: 'Designs liquid and solid fuel solid boosters, heat shields, guidance computers, and thrust vector engines for domestic rocket and ballistic intercept systems.',
        skillsRequired: ['Aerodynamic Math', 'Solid Propulsion Chemistry', 'Thermal Modeling', 'Material Integrity'],
        demandSalary: 'DRDO Scientist Scale'
      },
      {
        name: 'Radars, Sonars & Electro-Optics',
        description: 'Researches and designs active electronically scanned array (AESA) radars, maritime sonar arrays for submarines, night-vision infrared cameras, and laser rangefinders.',
        skillsRequired: ['RF Circuitry', 'Digital Signal Processing', 'Optical Physics', 'Matlab Simulation'],
        demandSalary: 'Scientist B to H Scale'
      },
      {
        name: 'Military Metallurgy & Material Science',
        description: 'Develops composite carbon fibers, armor plating, extreme-temperature single-crystal turbine blades for aircraft, and radar-absorbent paint coats.',
        skillsRequired: ['High-Temp Metal Casting', 'Polymer Composites', 'Microstructural Analysis', 'X-Ray Diffraction'],
        demandSalary: 'DRDO Scientist Scale'
      }
    ],
    defenceStructure: {
      armyRanks: ['Scientist B (Equiv. Army Captain)', 'Scientist C (Equiv. Major)', 'Scientist D (Equiv. Lt. Colonel)', 'Scientist E (Equiv. Colonel)', 'Scientist F (Equiv. Brigadier)', 'Scientist G (Equiv. Major General)', 'Scientist H (Equiv. Lt. General)'],
      navyRanks: ['Scientist B (Equiv. Navy Lieutenant)', 'Scientist C (Equiv. Lt. Commander)', 'Scientist D (Equiv. Commander)', 'Scientist E (Equiv. Captain)', 'Scientist F (Equiv. Commodore)', 'Scientist G (Equiv. Rear Admiral)', 'Scientist H (Equiv. Vice Admiral)'],
      airforceRanks: ['Scientist B (Equiv. Flight Lieutenant)', 'Scientist C (Equiv. Squadron Leader)', 'Scientist D (Equiv. Wing Commander)', 'Scientist E (Equiv. Group Captain)', 'Scientist F (Equiv. Air Commodore)', 'Scientist G (Equiv. Air Vice Marshal)', 'Scientist H (Equiv. Air Marshal)'],
      engineerCorps: [
        'DRDO Laboratories: Over 50 national labs specializing in armaments, life-sciences, naval materials, and missile complexes.',
        'Recruitment and Assessment Centre (RAC): The official administrative node screening and promoting defence scientists.'
      ],
      description: 'DRDO Defence Scientists are civilian officers, but they hold equivalent status, salaries, and protocol ranks corresponding directly to military officers. They enter as Scientist B (equivalent to Army Captain).'
    },
    defenceExams: [
      {
        name: 'DRDO RAC Scientist Entry (GATE / Direct Recruitment)',
        conductedBy: 'DRDO Recruitment & Assessment Centre (RAC)',
        eligibility: 'First-class B.E./B.Tech in engineering, or M.Sc in physics/chemistry, with a high GATE percentile score. Age up to 28-30 years.',
        frequency: 'Annually (typically post-GATE results)',
        detailedSyllabus: 'Syllabus maps directly to the GATE Engineering paper (600 Marks). Shortlisted candidates undergo a high-level technical written descriptive exam followed by a rigid scientific panel interview evaluating core mechanical, electrical, or space concepts.'
      }
    ]
  },
  defence_accounts_officer: {
    careerId: 'defence_accounts_officer',
    title: 'Indian Defence Accounts Service (IDAS) structure',
    intro: 'IDAS officers manage the entire financial treasury of the Indian Armed Forces. Here is how they operate within the military budget ecosystem:',
    subfields: [
      {
        name: 'Capital Weapons Acquisition Auditing',
        description: 'Audits and vets multi-billion international procurement contracts for fighter jets, submarines, combat helicopters, and air defense batteries.',
        skillsRequired: ['International Trade Law', 'Currency Hedge Analytics', 'Commercial Auditing', 'Vetting Formulations'],
        demandSalary: 'Class-A Gazetted Scale'
      },
      {
        name: 'Military Base Financial Advisor',
        description: 'Serves directly alongside Army Commanders on military bases, advising on local base infrastructure spend, supply logistics contracts, and transport costs.',
        skillsRequired: ['Base Budget Audits', 'Local Procurement Vetting', 'Financial Advisory', 'Liaison'],
        demandSalary: 'IDAS Officer Scale'
      }
    ],
    defenceStructure: {
      armyRanks: ['Assistant Controller (Equiv. Army Captain)', 'Deputy Controller (Equiv. Major)', 'Joint Controller (Equiv. Lt. Colonel)', 'Controller (Equiv. Colonel)', 'Deputy Controller General (Equiv. Brigadier)', 'Addl. Controller General (Equiv. Major General)', 'Controller General of Defence Accounts (CGDA) (Equiv. Lt. General)'],
      navyRanks: ['Assistant Controller (Equiv. Navy Lieutenant)', 'Deputy Controller (Equiv. Lt. Commander)', 'Joint Controller (Equiv. Commander)', 'Controller (Equiv. Captain)', 'Deputy Controller General (Equiv. Commodore)', 'Addl. Controller General (Equiv. Rear Admiral)'],
      airforceRanks: ['Assistant Controller (Equiv. Flight Lieutenant)', 'Deputy Controller (Equiv. Squadron Leader)', 'Joint Controller (Equiv. Wing Commander)', 'Controller (Equiv. Group Captain)', 'Deputy Controller General (Equiv. Air Commodore)', 'Addl. Controller General (Equiv. Air Vice Marshal)'],
      engineerCorps: [
        'CGDA HQ (New Delhi): Coordinates national audit policies for the defense ministries.',
        'PCDA (Principal Controller of Defence Accounts): Specialized regional centers managing army pensions, warship allocations, or border road budgets.'
      ],
      description: 'IDAS officers are recruited directly through the UPSC Civil Services Exam. They are civilian class-A officers but serve as supreme financial controllers alongside military chiefs on all military commands and bases.'
    },
    defenceExams: [
      {
        name: 'UPSC Civil Services Exam (IAS/IPS/IDAS/IRS)',
        conductedBy: 'UPSC (Union Public Service Commission)',
        eligibility: 'Graduation in any stream (Commerce, Economics, Law or B.Tech are highly popular). Age 21 - 32 years.',
        frequency: 'Once a year (Three stages: Prelims, Mains, Interview)',
        detailedSyllabus: 'Paper 1: Prelims GS & CSAT. Paper 2: Descriptive written Mains consisting of 9 papers (Essay, General Studies I, II, III, IV, Language Papers, and 2 Optionals). Followed by the UPSC Personality Interview evaluating administrative leadership.'
      }
    ]
  }
};

// Fallback generator for other careers so EVERY single career has deep structured subfields
export function getSpecializationInfo(careerId: string, title = '', streamId = ''): CareerSpecializationInfo {
  // If we have an exact match in our custom detailed map, return it!
  if (specializationsMap[careerId]) {
    return specializationsMap[careerId];
  }

  // Otherwise, let's dynamically generate a high-fidelity specialization report based on the career domain!
  let domainTitle = title ? `${title} Specializations` : 'Professional Fields & Specializations';
  let domainIntro = `Pursuing a career as a ${title || 'Specialist'} opens up multiple career paths and professional tracks. Here are the core subfields and specializations within this industry:`;
  let subfieldsList: Specialization[] = [];

  // Categorization based on common career IDs
  if (careerId.includes('engineer') || careerId.includes('dev') || careerId.includes('scientist') || streamId === 'science_pcm') {
    subfieldsList = [
      {
        name: 'Research & Advanced Prototyping',
        description: 'Focuses on the theoretical foundations, numerical simulations, and building experimental architectures to test next-generation systems.',
        skillsRequired: ['Mathematical Modeling', 'Matlab / Python scripting', 'Scientific Writing', 'Academic Research'],
        demandSalary: 'Very High (7 - 22 LPA)'
      },
      {
        name: 'Systems Engineering & Integration',
        description: 'Focuses on how complex sub-components (sensors, hardware engines, user codes) coordinate smoothly. Performs systems architecture and high-scale testing.',
        skillsRequired: ['Systems Architecture', 'API Integration Protocols', 'Structural Verification', 'Scalability Audits'],
        demandSalary: 'Very High (8 - 25 LPA)'
      },
      {
        name: 'Operations & Maintenance Engineering',
        description: 'Deals with keeping existing software arrays, physical machinery, or grids operating under peak efficiency. Manages hardware safety, upgrades, and downtime patches.',
        skillsRequired: ['Site Operations', 'Hardware Diagnostics', 'Preventative Overhauls', 'Incident Response'],
        demandSalary: 'High (5 - 14 LPA)'
      }
    ];
  } else if (careerId.includes('doctor') || careerId.includes('psychologist') || careerId.includes('vet') || streamId === 'science_pcb') {
    subfieldsList = [
      {
        name: 'Clinical Care & On-Ground Consultations',
        description: 'Handles daily diagnosing, prescribing clinical therapies, conducting physical evaluations, and providing empathetic primary health care directly to patients.',
        skillsRequired: ['Symptom Mapping', 'Clinical Interviewing', 'Patient Care Etiquette', 'Diagnostic Technologies'],
        demandSalary: 'Very High (8 - 24 LPA)'
      },
      {
        name: 'Biomedical Research & Laboratory Sciences',
        description: 'Conducts laboratory studies on tissue samples, biochemical indicators, genomic patterns, or chemical formulas to identify root causes of diseases and formulate vaccines.',
        skillsRequired: ['Molecular Biology Lab Work', 'Bio-Statistical Models', 'Chemical Safety', 'Scientific Vetting'],
        demandSalary: 'High (6 - 18 LPA)'
      },
      {
        name: 'Healthcare Administration & Public Health',
        description: 'Focuses on hospital ops, healthcare policies, tracking contagious diseases in communities (epidemiology), and coordinating rural healthcare camps.',
        skillsRequired: ['Operational Logistics', 'Epidemiological Metrics', 'Health Laws', 'Hospital HR Schedules'],
        demandSalary: 'High (5 - 16 LPA)'
      }
    ];
  } else if (careerId.includes('accountant') || careerId.includes('banker') || careerId.includes('analyst') || careerId.includes('actuary') || streamId === 'commerce') {
    subfieldsList = [
      {
        name: 'Corporate Financial Auditing & compliance',
        description: 'Ensures that organizations adhere strictly to state financial guidelines, corporate tax laws, and bookkeeping standards. Performs detailed audits of asset books and ledger sheets.',
        skillsRequired: ['Auditing Standards', 'Corporate Tax Codes', 'Ledger Redlining', 'Excel Modelling'],
        demandSalary: 'Very High (8 - 20 LPA)'
      },
      {
        name: 'Strategic Advisory & Valuations',
        description: 'Advises companies on capital allocations, purchasing assets, pricing equity releases, managing risk profiles, or entering international markets.',
        skillsRequired: ['Discounted Cash Flow (DCF)', 'Equity Pricing Models', 'Business Case Frameworks', 'Pitch Presentation'],
        demandSalary: 'Extreme (12 - 35 LPA)'
      },
      {
        name: 'Quantitative Risk Analytics & Forecasting',
        description: 'Builds predictive mathematical charts evaluating risk liabilities, market volatility indices, or underwriting liabilities using heavy statistic tools.',
        skillsRequired: ['Probability Statistics', 'Predictive Modeling (R/Python)', 'Financial Economics', 'Database Management'],
        demandSalary: 'Very High (9 - 28 LPA)'
      }
    ];
  } else if (careerId.includes('lawyer') || careerId.includes('servant') || careerId.includes('journalist') || streamId === 'humanities') {
    subfieldsList = [
      {
        name: 'Public Policy Formulation & Advocacy',
        description: 'Focuses on drafting operational frameworks, analyzing municipal laws, presenting arguments to central bureaus, and advocating for human rights.',
        skillsRequired: ['Legal Research', 'Persuasive Writing', 'Constitutional Laws', 'Socio-Economic History'],
        demandSalary: 'Very High (6 - 22 LPA)'
      },
      {
        name: 'Corporate Counsel & Deal Redlining',
        description: 'Works within corporate offices or law firms to draft commercial mergers, intellectual property filings, employment agreements, and ensure regulatory clearances.',
        skillsRequired: ['Commercial Law Drafts', 'Intellectual Property Vetting', 'Regulatory Audits', 'Negotiation Tactics'],
        demandSalary: 'Extreme (10 - 32 LPA)'
      },
      {
        name: 'Investigative Research & Communication',
        description: 'Conducts ground-level interviews, structures case evidence, reads confidential state logs, and writes reports informing the public.',
        skillsRequired: ['Investigative Interviewing', 'Clear Analytical Copywriting', 'Media Archiving', 'Public Speaking'],
        demandSalary: 'High (4.5 - 12 LPA)'
      }
    ];
  } else {
    // Default fallback
    subfieldsList = [
      {
        name: 'General Technical Specialist',
        description: 'Focuses on core technical operations, mechanical tool repair, wiring, or software compilation within the trade.',
        skillsRequired: ['Core Technical Diagnostics', 'Operational Safety', 'Circuit/Tool Handling', 'Problem Solving'],
        demandSalary: 'High (4 - 10 LPA)'
      },
      {
        name: 'Operations & Project Management',
        description: 'Coordinates material inventory, tracks daily project timelines, schedules client bookings, and manages local team personnel.',
        skillsRequired: ['Project Scheduling', 'Inventory Control', 'Client Etiquette', 'Operational Budgeting'],
        demandSalary: 'High (5 - 12 LPA)'
      },
      {
        name: 'independent Consultancy & Advisory',
        description: 'Acts as an independent private contractor, helping private clients set up local installations, styling, or managing health routines.',
        skillsRequired: ['Independent Marketing', 'Consultative Dialogue', 'Freelance Contract Drafting', 'Direct Customer Sales'],
        demandSalary: 'Lucrative (Uncapped Commission-based / Independent Practice)'
      }
    ];
  }

  return {
    careerId,
    title: domainTitle,
    intro: domainIntro,
    subfields: subfieldsList
  };
}
