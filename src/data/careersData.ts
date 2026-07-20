import { Career } from '../types';

export const careers: Career[] = [
  // ==========================================
  // SCIENCE PCM CAREERS (Physics, Chemistry, Math)
  // ==========================================
  {
    id: 'software_engineer',
    streamId: 'science_pcm',
    title: 'Software & AI Engineer',
    shortDescription: 'Design, write, and maintain code for desktop, web, mobile, or AI-powered computer software systems.',
    longDescription: 'Software Engineers write, test, and debug code to build applications, tools, and platforms. With the rise of AI, this role increasingly involves training models, deploying large language systems, and building smart software that automates reasoning. It is one of the highest-paying and fastest-growing professions globally.',
    requiredEducation: 'B.Tech / B.E. in Computer Science, BCA/MCA, or BS in Computer Science.',
    durationYears: '3 to 4 Years (Post-12th)',
    demandLevel: 'Very High',
    keySkills: ['Data Structures & Algorithms', 'Languages (Python, TypeScript, Java, C++)', 'System Design', 'Machine Learning', 'Logical Debugging'],
    salaryInsights: {
      entry: 6.5,  // LPA
      mid: 16.0,
      senior: 42.0
    },
    careerPath: [
      'Choose Science (PCM) in 11th & 12th.',
      'Clear Engineering Entrance Exams (like JEE Main/Advanced, SAT, or state level tests).',
      'Pursue B.Tech / B.E. / B.Sc. in Computer Science or Software Engineering.',
      'Contribute to open-source projects, build a GitHub portfolio, and complete internships.',
      'Secure placement as an Associate Developer, graduating into Mid-Level and Principal Architect positions.'
    ],
    pros: [
      'Tremendous global remote work opportunities and flexible hours.',
      'Extremely high ceiling for salary growth and startup opportunities.',
      'Continuous intellectual stimulation and learning of new technologies.'
    ],
    topEmployers: ['Google, Microsoft, Meta, TCS, Infosys, Stripe, OpenAI, and tech startups globally.'],
    workLifeBalance: 'Good',
    classification: 'technical'
  },
  {
    id: 'data_scientist',
    streamId: 'science_pcm',
    title: 'Data Scientist & AI Specialist',
    shortDescription: 'Analyze massive, complex datasets to build predictive models and drive key business decisions.',
    longDescription: 'Data Scientists sit at the intersection of mathematics, statistics, and computer science. They take raw business data, clean it, analyze patterns, and train Machine Learning and AI algorithms to predict consumer behavior, optimize shipping routes, or personalize recommendations.',
    requiredEducation: 'B.Sc. in Statistics/Math, B.Tech in CS/DS, followed by specialized certifications or MS in Data Science.',
    durationYears: '3 to 4 Years (Post-12th)',
    demandLevel: 'Very High',
    keySkills: ['Advanced Statistics & Probabilities', 'SQL & Database Management', 'Python / R Programming', 'Machine Learning Libraries (PyTorch, Pandas)', 'Data Visualization (Tableau)'],
    salaryInsights: {
      entry: 7.5,
      mid: 18.0,
      senior: 45.0
    },
    careerPath: [
      'Choose Science (PCM) in 11th & 12th.',
      'Earn a bachelor degree in Computer Science, Data Science, Applied Mathematics, or Statistics.',
      'Build statistical modeling projects and write data-cleaning scripts.',
      'Learn cloud computing architectures (AWS / GCP) and big data frameworks (Spark).',
      'Start as a Junior Data Analyst, moving into Senior Data Scientist or Lead AI Engineer.'
    ],
    pros: [
      'Highly valued in modern tech firms; direct involvement in company-defining strategy.',
      'High starting salary package even at entry level.',
      'Multi-industry demand: can work in Finance, Tech, Healthcare, Retail, or Biotech.'
    ],
    topEmployers: ['Amazon, Netflix, Apple, JPMorgan Chase, Boston Consulting Group (BCG), and Uber.'],
    workLifeBalance: 'Good',
    classification: 'technical'
  },
  {
    id: 'aerospace_engineer',
    streamId: 'science_pcm',
    title: 'Aerospace & Space Systems Engineer',
    shortDescription: 'Design, develop, and test aircraft, satellites, missiles, and interplanetary spacecraft.',
    longDescription: 'Aerospace Engineers design systems that fly. They specialize either in Aeronautical (aircraft within Earth\'s atmosphere) or Astronautical (spacecraft operating outside Earth\'s atmosphere). They calculate orbital dynamics, design lightweight heat shields, and create fuel-efficient propulsion systems.',
    requiredEducation: 'B.Tech / B.E. in Aerospace, Aeronautical, or Mechanical Engineering.',
    durationYears: '4 Years (Post-12th)',
    demandLevel: 'High',
    keySkills: ['Fluid Dynamics & Aerodynamics', 'CAD Design Software (CATIA, SolidWorks)', 'Structural Analysis', 'Thermodynamics', 'Systems Integration'],
    salaryInsights: {
      entry: 5.5,
      mid: 13.5,
      senior: 32.0
    },
    careerPath: [
      'Choose Science (PCM) in 11th & 12th.',
      'Clear competitive national entrance exams (like GATE or JEE for premium tech institutes).',
      'Obtain a B.Tech in Aerospace or Aeronautical Engineering.',
      'Participate in student-led rocket, drone, or satellite design competitions.',
      'Join space agencies, commercial defense contractors, or aviation companies.'
    ],
    pros: [
      'Incredibly prestigious and intellectually inspiring career.',
      'Opportunities to work on history-making missions (e.g., Moon/Mars rovers).',
      'Strong backing and job security from government and defense budgets.'
    ],
    topEmployers: ['ISRO, NASA, Boeing, SpaceX, Airbus, Lockheed Martin, and HAL.'],
    workLifeBalance: 'Average',
    classification: 'technical'
  },
  {
    id: 'architect',
    streamId: 'science_pcm',
    title: 'Architect & Urban Designer',
    shortDescription: 'Plan and design buildings, structures, and urban landscapes balancing aesthetics and physics.',
    longDescription: 'Architects create the physical world around us. They develop structural blueprints, choose building materials, ensure eco-friendly sustainable designs, and oversee constructions. They must balance creative visual designs with engineering physics to build safe, stunning structures.',
    requiredEducation: 'Bachelor of Architecture (B.Arch).',
    durationYears: '5 Years (Post-12th)',
    demandLevel: 'High',
    keySkills: ['Spatial Reasoning', 'Aesthetic Sketching', 'AutoCAD & Revit 3D Drafting', 'Knowledge of Building Codes', 'Structural Physics'],
    salaryInsights: {
      entry: 4.0,
      mid: 9.5,
      senior: 24.0
    },
    careerPath: [
      'Choose Science (PCM) in 11th & 12th.',
      'Pass the National Aptitude Test in Architecture (NATA) or JEE Paper 2.',
      'Earn a B.Arch degree (5-year professional program).',
      'Register with the Council of Architecture (COA) or local national licensing board.',
      'Work with a senior architecture firm, eventually starting an independent architectural studio.'
    ],
    pros: [
      'High creative freedom; leaves a permanent physical legacy in cities.',
      'Excellent opportunities to set up your own profitable private practice.',
      'Diverse work involving both creative studio design and active outdoor construction site visits.'
    ],
    topEmployers: ['DLF, L&T Realty, Foster + Partners, Gensler, Urban Planning Boards, and Private Consultancies.'],
    workLifeBalance: 'Challenging',
    classification: 'creative'
  },
  {
    id: 'cybersecurity_analyst',
    streamId: 'science_pcm',
    title: 'Cybersecurity Analyst & Ethical Hacker',
    shortDescription: 'Defend organizational networks, servers, and sensitive user data from hackers and malware.',
    longDescription: 'Ethical hackers and cybersecurity specialists are digital guardians. They proactively search for vulnerabilities in code and networks, simulate cyberattacks (penetration testing), and implement robust cryptographic defenses to stop black-hat hackers from stealing money or intellectual properties.',
    requiredEducation: 'B.Tech in CS/IT, B.Sc. in Cyber Security, or Certifications like CEH, CISSP, CompTIA Security+.',
    durationYears: '3 to 4 Years (Post-12th)',
    demandLevel: 'Very High',
    keySkills: ['Network Protocols & Security', 'Penetration Testing Tools (Kali Linux, Wireshark)', 'Scripting (Bash, Python)', 'Firewalls & Cryptography', 'Risk Auditing'],
    salaryInsights: {
      entry: 5.0,
      mid: 12.0,
      senior: 28.0
    },
    careerPath: [
      'Choose Science (PCM) in 11th & 12th.',
      'Complete B.Tech or B.Sc. in IT, Computer Science, or Cyber Security.',
      'Earn global cyber certifications (such as Certified Ethical Hacker - CEH).',
      'Build experience on bug bounty hunting platforms (HackerOne, Bugcrowd).',
      'Join an enterprise Security Operations Center (SOC) as a Security Analyst.'
    ],
    pros: [
      'Massive global talent shortage; guarantees high job security.',
      'Intellectually challenging - like solving dynamic computer puzzles every day.',
      'Extremely high financial incentives for preventing multi-million dollar hacks.'
    ],
    topEmployers: ['Cybersecurity firms (Palo Alto Networks, CrowdStrike), Banks (HDFC, Citi), and National Intelligence Bureaus.'],
    workLifeBalance: 'Average',
    classification: 'defence'
  },
  {
    id: 'railway_engineer',
    streamId: 'science_pcm',
    title: 'Railway Infrastructure Engineer (IES)',
    shortDescription: 'Design, construct, and oversee high-speed national railway networks and signaling systems.',
    longDescription: 'Railway Engineers are senior government officers who lead civil, mechanical, or electrical infrastructure projects for public rail transit. They design heavy-duty train tracks, coordinate automated route signals, and administer large budgets to ensure passenger safety on state-owned transportation networks.',
    requiredEducation: 'B.Tech in Civil, Mechanical, or Electrical Engineering, followed by clearing the Engineering Services Examination (ESE/IES).',
    durationYears: '4 Years (Post-12th)',
    demandLevel: 'High',
    keySkills: ['Structural Civil Engineering', 'High-Volt Electrical Transmissions', 'Safety & Compliance Auditing', 'Public Transit Design', 'Operations Management'],
    salaryInsights: {
      entry: 6.0,
      mid: 12.5,
      senior: 26.0
    },
    careerPath: [
      'Choose Science (PCM) in 11th & 12th.',
      'Crack competitive entrance tests to secure a civil or electrical engineering degree.',
      'Pass the national UPSC Engineering Services Examination (ESE) for official gazetted entry.',
      'Undergo specialized railway academy training (e.g., IRIMEE or IREEN).',
      'Begin as an Assistant Divisional Engineer overseeing railway zones and lines.'
    ],
    pros: [
      'Outstanding job stability as a permanent Class-A gazetted government officer.',
      'Generous state benefits including government bungalows, transit passes, and medical care.',
      'Direct role in upgrading vital national transport infrastructure.'
    ],
    topEmployers: ['Indian Railways, Ministry of Railways, Metro Rail Corporations (DMRC, BMRCL), and Public Infrastructure Boards.'],
    workLifeBalance: 'Average',
    classification: 'government'
  },
  {
    id: 'defence_scientist',
    streamId: 'science_pcm',
    title: 'DRDO Defence Scientist',
    shortDescription: 'Research, design, and manufacture advanced military hardware, missile systems, and tactical vehicles.',
    longDescription: 'Defence Scientists work in national laboratories to develop state-of-the-art military hardware. They apply concepts of aerodynamics, ballistics, metallurgy, and radar tracking to design domestic rockets, UAV drones, main battle tanks, and naval sonar grids.',
    requiredEducation: 'First-class B.Tech / M.Tech in Aerospace, Electronics, Mechanical, or Metallurgical Engineering, and clearing the RAC Scientist Entry Test.',
    durationYears: '4 to 6 Years',
    demandLevel: 'High',
    keySkills: ['Military Avionics', 'Radar Signaling', 'High-Temp Material Science', 'Advanced Ballistics', 'Matlab & Structural Modeling'],
    salaryInsights: {
      entry: 7.2,
      mid: 15.0,
      senior: 30.0
    },
    careerPath: [
      'Choose Science (PCM) in 11th & 12th.',
      'Obtain a B.Tech or M.Tech in a core technical engineering branch.',
      'Score high percentiles in the GATE exam or pass the DRDO Recruitment and Assessment Centre (RAC) test.',
      'Complete national security clearances and join a DRDO laboratory as Scientist B.',
      'Progress to Senior Scientist, leading projects in ballistic missiles or thermal imaging.'
    ],
    pros: [
      'Immensely prestigious position contributing directly to national security and defense self-reliance.',
      'Access to highly classified, world-class research labs and supercomputers.',
      'Excellent government benefits and complete long-term job security.'
    ],
    topEmployers: ['DRDO (Defence Research and Development Organisation), ISRO, Bharat Electronics Limited (BEL), and HAL.'],
    workLifeBalance: 'Excellent',
    classification: 'defence'
  },
  {
    id: 'game_developer',
    streamId: 'science_pcm',
    title: '3D Game Engine Developer',
    shortDescription: 'Design and program physics engines, rendering pipelines, and dynamic gameplay for video games.',
    longDescription: 'Game Developers write the heavy computational foundations for interactive media. They code core physics equations (gravity, collisions), optimize GPU graphic cards, write artificial intelligence routines for non-player characters, and ensure software executes at ultra-fast 120 FPS refresh rates.',
    requiredEducation: 'B.Tech / B.E. in Computer Science or Software Engineering, or BS in Game Development.',
    durationYears: '3 to 4 Years (Post-12th)',
    demandLevel: 'High',
    keySkills: ['3D Mathematics & Linear Algebra', 'C++ and C# Programming', 'Unreal Engine / Unity Engine APIs', 'GPU Shader Programming (HLSL/GLSL)', 'Multi-threading Logic'],
    salaryInsights: {
      entry: 4.8,
      mid: 11.5,
      senior: 26.0
    },
    careerPath: [
      'Choose Science (PCM) in 11th & 12th.',
      'Pursue a Computer Science or Software Engineering degree.',
      'Build game demos, code custom rendering pipelines, and upload game files to GitHub/Itch.io.',
      'Participate in international Game Jams to learn fast-paced software prototyping.',
      'Join a game studio as a Junior Engine Programmer, working up to Lead Systems Engineer.'
    ],
    pros: [
      'Combines complex scientific programming with immense creative, artistic results.',
      'Booming global gaming industry with opportunities in mobile, console, and VR.',
      'Highly collaborative environment with other graphic artists and level designers.'
    ],
    topEmployers: ['Ubisoft, EA Sports, Rockstar Games, Epic Games, Unity Technologies, and Indie Studios.'],
    workLifeBalance: 'Average',
    classification: 'creative'
  },
  {
    id: 'quantitative_analyst',
    streamId: 'science_pcm',
    title: 'Quantitative Investment Analyst',
    shortDescription: 'Apply advanced statistical models and algorithmic computer code to trade stock markets.',
    longDescription: 'Quantitative Analysts (or "Quants") apply mathematical physics and heavy statistics to global financial markets. They analyze historical stock charts, code automated trading algorithms, manage systemic risks, and build complex mathematical frameworks to price derivative options.',
    requiredEducation: 'B.Tech from premier institutes (like IITs), followed by a Master\'s / PhD in Financial Mathematics, Statistics, or Computer Science.',
    durationYears: '4 to 6 Years',
    demandLevel: 'High',
    keySkills: ['Stochastic Calculus & Probability', 'C++ / Python Programming', 'Algorithmic Backtesting', 'Machine Learning on Time Series', 'Derivative Pricing Models'],
    salaryInsights: {
      entry: 14.0,
      mid: 32.0,
      senior: 75.0
    },
    careerPath: [
      'Choose Science (PCM) in 11th & 12th.',
      'Complete a mathematically rigorous B.Tech or B.Sc. in Computer Science/Math.',
      'Earn an MS or PhD in Quantitative Finance, Financial Engineering, or Applied Math.',
      'Build automated algorithmic models and backtest them against financial datasets.',
      'Secure a position at a proprietary trading desk, hedge fund, or elite investment bank.'
    ],
    pros: [
      'One of the absolute highest-paying careers in the entire mathematical world.',
      'Deeply stimulating intellectual environment solving rapid financial puzzles.',
      'Measurable results: your algorithmic codes directly reflect in multi-million profit margins.'
    ],
    topEmployers: ['Hedge Funds (Citadel, Two Sigma, Jane Street), Investment Banks (Goldman Sachs, Morgan Stanley), and Algorithmic Trading Desks.'],
    workLifeBalance: 'Challenging',
    classification: 'business'
  },

  // ==========================================
  // SCIENCE PCB CAREERS (Physics, Chemistry, Biology)
  // ==========================================
  {
    id: 'medical_doctor',
    streamId: 'science_pcb',
    title: 'Medical Doctor & Surgical Specialist',
    shortDescription: 'Diagnose diseases, prescribe life-saving treatments, and perform medical surgeries on patients.',
    longDescription: 'Medical professionals practice clinical medicine, dealing with the human body, health, diseases, and emergency care. After general medicine, doctors usually specialize in Cardiology, Neurology, Pediatrics, Orthopedics, or Oncology, which often involves performing high-risk surgeries to save lives.',
    requiredEducation: 'MBBS followed by MD/MS (Specialization) or DNB.',
    durationYears: '5.5 Years (MBBS) + 3 Years (Postgrad)',
    demandLevel: 'Very High',
    keySkills: ['Clinical Diagnoses', 'Surgical Precision', 'Empathetic Patient Care', 'High Stress Management', 'Continuous Scientific Learning'],
    salaryInsights: {
      entry: 9.0,
      mid: 24.0,
      senior: 60.0
    },
    careerPath: [
      'Choose Science (PCB) in 11th & 12th.',
      'Clear national medical competitive exams (like NEET-UG) to secure an MBBS seat.',
      'Complete MBBS (4.5 years + 1 year compulsory internship).',
      'Crack NEET-PG to secure an MD (Doctor of Medicine) or MS (Master of Surgery) seat.',
      'Practice in government/private super-specialty hospitals or open a personal clinical practice.'
    ],
    pros: [
      'Arguably the most respected, noble, and self-actualizing profession.',
      'Zero risk of automation; everlasting demand regardless of economic recessions.',
      'Immense satisfaction from directly saving human lives and curing pain.'
    ],
    topEmployers: ['Apollo Hospitals, Fortis Healthcare, AIIMS, Max Healthcare, and private medical practices.'],
    workLifeBalance: 'Challenging',
    classification: 'social'
  },
  {
    id: 'biotechnologist',
    streamId: 'science_pcb',
    title: 'Biotechnologist & Geneticist',
    shortDescription: 'Use living biological systems and gene editing to create medicines, vaccine therapies, and crops.',
    longDescription: 'Biotechnologists apply engineering and chemical principles to living cells and organisms. They modify DNA, create life-saving vaccines (like mRNA vaccines), formulate biological pesticides for agriculture, and design biofuels. It is a highly scientific, research-intensive, laboratory-based career.',
    requiredEducation: 'B.Sc / B.Tech in Biotechnology, followed by M.Sc / M.Tech and Ph.D. for research.',
    durationYears: '3 to 4 Years (Undergraduate)',
    demandLevel: 'High',
    keySkills: ['Recombinant DNA Technology', 'Gene Mapping & Sequencing (CRISPR)', 'Cell Culturing', 'Microbiology', 'Bio-analytics Software'],
    salaryInsights: {
      entry: 4.5,
      mid: 11.0,
      senior: 25.0
    },
    careerPath: [
      'Choose Science (PCB) in 11th & 12th.',
      'Pursue B.Sc., B.Tech, or Integrated M.Sc. in Biotechnology, Genetics, or Biochemistry.',
      'Perform intensive laboratory internships and learn molecular cloning.',
      'Obtain a Master\'s or PhD to specialize in Gene Therapy, Agricultural Biotech, or Oncology research.',
      'Join top pharmaceutical research labs, agricultural firms, or medical universities.'
    ],
    pros: [
      'Working on the absolute bleeding-edge of human science and life extension.',
      'Slightly more structured hours compared to clinical emergency doctors.',
      'High growth in foreign research universities and international pharma sectors.'
    ],
    topEmployers: ['Biocon, Serum Institute of India, Pfizer, Novartis, Syngene, and academic research institutions.'],
    workLifeBalance: 'Good',
    classification: 'technical'
  },
  {
    id: 'clinical_psychologist',
    streamId: 'science_pcb',
    title: 'Clinical Psychologist',
    shortDescription: 'Study and diagnose cognitive behaviors, emotional disorders, and neurological mental conditions.',
    longDescription: 'Clinical Psychologists study the human mind, emotions, and behaviors. They diagnose mental health issues like anxiety, depression, PTSD, and cognitive disorders, and help patients through cognitive behavioral therapies (CBT). They differ from psychiatrists as they focus on psychotherapy rather than prescribing chemical medication.',
    requiredEducation: 'B.A./B.Sc. in Psychology, M.A./M.Sc. in Clinical Psychology, followed by an M.Phil or Psy.D.',
    durationYears: '5 to 7 Years (Post-12th)',
    demandLevel: 'High',
    keySkills: ['Active Listening & Psychological Interviewing', 'Therapeutic Frameworks (CBT, ACT)', 'Emotional Empathy', 'Behavioral Observation', 'Neuroanatomy knowledge'],
    salaryInsights: {
      entry: 4.0,
      mid: 9.0,
      senior: 21.0
    },
    careerPath: [
      'Choose Science (PCB) or Humanities (with Psychology) in 11th & 12th.',
      'Earn a B.A. or B.Sc. in Psychology.',
      'Obtain an M.A. or M.Sc. in Clinical Psychology.',
      'Do a 2-year clinical internship and earn licensing (e.g., from the Rehabilitation Council of India).',
      'Work in hospitals, mental health rehabilitation clinics, or establish a private counseling practice.'
    ],
    pros: [
      'Deeply rewarding emotional work; helping individuals rebuild their lives and sanity.',
      'Rapidly growing global demand due to rising public awareness of mental wellness.',
      'Highly flexible career layout (independent practice, online therapy, or corporate counseling).'
    ],
    topEmployers: ['Mental health platforms (MindPeers, BetterHelp), hospitals, schools, corporate wellness cells, and personal practice.'],
    workLifeBalance: 'Excellent',
    classification: 'social'
  },
  {
    id: 'veterinarian',
    streamId: 'science_pcb',
    title: 'Veterinary Doctor (Vet)',
    shortDescription: 'Provide medical care, vaccine treatments, and critical surgeries to animals and livestock.',
    longDescription: 'Veterinarians are doctors specialized in animal healthcare. They treat household domestic pets, farm livestock, and exotic wildlife. They run clinical diagnoses, perform surgical procedures, administer vaccines, and consult on animal nutrition and public health epidemiology.',
    requiredEducation: 'Bachelor of Veterinary Science & Animal Husbandry (B.V.Sc & AH).',
    durationYears: '5.5 Years (Post-12th)',
    demandLevel: 'Moderate',
    keySkills: ['Animal Pathological Diagnostics', 'Veterinary Surgery', 'Zoonotic Disease Prevention', 'Physical Strength (for handling large animals)', 'Empathy for Speechless Patients'],
    salaryInsights: {
      entry: 5.0,
      mid: 11.5,
      senior: 24.0
    },
    careerPath: [
      'Choose Science (PCB) in 11th & 12th.',
      'Clear the veterinary joint entrance examinations (like state level or NEET based allocation).',
      'Complete the B.V.Sc & AH professional degree (5.5 years).',
      'Get registered under the Veterinary Council of India or equivalent state veterinary boards.',
      'Work with state animal departments, dairy cooperatives, zoological parks, or private pet hospitals.'
    ],
    pros: [
      'Incredibly joyful profession for animal and nature lovers.',
      'Very high self-employment prospects; private urban pet clinics are highly lucrative.',
      'Lower academic saturation compared to human MBBS seats.'
    ],
    topEmployers: ['Wildlife Conservancies, National Parks, Pet Clinics (Cuddle Care), Dairy Cooperatives (Amul), and Animal NGOs.'],
    workLifeBalance: 'Good',
    classification: 'social'
  },
  {
    id: 'military_doctor',
    streamId: 'science_pcb',
    title: 'Armed Forces Military Doctor',
    shortDescription: 'Provide critical medical care, tactical trauma surgeries, and healthcare leadership in the military.',
    longDescription: 'Military Doctors are commissioned officers in the Army, Navy, or Air Force. They run field clinics, conduct emergency trauma surgeries on frontlines, monitor soldier physical fitness, and organize medical relief efforts during natural disasters.',
    requiredEducation: 'MBBS degree from AFMC (Armed Forces Medical College) or clearing the military medical selection board after standard MBBS.',
    durationYears: '5.5 to 8 Years',
    demandLevel: 'High',
    keySkills: ['Trauma & Emergency Surgery', 'Combat Survival & Tactical Medicine', 'Physical Endurance', 'Military Leadership', 'Crisis Logistics'],
    salaryInsights: {
      entry: 9.6,  // Army Captain rank base pay + military allowances
      mid: 19.5,
      senior: 32.0
    },
    careerPath: [
      'Choose Science (PCB) in 11th & 12th.',
      'Pass NEET-UG with exceptional ranks and clear the AFMC interview board.',
      'Complete MBBS training at Armed Forces Medical College, Pune under strict military drills.',
      'Commission as a Captain in the Army Medical Corps (AMC).',
      'Deploy to military hospitals, field units, or specialized peacekeeping missions.'
    ],
    pros: [
      'Prestigious double identity: a medical doctor and a decorated military officer.',
      'Zero student debt as AFMC education is fully funded by the Ministry of Defence.',
      'Excellent military facilities, officers clubs, and high retirement benefits.'
    ],
    topEmployers: ['Indian Army, Indian Navy, Indian Air Force, and Military Base Hospitals.'],
    workLifeBalance: 'Challenging',
    classification: 'defence'
  },
  {
    id: 'environmental_scientist',
    streamId: 'science_pcb',
    title: 'Forestry & Environmental Officer',
    shortDescription: 'Preserve forest ecosystems, monitor national carbon credits, and enforce wildlife protections.',
    longDescription: 'Environmental Officers work for government bureaus to manage state forests and national parks. They track animal migrations, monitor local water/air pollution indices, study climate ecosystems, and enforce anti-poaching laws to protect endangered species.',
    requiredEducation: 'B.Sc. / M.Sc. in Forestry, Environmental Science, or Agriculture, followed by passing the Indian Forest Service (IFS) exam.',
    durationYears: '3 to 5 Years',
    demandLevel: 'High',
    keySkills: ['Ecological Mapping', 'GIS & Satellite Wildlife Tracking', 'Environmental Policy Enforcements', 'Botany & Soil Chemistry', 'Rural Liaison'],
    salaryInsights: {
      entry: 5.8,
      mid: 13.0,
      senior: 27.0
    },
    careerPath: [
      'Choose Science (PCB) in 11th & 12th.',
      'Earn a B.Sc. in Forestry, Zoology, or Botany.',
      'Pass the national civil UPSC Indian Forest Service (IFS) competitive examination.',
      'Complete foundational forestry training at Indira Gandhi National Forest Academy (IGNFA).',
      'Post as an Assistant Conservator of Forests managing government forest preserves.'
    ],
    pros: [
      'Amazing dream career for outdoor adventurers, wildlife enthusiasts, and naturalists.',
      'Powerful government gazetted post with official state bungalows and forest vehicles.',
      'Direct structural impact on protecting global biodiversity and slowing climate change.'
    ],
    topEmployers: ['Indian Forest Service, Ministry of Environment & Forests, National Parks, and Environmental Auditing Agencies.'],
    workLifeBalance: 'Good',
    classification: 'government'
  },
  {
    id: 'medical_illustrator',
    streamId: 'science_pcb',
    title: 'Medical & Scientific Illustrator',
    shortDescription: 'Create highly detailed 3D biological animations and sketches for medical text books and surgery guides.',
    longDescription: 'Medical Illustrators combine biological expertise with professional digital design. They translate complex surgical procedures, cellular cycles, and anatomy structures into clear, aesthetic illustrations, medical animations, and interactive virtual reality software for surgeons and medical students.',
    requiredEducation: 'B.Sc. in Life Sciences/Biology, followed by a Master\'s or Diploma in Medical Illustration / Design.',
    durationYears: '3 to 5 Years',
    demandLevel: 'Moderate',
    keySkills: ['Human Anatomy & Pathology', 'Digital Painting (Photoshop, Illustrator)', '3D Biological Modeling (ZBrush, Blender)', 'Instructional Design', 'Pristine Attention to Scale'],
    salaryInsights: {
      entry: 4.2,
      mid: 9.0,
      senior: 20.0
    },
    careerPath: [
      'Choose Science (PCB) with Fine Arts in 11th & 12th.',
      'Earn a B.Sc in Biological Science or BFA in Digital Arts.',
      'Complete a specialized Master in Science Illustration or UX/UI design.',
      'Build a highly scientific portfolio showing beautiful skeletal, muscular, and surgical charts.',
      'Join a medical publisher, pharmaceutical marketing team, or start a remote design studio.'
    ],
    pros: [
      'Highly unique, specialized niche with very little traditional career competition.',
      'Allows you to maintain your love for science while practicing creative digital arts.',
      'Excellent remote freelance opportunities working with global research teams.'
    ],
    topEmployers: ['Medical textbooks (Elsevier, Springer), Surgical software developers, Biotech startups, and Academic Journals.'],
    workLifeBalance: 'Excellent',
    classification: 'creative'
  },
  {
    id: 'pharma_product_manager',
    streamId: 'science_pcb',
    title: 'Pharmaceutical Product Manager',
    shortDescription: 'Direct market strategy, coordinate drug launches, and manage life-science corporate portfolios.',
    longDescription: 'Pharma Product Managers supervise the business life cycle of medical therapeutics and diagnostic kits. They collaborate with lab scientists to understand drug properties, build clinical marketing campaigns, brief doctors, and manage sales pipelines to make vaccines and life-saving medicines commercially viable.',
    requiredEducation: 'Bachelor of Pharmacy (B.Pharm) or B.Sc. in Biochemistry, followed by an MBA in Pharma/Biotech Management.',
    durationYears: '4 Years (B.Pharm) + 2 Years (MBA)',
    demandLevel: 'High',
    keySkills: ['Pharmacology knowledge', 'Corporate Financial Planning', 'Healthcare Regulations', 'Doctor Engagement Strategy', 'Market Competitor Analysis'],
    salaryInsights: {
      entry: 6.0,
      mid: 13.5,
      senior: 28.0
    },
    careerPath: [
      'Choose Science (PCB) in 11th & 12th.',
      'Earn a B.Pharm or B.Sc. in Bio-Sciences.',
      'Crack MBA entry exams to enroll in specialized Pharmaceutical Management MBA programs.',
      'Complete corporate internships inside global life-science brands.',
      'Join as an Assistant Product Manager leading marketing for cardiovascular or oncology therapeutics.'
    ],
    pros: [
      'Very high corporate growth with excellent international travel and networking opportunities.',
      'Bridges biology and business, offering a non-clinical path with massive corporate authority.',
      'High salary ceiling and stock incentives in the booming global biotech sector.'
    ],
    topEmployers: ['Cipla, Sun Pharma, Dr. Reddy’s Laboratories, Abbott, Pfizer, and Merck.'],
    workLifeBalance: 'Good',
    classification: 'business'
  },

  // ==========================================
  // COMMERCE CAREERS (Business, Finance, Accounts)
  // ==========================================
  {
    id: 'chartered_accountant',
    streamId: 'commerce',
    title: 'Chartered Accountant (CA)',
    shortDescription: 'Manage business audits, company financial taxation, accounts, and complex corporate bookkeeping.',
    longDescription: 'Chartered Accountants are the absolute financial backbones of economies. They are legally authorized to audit company balance sheets, manage corporate taxation, advice on financial restructuring, and ensure organizations adhere strictly to fiscal laws and standards.',
    requiredEducation: 'Clear CA exams (Foundation, Intermediate, Final) conducted by ICAI (India) or global ACCA/CPA.',
    durationYears: '4 to 5 Years (Parallel with graduation)',
    demandLevel: 'Very High',
    keySkills: ['Advanced Auditing Standards', 'Corporate & Income Taxation Laws', 'Financial Accounting & Valuation', 'Corporate Law compliance', 'Excel and Financial Software'],
    salaryInsights: {
      entry: 8.0,
      mid: 18.0,
      senior: 38.0
    },
    careerPath: [
      'Choose Commerce in 11th & 12th.',
      'Register with the Institute of Chartered Accountants (e.g., ICAI).',
      'Pass CA Foundation exam after 12th, or join directly post-graduation.',
      'Pass CA Intermediate exam and complete a mandatory 2-to-3 year articleship (practical training) under a practicing CA.',
      'Clear the rigorous CA Final examination and register as a member to start auditing.'
    ],
    pros: [
      'Extremely prestigious title; legally required audits guarantee continuous clients.',
      'Highly recession-proof; businesses need accountants in both profit and loss cycles.',
      'Direct route to executive corporate boardroom positions like CFO (Chief Financial Officer).'
    ],
    topEmployers: ['The Big Four accounting firms (Deloitte, EY, KPMG, PwC), Corporate conglomerates, and Private Auditing firms.'],
    workLifeBalance: 'Challenging',
    classification: 'business'
  },
  {
    id: 'investment_banker',
    streamId: 'commerce',
    title: 'Investment Banker',
    shortDescription: 'Facilitate corporate mergers, acquisitions, multi-million dollar capital raises, and trading.',
    longDescription: 'Investment Bankers act as strategic financial advisors to corporations and governments. They help companies raise capital (e.g. launching an IPO), negotiate multi-billion dollar mergers, purchase smaller companies (acquisitions), and manage ultra-large corporate wealth structures.',
    requiredEducation: 'B.Com / BBA followed by an MBA in Finance from a top-tier business school, or CFA certification.',
    durationYears: '3 Years (B.Com) + 2 Years (MBA)',
    demandLevel: 'Very High',
    keySkills: ['Financial Modeling & Forecasting', 'Company Valuations (DCF, Multiples)', 'Negotiation & Pitching', 'Excel & Bloomberg Terminal', 'Corporate Restructuring'],
    salaryInsights: {
      entry: 10.5,
      mid: 26.0,
      senior: 65.0
    },
    careerPath: [
      'Choose Commerce (with Mathematics) in 11th & 12th.',
      'Secure a B.Com (Hons.) or BBA in Finance from a premium college.',
      'Prepare for and crack MBA entrance exams (like CAT, GMAT) or register for CFA Level 1.',
      'Secure an MBA in Finance from top tier business schools.',
      'Join an investment bank as a Financial Analyst, progressing to Associate, VP, and Managing Director.'
    ],
    pros: [
      'Among the absolute highest paying jobs in the entire global corporate ecosystem.',
      'High-profile work negotiating deals that make global news headlines.',
      'Rapid networking access to international business executives and founders.'
    ],
    topEmployers: ['Goldman Sachs, Morgan Stanley, J.P. Morgan, Barclays, and Citibank.'],
    workLifeBalance: 'Challenging',
    classification: 'business'
  },
  {
    id: 'business_analyst',
    streamId: 'commerce',
    title: 'Management Consultant & Business Analyst',
    shortDescription: 'Solve complex corporate problems and optimize organizational operational efficiency.',
    longDescription: 'Management Consultants are external medical doctors for corporations. When a business is losing money, wants to enter a new country, or wants to launch a new product, they hire consultants to analyze data, find inefficiencies, design a strategic plan, and guide execution.',
    requiredEducation: 'Bachelor\'s in Commerce, Business Administration (BBA), or Economics, followed by an MBA.',
    durationYears: '3 to 5 Years (Post-12th)',
    demandLevel: 'Very High',
    keySkills: ['Structured Logic & Frameworks', 'Quantitative Data Analysis', 'Slide Design & Presentation', 'Stakeholder Communication', 'Operational Strategy'],
    salaryInsights: {
      entry: 7.0,
      mid: 15.5,
      senior: 32.0
    },
    careerPath: [
      'Choose Commerce or Humanities in 11th & 12th.',
      'Pursue a B.Com (Hons) or B.A. in Economics.',
      'Work as a Business Analyst, gathering client requirements and analyzing market structures.',
      'Obtain an MBA degree or gain certification (e.g., CBAP) for advanced corporate standing.',
      'Get recruited by premier global consulting firms.'
    ],
    pros: [
      'Extremely diverse work; projects rotate across different industries (retail, telecom, health) every few months.',
      'Premium corporate travel benefits, staying at 5-star hotels, and gourmet dining paid by clients.',
      'Massive acceleration of business management acumen.'
    ],
    topEmployers: ['McKinsey & Company, Boston Consulting Group (BCG), Bain & Company, Accenture, and Deloitte Consulting.'],
    workLifeBalance: 'Challenging',
    classification: 'business'
  },
  {
    id: 'actuary',
    streamId: 'commerce',
    title: 'Actuary & Risk Analyst',
    shortDescription: 'Use advanced mathematical probability models to predict financial risk and price insurances.',
    longDescription: 'Actuaries determine the mathematical probability of future risky events (like car crashes, natural disasters, illnesses, or stock market crashes). Using statistics, they estimate financial losses and decide how much premium an insurance company must charge, or how much reserve cash a bank must maintain.',
    requiredEducation: 'Degree in Actuarial Science, Math, or clearing professional examinations from IAI (India) / IFoA (UK).',
    durationYears: '3 to 6 Years (Exam based progression)',
    demandLevel: 'High',
    keySkills: ['Probability & Predictive Modeling', 'Survival Models & Demographics', 'Financial Economics', 'Coding (Python, SQL)', 'Underwriting Risk Audits'],
    salaryInsights: {
      entry: 8.5,
      mid: 20.0,
      senior: 45.0
    },
    careerPath: [
      'Choose Commerce (with Mathematics) or PCM in 11th & 12th.',
      'Enroll in a B.Sc. in Actuarial Science or Bachelor in Mathematics.',
      'Simultaneously clear paper exams conducted by the Institute of Actuaries (e.g., IAI).',
      'Begin working as an actuarial trainee after clearing 3-5 core papers.',
      'Progress to a Fully Credentialed Actuary (Fellow status) after clearing all 13-15 professional papers.'
    ],
    pros: [
      'Incredibly high pay with highly respected global professional credentials.',
      'Fantastic work-life balance compared to Investment Banking (usually fixed corporate hours).',
      'Virtually unlimited job security in banking, insurance, and reinsurance sectors.'
    ],
    topEmployers: ['Swiss Re, Munich Re, MetLife, LIC India, Willis Towers Watson, and global insurance giants.'],
    workLifeBalance: 'Excellent',
    classification: 'business'
  },
  {
    id: 'revenue_officer',
    streamId: 'commerce',
    title: 'Indian Revenue Service (IRS) Tax Officer',
    shortDescription: 'Combat tax evasion, audit ultra-rich estates, and administer fiscal treasury revenues.',
    longDescription: 'IRS Officers are senior gazetted government executives who handle direct and indirect taxation. They lead audits of multi-national conglomerates, run tactical anti-smuggling task forces, and formulate tax policy frameworks to fuel the national exchequer.',
    requiredEducation: 'Graduation in Commerce, Economics, or Law, followed by cracking the UPSC Civil Services Examination.',
    durationYears: '3 Years (Undergrad) + 1-2 Years (UPSC Prep)',
    demandLevel: 'Very High',
    keySkills: ['Taxation Auditing', 'Fiscal Law Compliance', 'Financial Crime Investigations', 'Public Administration', 'Corporate Bookkeeping Analysis'],
    salaryInsights: {
      entry: 6.8,
      mid: 14.5,
      senior: 28.5
    },
    careerPath: [
      'Choose Commerce in 11th & 12th.',
      'Complete a B.Com (Hons.) or BA in Economics from a top-tier college.',
      'Crack the UPSC Civil Services Examination, opting for IRS (Income Tax or Customs/GST).',
      'Undergo extensive administrative and financial training at NADT, Nagpur.',
      'Post as an Assistant Commissioner of Income Tax overseeing fiscal districts.'
    ],
    pros: [
      'Prestigious, influential career as a Class-A gazetted government officer.',
      'Excellent government benefits including secure quarters, government transport, and security.',
      'Direct role in defending the national economy and combating multi-million financial tax frauds.'
    ],
    topEmployers: ['Ministry of Finance, Income Tax Department, Central Board of Direct Taxes (CBDT), and Enforcement Directorate.'],
    workLifeBalance: 'Good',
    classification: 'government'
  },
  {
    id: 'defence_accounts_officer',
    streamId: 'commerce',
    title: 'Defence Accounts & Auditing Officer',
    shortDescription: 'Manage defense procurement budgeting, military salary payrolls, and military weapon audits.',
    longDescription: 'Defence Accounts Officers work for the government to manage the heavy fiscal accounts of the Armed Forces. They supervise purchase pipelines for fighter jets, audit infantry weapon inventories, manage pensions for millions of veterans, and streamline military operational budgets.',
    requiredEducation: 'Graduation in Commerce or Finance, followed by clearing the UPSC Civil Services Civil Exam (IDAS - Indian Defence Accounts Service).',
    durationYears: '3 to 5 Years',
    demandLevel: 'High',
    keySkills: ['Defence Budget Management', 'Contract Cost Optimization', 'Government Auditing Standards', 'Financial Accounting', 'Inventory Valuations'],
    salaryInsights: {
      entry: 6.5,
      mid: 13.5,
      senior: 27.0
    },
    careerPath: [
      'Choose Commerce in 11th & 12th.',
      'Graduate with a B.Com, BBA, or MBA in Finance.',
      'Pass the national UPSC Civil Services Examination and secure placement in the Indian Defence Accounts Service (IDAS).',
      'Train in government audit codes at the National Institute of Defence Financial Management (NIDFM).',
      'Commission as an Assistant Controller of Defence Accounts advising military commanders.'
    ],
    pros: [
      'Direct impact on the fiscal health and combat readiness of the nation\'s armed forces.',
      'Highly stable government office job with low risk and fixed administrative working hours.',
      'Full military club memberships, officer mess benefits, and state-funded transit.'
    ],
    topEmployers: ['Controller General of Defence Accounts (CGDA), Ministry of Defence, Indian Army, Navy, and Air Force HQ.'],
    workLifeBalance: 'Excellent',
    classification: 'defence'
  },
  {
    id: 'marketing_director',
    streamId: 'commerce',
    title: 'Creative Brand Marketing Director',
    shortDescription: 'Oversee corporate visual advertising, run brand campaigns, and manage social consumer trends.',
    longDescription: 'Marketing Directors lead corporate public campaigns. They merge consumer business statistics with creative graphic designs, script digital video advertisements, choose celebrity brand ambassadors, and coordinate large promotional budgets to launch products.',
    requiredEducation: 'B.Com / BBA with marketing specialization, or any bachelor degree, followed by an MBA in Marketing.',
    durationYears: '3 Years (BBA) + 2 Years (MBA)',
    demandLevel: 'High',
    keySkills: ['Consumer Psychology', 'Creative Ad Scripting', 'Digital Media Planning', 'Brand Valuation & Positioning', 'Marketing Budget Analytics'],
    salaryInsights: {
      entry: 5.2,
      mid: 12.0,
      senior: 26.0
    },
    careerPath: [
      'Choose Commerce or Arts in 11th & 12th.',
      'Earn a BBA in Marketing or Bachelor of Commerce.',
      'Secure a marketing management post in local agencies or complete an MBA in Marketing.',
      'Build portfolio case studies showing organic audience growth and viral brand campaigns.',
      'Progress from Brand Manager to Director of Corporate Communications.'
    ],
    pros: [
      'Extremely creative, dynamic lifestyle designing visual arts, videos, and events.',
      'High growth ceiling with opportunities to head global multinational brands.',
      'Highly interactive and collaborative work with models, copywriters, and movie directors.'
    ],
    topEmployers: ['Unilever, Coca-Cola, Nike, P&G, Ogilvy & Mather, and digital tech consumer startups.'],
    workLifeBalance: 'Average',
    classification: 'creative'
  },
  {
    id: 'microfinance_director',
    streamId: 'commerce',
    title: 'Microfinance & Social Development Officer',
    shortDescription: 'Enable tiny loans for rural co-ops, support women entrepreneurs, and fund village small businesses.',
    longDescription: 'Microfinance Officers design banking products for underprivileged groups. They manage localized credit lines, study rural debt dynamics, collaborate with self-help groups, and distribute tiny commercial loans to help farmers and micro-entrepreneurs exit poverty sustainably.',
    requiredEducation: 'B.Com / BBA / BA in Economics, or MBA in Rural Management / Social Entrepreneurship.',
    durationYears: '3 to 5 Years',
    demandLevel: 'Moderate',
    keySkills: ['Rural Credit Risk Audits', 'Socio-economic Research', 'Cooperative Banking Systems', 'Micro-loan Underwriting', 'Empathetic Community Liaison'],
    salaryInsights: {
      entry: 4.0,
      mid: 8.8,
      senior: 18.5
    },
    careerPath: [
      'Choose Commerce or Humanities in 11th & 12th.',
      'Earn a B.Com, BBA, or BA in Economics / Development Studies.',
      'Undergo specialized certifications or pursue an MBA in Rural Management (e.g., at IRMA).',
      'Complete field internships in agricultural markets and cooperative banks.',
      'Join a microfinance bank or social development venture as a Field Credit Lead.'
    ],
    pros: [
      'Highly ethical, self-actualizing financial career with deep, observable local social impact.',
      'Fast-growing global impact-investment sector backed by international development funds.',
      'Bridges commerce and social work, developing deep local network connections.'
    ],
    topEmployers: ['NABARD, Grameen Bank, Bandhan Bank, Rural Development Ministries, and Social Investment Funds.'],
    workLifeBalance: 'Good',
    classification: 'social'
  },

  // ==========================================
  // HUMANITIES CAREERS (Social Sciences, Arts, Law)
  // ==========================================
  {
    id: 'corporate_lawyer',
    streamId: 'humanities',
    title: 'Corporate Lawyer & Legal Counsel',
    shortDescription: 'Draft contracts, advise on corporate compliance, and defend business entities in courts.',
    longDescription: 'Corporate Lawyers specialize in business laws, mergers, intellectual property filings, and contract structures. They ensure that their client companies operate strictly within government rules, negotiate commercial deals, draft solid legal agreements, and defend corporate clients during disputes.',
    requiredEducation: 'Integrated BA-LLB (5 years) or standard LLB (3 years after graduation), plus bar licensing.',
    durationYears: '5 Years (Integrated BA-LLB)',
    demandLevel: 'Very High',
    keySkills: ['Contract Drafting & Redlining', 'Legal Research & Case Analysis', 'Rhetoric & Persuasion', 'Corporate Litigation', 'Extreme Attention to Detail'],
    salaryInsights: {
      entry: 7.0,
      mid: 16.5,
      senior: 40.0
    },
    careerPath: [
      'Choose Humanities, Commerce, or Science in 11th & 12th.',
      'Clear common law entrance tests (such as CLAT, AILET, or LSAT).',
      'Pursue an integrated 5-year B.A. LLB or B.B.A. LLB program from a National Law University (NLU).',
      'Complete multiple corporate law internships at major law chambers and firms.',
      'Pass the Bar Council Examination, get licensed, and join a law firm or a corporate in-house legal team.'
    ],
    pros: [
      'Highly prestigious and powerful role; direct involvement in massive corporate decisions.',
      'Lucrative pay scale at top-tier law firms.',
      'Strong independent practice potential: you can start your own legal consultancy anytime.'
    ],
    topEmployers: ['Cyril Amarchand Mangaldas, Shardul Amarchand Mangaldas, Trilegal, Khaitan & Co., and In-house Legal Cells.'],
    workLifeBalance: 'Challenging',
    classification: 'social'
  },
  {
    id: 'civil_servant',
    streamId: 'humanities',
    title: 'Civil Servant (IAS / IPS / Diplomat)',
    shortDescription: 'Draft and execute public policy, administer districts, and represent the nation globally.',
    longDescription: 'Civil Servants are government administrators. Roles like the IAS (Indian Administrative Service) govern districts, handle law-and-order, and formulate national policies. IFS (Foreign Service) officers represent the country at international embassies, managing global diplomacy.',
    requiredEducation: 'Graduation in any stream, followed by clearing national civil services examinations.',
    durationYears: '1 to 3 Years (Preparation phase)',
    demandLevel: 'Very High',
    keySkills: ['Public Administration', 'Diplomatic Communication', 'Crisis Management', 'Policy Implementation', 'Socio-economic Awareness'],
    salaryInsights: {
      entry: 6.8,  // standard starting base for Grade A officers + high non-monetary perks
      mid: 14.0,
      senior: 28.0  // Cabinet Secretary capped pay (but massive administrative authority)
    },
    careerPath: [
      'Choose Humanities in 11th & 12th (History, Pol Science, and Economics provide an outstanding prep foundation).',
      'Obtain any bachelor degree (B.A. in History/Pol Science/Economics is highly popular).',
      'Start systematic preparation for Civil Services exams (e.g. UPSC CSE).',
      'Clear the three-stage exam: Prelims (MCQs), Mains (Written essays), and Personality Interview.',
      'Complete administrative training (e.g. LBSNAA) and secure district assignment.'
    ],
    pros: [
      'Unparalleled authority, societal power, and administrative influence.',
      'Exceptional government benefits (provided housing, chauffeured vehicles, security, and lifetime pension).',
      'Direct ability to draft policies and transform the lives of millions of citizens.'
    ],
    topEmployers: ['Government ministries, State administrative secretariats, and Foreign Embassies.'],
    workLifeBalance: 'Average',
    classification: 'government'
  },
  {
    id: 'ux_designer',
    streamId: 'humanities',
    title: 'UX/UI & Product Designer',
    shortDescription: 'Design beautiful, intuitive interfaces and structures for mobile apps and websites.',
    longDescription: 'UI/UX Designers bridges human psychology with technological interfaces. They research how human brains react to layouts (UX), design the visual placements, fonts, and colors (UI), and create dynamic prototypes of applications and websites to make technology friction-free for users.',
    requiredEducation: 'B.Des (Bachelor of Design) or UX bootcamps with a world-class visual design portfolio.',
    durationYears: '4 Years (B.Des) or 1 Year (Certification)',
    demandLevel: 'Very High',
    keySkills: ['Visual Layout & Typography', 'Figma & Design Software', 'User Research & Wireframing', 'Information Architecture', 'Interactive Prototyping'],
    salaryInsights: {
      entry: 5.0,
      mid: 12.0,
      senior: 26.0
    },
    careerPath: [
      'Choose Humanities or Arts in 11th & 12th.',
      'Clear Design exams (like UCEED, NID, or NIFT).',
      'Pursue a B.Des / M.Des degree in Interaction Design or Communication Design.',
      'Build a modern, case-study-driven online portfolio demonstrating user research and designs.',
      'Join as a Product/UX designer in tech enterprises or creative digital design agencies.'
    ],
    pros: [
      'Highly creative, modern tech career that does not require writing complex code.',
      'Excellent freelance and consulting packages globally.',
      'Rewarding seeing your designed app interfaces used by millions of users daily.'
    ],
    topEmployers: ['Apple, Airbnb, Microsoft, Adobe, Swiggy, Razorpay, and creative digital studios.'],
    workLifeBalance: 'Good',
    classification: 'creative'
  },
  {
    id: 'journalist_media_producer',
    streamId: 'humanities',
    title: 'Journalist & New Media Producer',
    shortDescription: 'Investigate news, write press stories, produce podcasts, or host informative news channels.',
    longDescription: 'Media specialists inform public discourse. They report ground news stories, research political trends, script video essays, or run media channels. With digital media, this role extends to producing YouTube content, editing informative podcasts, and managing corporate brand stories.',
    requiredEducation: 'B.A. in Journalism & Mass Communication, English Literature, or Media Studies.',
    durationYears: '3 Years (Post-12th)',
    demandLevel: 'Moderate',
    keySkills: ['Investigative Research', 'Script Writing & Copywriting', 'Video/Audio Editing', 'Public Speaking & Interviewing', 'Camera & Microphone Mastery'],
    salaryInsights: {
      entry: 3.5,
      mid: 8.0,
      senior: 18.0
    },
    careerPath: [
      'Choose Humanities / English in 11th & 12th.',
      'Pursue a Bachelor of Journalism & Mass Communication (BJMC) or BA English.',
      'Write for student magazines, publish independent blogs, or run a personal informational YouTube channel.',
      'Complete internships at newspaper offices, broadcasting stations, or media houses.',
      'Join a news team, digital content studio, or start your own independent digital media publication.'
    ],
    pros: [
      'Exciting lifestyle researching diverse stories, traveling, and interviewing influential leaders.',
      'Excellent pathway to becoming a highly recognized social and political commentator.',
      'Gives a massive platform to expose injustices and inform the public.'
    ],
    topEmployers: ['Broadcasting channels (BBC, NDTV), Publications (The Hindu, New York Times), and Digital Studios (Vice, Vox).'],
    workLifeBalance: 'Challenging',
    classification: 'creative'
  },
  {
    id: 'intelligence_analyst',
    streamId: 'humanities',
    title: 'Geopolitical Intelligence Analyst',
    shortDescription: 'Decrypt foreign security logs, analyze global political shifts, and write threat advisory briefs.',
    longDescription: 'Intelligence Analysts interpret foreign political developments, map cross-border security threats, translate sensitive archives, and write confidential tactical briefs for executive military councils and prime ministerial desks.',
    requiredEducation: 'Bachelor\'s/Master\'s in International Relations, History, Geopolitics, or Modern Languages.',
    durationYears: '3 to 5 Years',
    demandLevel: 'High',
    keySkills: ['Geopolitical Risk Assessment', 'Foreign Language Translations', 'Strategic Cryptanalysis', 'Intelligence Gathering', 'Exhaustive Brief Drafting'],
    salaryInsights: {
      entry: 4.8,
      mid: 10.5,
      senior: 22.0
    },
    careerPath: [
      'Choose Humanities (History & Political Science) in 11th & 12th.',
      'Complete a BA/MA in Political Science, International Affairs, or foreign linguistics (Mandarin, Russian, Arabic).',
      'Pass national intelligence selection examinations (like IB ACIO) or clear central diplomatic services.',
      'Undergo rigorous security vetting, physical evaluations, and encryption drills.',
      'Work at strategic national bureaus researching international cybersecurity, counter-insurgency, or maritime territories.'
    ],
    pros: [
      'Highly exciting, patriotic career with high elements of espionage, research, and geopolitics.',
      'Exceptional job stability working within top-tier national intelligence communities.',
      'Direct contribution to stopping national threats and mapping overseas defense strategies.'
    ],
    topEmployers: ['Intelligence Bureau (IB), RAW (Research and Analysis Wing), National Security Council, and corporate security consultancies.'],
    workLifeBalance: 'Challenging',
    classification: 'defence'
  },
  {
    id: 'public_relations_manager',
    streamId: 'humanities',
    title: 'PR & Brand Crisis Manager',
    shortDescription: 'Represent corporate corporate images, coordinate media interviews, and draft press releases.',
    longDescription: 'Public Relations (PR) Managers structure communication between brands and the public. During corporate scandals or product recalls, they lead "crisis management" efforts, brief news networks, draft official press statements, and schedule celebrity/CEO public interviews to protect brand trust.',
    requiredEducation: 'BA in English Literature, Journalism, or Public Relations, followed by a Postgrad Diploma in PR/Corporate Communication.',
    durationYears: '3 Years (BA) + 1 Year (Diploma)',
    demandLevel: 'High',
    keySkills: ['Persuasive Copywriting', 'Media Network Liaison', 'Crisis Communication Planning', 'Event Organizing & Hosting', 'Vocal Diplomacy'],
    salaryInsights: {
      entry: 4.5,
      mid: 10.5,
      senior: 24.5
    },
    careerPath: [
      'Choose Humanities/English in 11th & 12th.',
      'Earn a BA in English, Media, or Sociology.',
      'Secure a Postgraduate Diploma in Corporate Communication or PR.',
      'Intern at public relations agencies, drafting email pitches and coordinating press launches.',
      'Join a corporate brand as an Associate Public Relations Officer.'
    ],
    pros: [
      'Highly social, high-energy environment coordinating media conferences and events.',
      'Great path to independent consultancy, representing high-profile actors, politicians, or business magnates.',
      'Excellent remote-working flexibility and corporate networking options.'
    ],
    topEmployers: ['PR Consultancies (Edelman, Genesis BCW), MNC Corporate Communications departments, and Celebrity Agencies.'],
    workLifeBalance: 'Average',
    classification: 'business'
  },
  {
    id: 'social_worker_ngo',
    streamId: 'humanities',
    title: 'NGO Director & Human Rights Advocate',
    shortDescription: 'Lead global welfare foundations, advocate for human rights, and organize local community clinics.',
    longDescription: 'NGO Directors lead non-profit organizations to resolve social issues. They manage international aid budgets, run campaigns to rescue child laborers, secure legal defense for marginalized groups, organize environmental cleanups, and audit local government welfare deliveries.',
    requiredEducation: 'BA / MA in Social Work (BSW/MSW), Sociology, or Human Rights Law.',
    durationYears: '3 to 5 Years',
    demandLevel: 'High',
    keySkills: ['Non-Profit Campaigning', 'International Grant Writing', 'Social Impact Auditing', 'Welfare Project Logistics', 'Public Grievance Advocacy'],
    salaryInsights: {
      entry: 3.2,
      mid: 8.0,
      senior: 19.0
    },
    careerPath: [
      'Choose Humanities (Sociology & Political Science) in 11th & 12th.',
      'Earn a Bachelor of Social Work (BSW) or BA in Sociology.',
      'Earn a Master of Social Work (MSW) or MA in Development Studies.',
      'Volunteer extensively at local animal shelters, educational camps, or environment cleanups.',
      'Join as a field officer at a global non-profit, progressing to Project Director.'
    ],
    pros: [
      'Unmatched spiritual and emotional fulfillment dedicating your life to curing local/global suffering.',
      'Excellent international networking with global agencies, UN bodies, and philanthropic donors.',
      'Highly valued specialized skill in corporate ESG (Environmental, Social, Governance) divisions.'
    ],
    topEmployers: ['UNICEF, Amnesty International, Teach For India, CRY, Oxfam, and Corporate CSR Foundations.'],
    workLifeBalance: 'Good',
    classification: 'social'
  },

  // ==========================================
  // VOCATIONAL CAREERS (Skill-Based & Diplomas)
  // ==========================================
  {
    id: 'full_stack_dev_diploma',
    streamId: 'vocational',
    title: 'Full-Stack Web Developer',
    shortDescription: 'Learn front-end and back-end coding directly to build scalable web applications.',
    longDescription: 'Full-stack web developers are technical builders. Rather than pursuing traditional multi-year theoretical engineering degrees, they master actual web programming libraries (like React, Node.js, databases) through specific vocational diplomas, bootcamps, and heavy self-directed coding.',
    requiredEducation: 'Polytechnic Diploma in IT, Specialized Bootcamps, or Self-Taught with Github projects.',
    durationYears: '1 to 3 Years (Post-10th/12th)',
    demandLevel: 'Very High',
    keySkills: ['HTML/CSS & Tailwind', 'JavaScript & TypeScript', 'React.js & Node.js frameworks', 'Database Management (SQL, Firebase)', 'Git & Version Control'],
    salaryInsights: {
      entry: 4.8,
      mid: 11.5,
      senior: 25.0
    },
    careerPath: [
      'Pursue a 3-year Polytechnic Diploma in Computer Science or IT directly after 10th grade.',
      'Alternatively, complete 12th and enroll in an intensive 6-month coding bootcamp.',
      'Build 3-5 real, production-ready web applications and host them online.',
      'Start taking remote freelance contracts on Upwork, Fiverr, or local startups.',
      'Apply to developer roles, using a live portfolio of code to bypass typical university degree filters.'
    ],
    pros: [
      'Fastest route to secure a high-paying corporate tech job (no 4-year degree overhead).',
      'Can start earning and freelancing within a year of graduating 10th grade.',
      'Completely merit-based field; if your code works, you get paid.'
    ],
    topEmployers: ['IT service firms, fast-growing tech startups, web agencies, and global remote freelance clients.'],
    workLifeBalance: 'Good',
    classification: 'technical'
  },
  {
    id: 'digital_animator',
    streamId: 'vocational',
    title: 'Digital Animator & VFX Artist',
    shortDescription: 'Create 2D/3D characters, graphic visual effects, and animations for movies and video games.',
    longDescription: 'Animators and VFX artists bring imagination to screens. They design 3D characters, create visual explosions for sci-fi movies, render details for AAA video games, and build motion graphics for commercials. It is a highly software-intensive, creative vocational trade.',
    requiredEducation: 'Diploma in Animation, VFX, and Game Art (e.g. from Arena or MAAC), or B.Sc in Animation.',
    durationYears: '2 to 3 Years',
    demandLevel: 'High',
    keySkills: ['3D Modeling (Blender, Maya)', 'Digital Texturing & Lighting', 'Adobe After Effects & Premier', 'Physics of Motion', 'Unreal Engine / Unity'],
    salaryInsights: {
      entry: 3.8,
      mid: 9.0,
      senior: 22.0
    },
    careerPath: [
      'Enroll in a specialized Animation & VFX diploma institute after 10th or 12th.',
      'Learn core modeling, lighting, and keyframe rigging software.',
      'Create a "Showreel" (a 2-minute video compiling your absolute best 3D models and animation clips).',
      'Intern at local advertising studios or television production houses.',
      'Join major film VFX companies or game development studios.'
    ],
    pros: [
      'Incredibly fun work transforming drawings and concepts into lifelike moving cinema.',
      'Exploding demand from global streaming platforms (Netflix, Disney) and gaming markets.',
      'Strong freelance work where you can edit animations from anywhere in the world.'
    ],
    topEmployers: ['Film VFX houses (Red Chillies VFX, MPC, DNEG), Gaming Studios (Ubisoft, Rockstar), and Ad agencies.'],
    workLifeBalance: 'Average',
    classification: 'creative'
  },
  {
    id: 'culinary_chef',
    streamId: 'vocational',
    title: 'Executive Culinary Chef',
    shortDescription: 'Master the culinary arts, direct gourmet kitchens, and design fine dining restaurant menus.',
    longDescription: 'Culinary chefs specialize in food preparation, plating aesthetics, kitchen management, and menu designs. They manage commercial kitchens in 5-star hotels, luxury cruise ships, or private fine-dining restaurants. It requires rigorous physical stamina, speed, and creative culinary palettes.',
    requiredEducation: 'Diploma in Culinary Arts, Bachelor in Hotel Management (BHM), or hands-on apprenticeship.',
    durationYears: '1 to 3 Years',
    demandLevel: 'High',
    keySkills: ['Gourmet Culinary Techniques', 'Kitchen Inventory & Cost Control', 'Plating Aesthetics', 'Food Hygiene Regulations', 'Culinary Creativity'],
    salaryInsights: {
      entry: 3.5,
      mid: 8.5,
      senior: 20.0
    },
    careerPath: [
      'Pursue a Diploma or Certification in Culinary Arts or Food Production after 10th or 12th.',
      'Work as an apprentice or "Commis Chef" (entry assistant) in hotel kitchens.',
      'Rotate across different kitchen sections (pastry, butchery, sauces, cold larder).',
      'Earn promotions to Chef de Partie (section head), Sous Chef (second-in-command), and Executive Chef.'
    ],
    pros: [
      'Highly creative; food acts as an interactive artistic canvas.',
      'Excellent opportunities to work internationally in world-class tourism hubs (Paris, Dubai, Maldives).',
      'Great path to starting your own successful restaurant or cafe.'
    ],
    topEmployers: ['Luxury hotels (Taj, Marriott, Hyatt), high-end cruise lines, and fine-dining restaurants.'],
    workLifeBalance: 'Challenging',
    classification: 'creative'
  },
  {
    id: 'hotel_manager',
    streamId: 'vocational',
    title: 'Hospitality & Luxury Hotel Manager',
    shortDescription: 'Direct daily operations of high-end hotels, resorts, and customer service teams.',
    longDescription: 'Hospitality Managers oversee guest services, room allocations, food and beverage divisions, event setups, and financial budgeting for hotels, resorts, and tourism facilities. They ensure guests have a flawless experience, managing thousands of staff and large facility operations.',
    requiredEducation: 'Diploma or Bachelor of Hotel Management (BHM).',
    durationYears: '3 Years',
    demandLevel: 'High',
    keySkills: ['Guest Relations & Etiquette', 'Multilingual Communication', 'Staff Scheduling & HR', 'Banquet Event Management', 'Financial Budgeting'],
    salaryInsights: {
      entry: 3.6,
      mid: 9.0,
      senior: 21.0
    },
    careerPath: [
      'Take Humanities, Commerce, or any stream in 11th & 12th, or join a hospitality diploma directly.',
      'Pursue a Bachelor of Hotel Management (BHM).',
      'Undergo intensive front-office, housekeeping, and kitchen training in major hotels.',
      'Join a luxury hotel group via a Management Trainee program.',
      'Progress to Assistant Front Office Manager, Duty Manager, and General Manager of a resort.'
    ],
    pros: [
      'Extremely polished corporate environment interacting with premium international guests.',
      'Subsidized living arrangements inside premium luxury resort/hotel facilities.',
      'High growth and mobility across global tourism markets and airlines.'
    ],
    topEmployers: ['The Oberoi Group, Taj Hotels, ITC Hotels, Hilton, Marriott, and international resorts.'],
    workLifeBalance: 'Average',
    classification: 'business'
  },
  {
    id: 'network_technician',
    streamId: 'vocational',
    title: 'Network Systems & Server Specialist',
    shortDescription: 'Configure company server stacks, wire routing grids, and maintain structural internet security.',
    longDescription: 'Network Specialists design the physical cabling and logical digital routes of the internet. They wire corporate server rooms, configure firewall protections, troubleshoot packet losses, and maintain server uptimes for heavy data networks.',
    requiredEducation: 'IT Diploma / Certification (CCNA, CompTIA Network+), or vocational ITI training.',
    durationYears: '1 to 2 Years',
    demandLevel: 'High',
    keySkills: ['TCP/IP Protocol Configurations', 'Cisco Switch & Router Operations', 'Hardware Cabling & Optic Fibers', 'Network Encryption Keys', 'Server Rack Installations'],
    salaryInsights: {
      entry: 3.2,
      mid: 7.8,
      senior: 17.5
    },
    careerPath: [
      'Complete 10th or 12th, choosing an ITI or polytechnic diploma in electronics/IT.',
      'Study Cisco Network blueprints and pass the Cisco CCNA certification exam.',
      'Intern as a data-center assistant wiring high-speed server cards.',
      'Join a corporate enterprise IT support wing as a Junior Systems Administrator.'
    ],
    pros: [
      'Highly vocational; bypasses general university with fast entry to core IT infrastructure.',
      'Excellent freelance opportunities cabling servers for local medical/corporate clinics.',
      'Highly stable field with evergreen demand as global data traffic increases.'
    ],
    topEmployers: ['Cisco Systems, AWS Data Centers, Reliance Jio, Airtel, and Corporate IT Wings.'],
    workLifeBalance: 'Good',
    classification: 'technical'
  },
  {
    id: 'railway_technician',
    streamId: 'vocational',
    title: 'Government Railway System Technician',
    shortDescription: 'Maintain rail track automatic signals, repair engine motors, and audit station grids.',
    longDescription: 'Railway Technicians are highly skilled vocational officers who run state-level railways. They inspect heavy steel track layouts, fix electronic route switches, repair diesel/electric engine carriages, and maintain overhead high-volt power lines.',
    requiredEducation: 'ITI (Industrial Training Institute) Diploma in Fitter / Electrician / Electronics trades.',
    durationYears: '1 to 2 Years (Post-10th)',
    demandLevel: 'High',
    keySkills: ['High-Volt Circuit Repairs', 'Electronic Relays & Signal Wiring', 'Heavy Motor Diagnostics', 'Metal Machining & Fitting', 'Industrial Safety'],
    salaryInsights: {
      entry: 3.0,
      mid: 6.8,
      senior: 15.0
    },
    careerPath: [
      'Pass 10th Board Exams with a strong interest in machines.',
      'Secure a 2-year ITI Certification in Electrical or Fitter trade.',
      'Pass the Railway Recruitment Board (RRB) technician exam.',
      'Undergo central railway training and serve as an apprentice technician.',
      'Earn promotions to Senior Section Technician managing zone relays.'
    ],
    pros: [
      'Outstanding job security under permanent central government employment.',
      'Excellent government allowances, family healthcare, and free national rail travel cards.',
      'Strictly regulated working shifts with good personal life balances.'
    ],
    topEmployers: ['Indian Railways, Metro Rail Corporations, and Heavy Transport Workshops.'],
    workLifeBalance: 'Excellent',
    classification: 'government'
  },
  {
    id: 'military_tradesman',
    streamId: 'vocational',
    title: 'Military Equipment Mechanic',
    shortDescription: 'Repair military armored tanks, naval motor turbines, and tactical weapons on bases.',
    longDescription: 'Military Mechanics (or Tradesmen) keep Armed Forces units combat-ready. They inspect structural tank tracks, repair aviation engine turbines, maintain hydraulic weaponry mounts, and manage field workshops under rapid, high-intensity conditions.',
    requiredEducation: '10th grade pass with an ITI certificate in Diesel Mechanic or Fitter trade, plus military physical clearances.',
    durationYears: '2 Years (including military training)',
    demandLevel: 'High',
    keySkills: ['Hydraulic System Diagnostics', 'Combat Armor Welding', 'Aviation Turbine Repairs', 'Base Drill Maneuvers', 'Fast Field Operations'],
    salaryInsights: {
      entry: 4.2,  // Military Base Pay + Tactical Allowances
      mid: 8.5,
      senior: 18.0
    },
    careerPath: [
      'Pass 10th grade with vocational ITI training in mechanical trades.',
      'Pass the Armed Forces Tradesmen rally exams and physical fitness tests.',
      'Complete military training at designated army centers (e.g., EME - Electronics & Mechanical Engineers).',
      'Deploy to military base workshops repairing field artillery and bulletproof vehicles.'
    ],
    pros: [
      'Serve your nation directly as a valued technical soldier in the Armed Forces.',
      'Full military privileges including base cantons, high-subsidized grocery, and free medical care.',
      'Highly dynamic lifestyle with outdoor physical exercises and tactical operations.'
    ],
    topEmployers: ['Indian Army (EME Corps), Indian Navy (Marine Engineering), Indian Air Force, and ordnance factories.'],
    workLifeBalance: 'Challenging',
    classification: 'defence'
  },
  {
    id: 'fitness_trainer',
    streamId: 'vocational',
    title: 'Certified Sports Coach & Fitness Specialist',
    shortDescription: 'Structure athlete physical diets, conduct strength training, and coach sports teams.',
    longDescription: 'Fitness Specialists manage physical training. They analyze human musculoskeletal frames, calculate calorie requirements, write specialized strength training schedules, coach team sports, and consult on post-injury rehabilitation.',
    requiredEducation: 'Vocational Diploma in Physical Education, or accredited certifications (like ACE, ACSM, NSCA).',
    durationYears: '1 to 2 Years',
    demandLevel: 'High',
    keySkills: ['Musculoskeletal Kinesiology', 'Personalized Nutritional Planning', 'Strength Training Mechanics', 'Post-injury Rehabilitation', 'Vocal Motivational Coaching'],
    salaryInsights: {
      entry: 2.8,
      mid: 7.0,
      senior: 16.5
    },
    careerPath: [
      'Complete 10th or 12th in any stream.',
      'Enroll in accredited national fitness academies or complete a physical education diploma.',
      'Earn specialized certifications in sports nutrition and muscle recovery.',
      'Begin training clients at corporate fitness clubs or volunteer to coach junior league schools.',
      'Establish an independent sports rehab clinic, train elite national athletes, or open a gym.'
    ],
    pros: [
      'Perfect active lifestyle: stay fit and healthy as a direct requirement of your work.',
      'Direct personal joy helping individuals cure chronic pain and achieve fitness goals.',
      'Exceptional self-employment prospects with online consultation models.'
    ],
    topEmployers: ['Premium fitness clubs (Cult.fit, Gold’s Gym), School sports teams, Athletic leagues, and Private Training consultancies.'],
    workLifeBalance: 'Excellent',
    classification: 'social'
  },

  // ==========================================
  // ADDITIONAL DETAILED TECHNICAL & ENGINEERING CAREERS (PCM)
  // ==========================================
  {
    id: 'mechanical_engineer',
    streamId: 'science_pcm',
    title: 'Mechanical & CAD Design Engineer',
    shortDescription: 'Design, analyze, and manufacture mechanical systems, heavy machinery, automotive vehicles, and robotics.',
    longDescription: 'Mechanical Engineers are the master builders of physical systems in motion. They apply the principles of physics, material science, and thermodynamics to design, draft, and manufacture everything from micro-scale sensors to massive industrial power generators, electric vehicle engines, and aerospace thrusters.',
    requiredEducation: 'B.Tech / B.E. in Mechanical Engineering.',
    durationYears: '4 Years (Post-12th)',
    demandLevel: 'High',
    keySkills: ['CAD Design (SolidWorks, AutoCAD)', 'Thermodynamics & Heat Transfer', 'Finite Element Analysis (FEA)', 'Fluid Dynamics', 'CNC Machining & Manufacturing'],
    salaryInsights: {
      entry: 4.5,
      mid: 10.5,
      senior: 24.0
    },
    careerPath: [
      'Choose Science (PCM) in 11th & 12th.',
      'Clear engineering entrance exams like JEE Main, Advanced, or state-level CETs.',
      'Pursue B.Tech / B.E. in Mechanical Engineering.',
      'Gain hands-on skills in campus fabrication labs or through automotive team projects.',
      'Intern at manufacturing, HVAC, aerospace, or automotive companies.',
      'Secure a position as a Design or Production Engineer, progressing to Plant Head or CTO.'
    ],
    pros: [
      'Extremely versatile engineering branch with applications across multiple sectors.',
      'Deeply satisfying, tangible feeling of seeing physical designs manufactured and working.',
      'Excellent base for specializing in high-growth niches like Robotics, Aerospace, and EV technology.'
    ],
    topEmployers: ['Tata Motors, Mahindra & Mahindra, Larsen & Toubro (L&T), Siemens, General Electric, and Tesla.'],
    workLifeBalance: 'Average',
    classification: 'technical'
  },
  {
    id: 'civil_engineer',
    streamId: 'science_pcm',
    title: 'Civil & Structural Engineer',
    shortDescription: 'Plan, design, construct, and maintain public infrastructure like bridges, dams, highways, and high-rises.',
    longDescription: 'Civil Engineers design the physical backbone of modern civilization. They calculate material loads, plan water distribution networks, ensure structures can withstand natural disasters like earthquakes, and manage large construction sites from ground-breaking to final delivery.',
    requiredEducation: 'B.Tech / B.E. in Civil Engineering.',
    durationYears: '4 Years (Post-12th)',
    demandLevel: 'High',
    keySkills: ['Structural Analysis & Physics', 'CAD & Revit 3D Modeling', 'Geotechnical Testing', 'Project Management & Budgeting', 'Environmental Compliance'],
    salaryInsights: {
      entry: 4.2,
      mid: 9.8,
      senior: 22.5
    },
    careerPath: [
      'Choose Science (PCM) in 11th & 12th.',
      'Pass national or state engineering entrance exams.',
      'Earn a B.Tech / B.E. in Civil Engineering.',
      'Learn structural design software and complete site-supervision internships.',
      'Get registered with state or international licensing boards.',
      'Start as a Site or Structural Engineer, progressing to Project Manager or Chief Consultant.'
    ],
    pros: [
      'Build long-lasting, tangible structures that serve public welfare and leave a lasting physical legacy.',
      'Dynamic balance of in-office digital designing and active outdoor site supervision.',
      'High entrepreneurship potential to establish independent civil consulting or construction firms.'
    ],
    topEmployers: ['L&T Construction, DLF, Tata Projects, GMR Group, NHAI, and Municipal Planning Boards.'],
    workLifeBalance: 'Challenging',
    classification: 'technical'
  },
  {
    id: 'textile_engineer',
    streamId: 'science_pcm',
    title: 'Textile Engineer & Fabric Technologist',
    shortDescription: 'Design yarn production, construct high-performance specialized fabrics, and manage chemical dye processing.',
    longDescription: 'Textile Engineers apply chemical, physical, and mechanical engineering principles to manufacture fibers, yarns, fabrics, and apparel. They design smart medical textiles, flame-resistant military gear, bio-synthetic fabrics, and oversee mass manufacturing textile machinery.',
    requiredEducation: 'B.Tech / B.E. in Textile Engineering or Fiber Technology.',
    durationYears: '4 Years (Post-12th)',
    demandLevel: 'Moderate',
    keySkills: ['Polymer & Fiber Chemistry', 'Weaving & Spinning Mechanics', 'Technical Textiles Design', 'Dyeing & Finishes Technology', 'Quality Control & Testing'],
    salaryInsights: {
      entry: 3.8,
      mid: 8.5,
      senior: 18.0
    },
    careerPath: [
      'Choose Science (PCM) in 11th & 12th.',
      'Clear relevant engineering entrance examinations.',
      'Complete a B.Tech/B.E. in Textile Engineering or Fiber Science.',
      'Intern at garment houses, synthetic polymer labs, or heavy loom factories.',
      'Join as a Technical Executive, progressing to Production Director or Material R&D Lead.'
    ],
    pros: [
      'Highly specialized niche with less direct competition compared to traditional computer fields.',
      'Massive global market from sports apparel to protective spacesuits and medical implants.',
      'Bridges engineering with visual/creative fashion production.'
    ],
    topEmployers: ['Reliance Industries, Aditya Birla Fashion, Arvind Mills, Raymond, and research institutions.'],
    workLifeBalance: 'Good',
    classification: 'technical'
  },
  {
    id: 'computer_hardware_engineer',
    streamId: 'science_pcm',
    title: 'Computer Hardware & Chip Architect',
    shortDescription: 'Design physical microprocessors, silicon chip layouts, memory systems, and circuit boards.',
    longDescription: 'Computer Hardware Engineers research, design, develop, and test computer systems and physical components such as processors, circuit boards, memory devices, routers, and networks. They work at the physical layer of tech, enabling software to run on highly efficient silicon.',
    requiredEducation: 'B.Tech / B.E. in Computer Engineering or Electrical & Electronics Engineering.',
    durationYears: '4 Years (Post-12th)',
    demandLevel: 'Very High',
    keySkills: ['VLSI Circuit Design', 'Verilog / VHDL Hardware Languages', 'Computer Architecture', 'Embedded Systems', 'Silicon Debugging & Diagnostics'],
    salaryInsights: {
      entry: 7.0,
      mid: 17.5,
      senior: 40.0
    },
    careerPath: [
      'Choose Science (PCM) in 11th & 12th.',
      'Excel in national engineering entrance exams.',
      'Earn a B.Tech / B.E. in Computer Hardware, Electrical, or VLSI Engineering.',
      'Participate in chip fabrication labs and build embedded microcontroller circuits.',
      'Join semiconductor companies as a Silicon Validation or Hardware Design Engineer.'
    ],
    pros: [
      'At the absolute forefront of the global hardware boom, artificial intelligence, and supercomputing.',
      'Highly specialized skills command outstanding premium salaries globally.',
      'Working with advanced nanofabrication technologies and quantum-scale architectures.'
    ],
    topEmployers: ['Intel, NVIDIA, AMD, Qualcomm, Apple, Samsung, and TSMC.'],
    workLifeBalance: 'Good',
    classification: 'technical'
  },
  {
    id: 'electrical_engineer',
    streamId: 'science_pcm',
    title: 'Electrical Power & Grid Systems Engineer',
    shortDescription: 'Design heavy power generators, electricity transmission grids, electric motors, and smart grid components.',
    longDescription: 'Electrical Engineers design systems that generate, transmit, and utilize electrical power. They oversee national electricity grids, design electric motors for clean energy vehicles, build green solar plant integrations, and manage complex power distribution channels.',
    requiredEducation: 'B.Tech / B.E. in Electrical Engineering.',
    durationYears: '4 Years (Post-12th)',
    demandLevel: 'High',
    keySkills: ['Power Electronics & Motors', 'Grid Systems Analysis', 'Control Systems', 'Electrical CAD', 'Industrial Safety & High-Volt Protocols'],
    salaryInsights: {
      entry: 4.5,
      mid: 10.0,
      senior: 23.5
    },
    careerPath: [
      'Choose Science (PCM) in 11th & 12th.',
      'Clear standard national engineering screening exams.',
      'Obtain a B.Tech / B.E. in Electrical Engineering.',
      'Undergo safety certifications and complete internship hours in substations or power plants.',
      'Secure a position in public utilities, EV startups, or electrical equipment manufacturing.'
    ],
    pros: [
      'Highly stable field with a massive transition to clean energy (solar, wind, EV grid integrations).',
      'Strong prospects in both public sector undertakings (PSUs) and innovative private startups.',
      'Evergreen demand as the world becomes increasingly electrified and dependent on batteries.'
    ],
    topEmployers: ['Power Grid Corporation (PGCIL), NTPC, BHEL, Tata Power, ABB, and EV manufacturers.'],
    workLifeBalance: 'Average',
    classification: 'technical'
  },
  {
    id: 'chemical_engineer',
    streamId: 'science_pcm',
    title: 'Chemical & Material Process Engineer',
    shortDescription: 'Scale chemical formulations from micro-labs into industrial petrochemical, pharma, or material plants.',
    longDescription: 'Chemical Engineers translate laboratory discoveries into mass-market products. They design industrial reactors, manage heat and mass transfers, optimize chemical processes, and ensure clean environmental treatment of wastewater and byproducts in refineries and factories.',
    requiredEducation: 'B.Tech / B.E. in Chemical Engineering.',
    durationYears: '4 Years (Post-12th)',
    demandLevel: 'High',
    keySkills: ['Process Modeling & Simulation (Aspen Plus)', 'Chemical Reaction Kinetics', 'Fluid Dynamics & Thermodynamics', 'Industrial Material Handling', 'Safety Hazard Auditing'],
    salaryInsights: {
      entry: 5.0,
      mid: 11.8,
      senior: 26.5
    },
    careerPath: [
      'Choose Science (PCM) in 11th & 12th.',
      'Score high ranks in national or regional engineering examinations.',
      'Pursue a B.Tech / B.E. in Chemical Engineering.',
      'Complete lab simulations and secure structural plant-based internships.',
      'Start as a Graduate Process Engineer inside chemical plants or oil refineries.'
    ],
    pros: [
      'Multi-industry demand: can work in Petroleum, Pharmaceuticals, Cosmetics, Energy, or Food processing.',
      'High starting salary with exceptional career scale potential in global MNCs.',
      'Direct role in designing eco-friendly chemical manufacturing and carbon-capture processes.'
    ],
    topEmployers: ['Reliance Industries, ONGC, Indian Oil, Shell, BASF, and pharmaceutical manufacturers.'],
    workLifeBalance: 'Average',
    classification: 'technical'
  },
  {
    id: 'biotech_engineer',
    streamId: 'science_pcm',
    title: 'Biotech & Bioinformatics Systems Engineer',
    shortDescription: 'Apply mechanical and electrical coding to edit genes, synthesize tissues, and develop medical implants.',
    longDescription: 'Biotech Engineers design technological tools to manipulate and enhance biological systems. They build computational gene alignment models (Bioinformatics), engineer biomechanical prosthetics, design high-yield bioreactor tanks, and create cell-scale drug delivery devices.',
    requiredEducation: 'B.Tech in Biotechnology, Biomedical Engineering, or Bioinformatics.',
    durationYears: '4 Years (Post-12th)',
    demandLevel: 'High',
    keySkills: ['Computational Bioinformatics & Python', 'Biomechanical Materials', 'Bioreactor Design', 'Genetic Assembly Modeling', 'Clinical Instrumentation'],
    salaryInsights: {
      entry: 4.8,
      mid: 11.2,
      senior: 24.5
    },
    careerPath: [
      'Choose Science (PCM or PCB) in 11th & 12th.',
      'Earn a B.Tech in Biotechnology or Biomedical Engineering.',
      'Learn key computational tools for DNA sequencing and data-science analytics.',
      'Complete clinical internships and biological laboratory projects.',
      'Join pharmaceutical developers, medical instrument manufacturers, or proceed to clinical research.'
    ],
    pros: [
      'Exciting bridge of biological miracles and computing, leading the health-tech revolution.',
      'Highly intellectual, research-centric field with massive international funding.',
      'Direct structural impact on solving human aging, genetic disorders, and synthetic food scarcity.'
    ],
    topEmployers: ['Biocon, Serum Institute of India, GE Healthcare, Siemens Healthineers, and genetic research institutes.'],
    workLifeBalance: 'Good',
    classification: 'technical'
  },
  {
    id: 'marine_engineer',
    streamId: 'science_pcm',
    title: 'Marine & Naval Propulsion Engineer',
    shortDescription: 'Design, repair, and operate heavy propulsion engines and mechanical decks on cargo ships and submarines.',
    longDescription: 'Marine Engineers are technical officers who run ships. They design hull mechanics, maintain heavy diesel propulsion engines, coordinate electrical steering controls, and repair onboard cooling systems during long, deep-ocean transits.',
    requiredEducation: 'B.Tech in Marine Engineering or Naval Architecture, followed by clearing the Class IV MEO exam.',
    durationYears: '4 Years (Post-12th)',
    demandLevel: 'High',
    keySkills: ['Marine Propulsion Systems', 'Ship Auxiliary Machinery', 'Naval Fluid Hydraulics', 'Ocean Safety Protocols', 'Heavy Metal Fabrication'],
    salaryInsights: {
      entry: 6.0,  // Often tax-free on international vessels
      mid: 15.0,
      senior: 35.0
    },
    careerPath: [
      'Choose Science (PCM) in 11th & 12th.',
      'Pass the IMU CET (Indian Maritime University) entrance exam.',
      'Obtain a B.Tech in Marine Engineering.',
      'Undergo pre-sea mandatory training and secure sponsorships from shipping lines.',
      'Board merchant vessels as a Junior Engineer, clearing marine exams to become Chief Engineer.'
    ],
    pros: [
      'Exceptional international travel opportunities while earning competitive, tax-free offshore salaries.',
      'Rapid career advancement with structured government licensing examinations.',
      'Unique, highly adventurous lifestyle working in global ocean environments.'
    ],
    topEmployers: ['Maersk Line, Chevron Shipping, Anglo-Eastern Group, Fleet Management, and Indian Navy.'],
    workLifeBalance: 'Challenging',
    classification: 'technical'
  },
  {
    id: 'agricultural_engineer',
    streamId: 'science_pcm',
    title: 'Agricultural & Precision Farming Engineer',
    shortDescription: 'Apply mechanical and computing technologies to design farming tractors, soil hydraulics, and smart greenhouses.',
    longDescription: 'Agricultural Engineers design machinery, processes, and structures that improve the efficiency of farming. They develop automated harvesters, smart drip irrigation networks, GPS-guided drones for fertilizer mapping, and eco-friendly food processing lines.',
    requiredEducation: 'B.Tech / B.E. in Agricultural Engineering.',
    durationYears: '4 Years (Post-12th)',
    demandLevel: 'Moderate',
    keySkills: ['Farm Machinery CAD', 'Hydrology & Soil Mechanics', 'IoT Farming Systems', 'Post-Harvest Processing', 'Renewable Energy Systems'],
    salaryInsights: {
      entry: 3.8,
      mid: 8.2,
      senior: 18.5
    },
    careerPath: [
      'Choose Science (PCM or PCB) in 11th & 12th.',
      'Pass regional or national state engineering tests.',
      'Pursue a B.Tech in Agricultural Engineering.',
      'Intern in irrigation boards or heavy tractor manufacturing yards.',
      'Join agricultural equipment firms or public watershed boards as a Project Engineer.'
    ],
    pros: [
      'Direct role in securing global food supplies and driving sustainable green agricultural revolutions.',
      'Excellent self-employment potential advising cooperatives or setting up tech-driven organic farms.',
      'Balanced mix of indoor engineering designs and outdoor trial field studies.'
    ],
    topEmployers: ['Mahindra Tractors, John Deere, Jain Irrigation Systems, NABARD, and Food Processing Boards.'],
    workLifeBalance: 'Good',
    classification: 'technical'
  },
  {
    id: 'mining_engineer',
    streamId: 'science_pcm',
    title: 'Mining & Geological Extraction Engineer',
    shortDescription: 'Design safe underground/open-cast mine shafts, evaluate mineral veins, and oversee excavation logistics.',
    longDescription: 'Mining Engineers plan, design, and supervise the extraction of coal, iron, gold, and other minerals from underground or open-pit mines. They ensure geological structural safety, manage massive robotic dump trucks, and direct safety protocols to protect workers.',
    requiredEducation: 'B.Tech / B.E. in Mining Engineering.',
    durationYears: '4 Years (Post-12th)',
    demandLevel: 'High',
    keySkills: ['Mine Ventilation & CAD Design', 'Rock Mechanics & Geotechnics', 'Explosives Engineering', 'Safety Hazard Control', 'Mineral Processing Tech'],
    salaryInsights: {
      entry: 5.2,
      mid: 11.5,
      senior: 25.0
    },
    careerPath: [
      'Choose Science (PCM) in 11th & 12th.',
      'Pass national engineering screening exams (JEE Main/GATE).',
      'Earn a B.Tech in Mining Engineering.',
      'Undergo mandatory first-aid and safety certifications under mineral boards.',
      'Begin as a Mine Engineer Trainee on-site, progressing to Mine Manager or Operations Chief.'
    ],
    pros: [
      'Highly stable field with massive heavy industry scale and strong government backing.',
      'Excellent financial allowances and field perks for working in mineral-rich hubs.',
      'Opportunities to manage some of the largest heavy-duty robotic machines on earth.'
    ],
    topEmployers: ['Coal India Limited (CIL), Tata Steel, Vedanta Resources, Hindustan Zinc, and Rio Tinto.'],
    workLifeBalance: 'Challenging',
    classification: 'technical'
  },
  {
    id: 'industrial_engineer',
    streamId: 'science_pcm',
    title: 'Industrial & Supply Chain Systems Engineer',
    shortDescription: 'Analyze business logistics, optimize assembly line workflows, and design efficient warehouse floors.',
    longDescription: 'Industrial Engineers are efficiency scientists. They study how people, machines, and materials interact to eliminate waste. They design lean manufacturing assembly floors, optimize Amazon-scale warehouse storage maps, and run simulations to expedite airport luggage transits.',
    requiredEducation: 'B.Tech in Industrial Engineering, Production Engineering, or Operations Research.',
    durationYears: '4 Years (Post-12th)',
    demandLevel: 'Very High',
    keySkills: ['Operations Research & Linear Programming', 'Six Sigma Quality Standards', 'Factory Simulation Software (FlexSim)', 'Logistics & Inventory Valuation', 'Workflow Optimization'],
    salaryInsights: {
      entry: 5.0,
      mid: 12.2,
      senior: 28.0
    },
    careerPath: [
      'Choose Science (PCM) or Commerce (with Maths) in 11th & 12th.',
      'Earn a B.Tech in Industrial Engineering or Production Engineering.',
      'Complete Six Sigma Green Belt certifications.',
      'Intern at automotive factories or heavy-demand e-commerce logistics centers.',
      'Join as a Logistics or Operations Analyst, progressing to Supply Chain Director.'
    ],
    pros: [
      'Fascinating blend of hard physical engineering, statistical analytics, and general business management.',
      'Highly valued in diverse sectors from automotive factories and e-commerce to consulting firms.',
      'Excellent lifestyle with standard office environments and structured working timetables.'
    ],
    topEmployers: ['Amazon, DHL, Maruti Suzuki, McKinsey & Company, Apple, and supply-chain logistics hubs.'],
    workLifeBalance: 'Good',
    classification: 'business'
  },
  {
    id: 'robotics_engineer',
    streamId: 'science_pcm',
    title: 'Robotics & Mechatronics Systems Engineer',
    shortDescription: 'Combine mechanical joints, microcontrollers, computer vision, and AI to program robots and autonomous vehicles.',
    longDescription: 'Robotics Engineers design automated machines that mimic human movements and reasoning. They combine mechanical structures, sensory circuits, and artificial intelligence models to build surgical arms, factory assembly bots, drone quadcopters, and self-driving automobiles.',
    requiredEducation: 'B.Tech in Robotics Engineering, Mechatronics, or Electronics and Computer Science.',
    durationYears: '4 Years (Post-12th)',
    demandLevel: 'Very High',
    keySkills: ['Kinematics & Microcontrollers', 'C++ / Python Programming', 'ROS (Robot Operating System)', 'Computer Vision & Deep Learning', 'Sensors Integration'],
    salaryInsights: {
      entry: 6.0,
      mid: 14.5,
      senior: 32.0
    },
    careerPath: [
      'Choose Science (PCM) in 11th & 12th.',
      'Earn a B.Tech in Robotics, Mechatronics, or Electronics Engineering.',
      'Build physical drone and robotic arm projects using Arduino/Raspberry Pi.',
      'Participate in national robotics competitions like Robocon.',
      'Join robotic automation startups, drone firms, or automotive R&D sectors.'
    ],
    pros: [
      'Extremely exciting, highly futuristic field that sits at the absolute intersection of physical and virtual technology.',
      'Booming global market demand for automated industrial warehouse, logistics, and medical surgery systems.',
      'Deeply creative work designing machines that actively sense and modify the real world.'
    ],
    topEmployers: ['Tesla, Boston Dynamics, FANUC, DRDO, DJI Drones, and robotic automation startups.'],
    workLifeBalance: 'Average',
    classification: 'technical'
  },
  {
    id: 'data_analyst',
    streamId: 'science_pcm',
    title: 'Data Analyst & Business Intelligence Analyst',
    shortDescription: 'Aggregate corporate metrics, build real-time interactive SQL databases, and craft business dashboard reports.',
    longDescription: 'Data Analysts bridge the gap between technical datasets and corporate leadership. They write SQL queries to clean raw information, build interactive Tableau/PowerBI dashboards, track consumer acquisition trends, and present statistical summaries to help company executives make profitable decisions.',
    requiredEducation: 'B.Sc. in Math/Statistics, B.Com in Analytics, or B.Tech in Computer Science.',
    durationYears: '3 to 4 Years (Post-12th)',
    demandLevel: 'Very High',
    keySkills: ['SQL Database Management', 'Excel & Advanced Formulas', 'Data Visualization (Tableau, PowerBI)', 'Python (Pandas / NumPy)', 'Business KPIs & Metrics'],
    salaryInsights: {
      entry: 4.5,
      mid: 10.0,
      senior: 22.0
    },
    careerPath: [
      'Choose Commerce or Science in 11th & 12th.',
      'Obtain a bachelor degree in Commerce, Statistics, Economics, or Computer Science.',
      'Complete specialized certifications in SQL, Python, and Dashboarding tools.',
      'Build a portfolio displaying interactive visual reports of open-source datasets on GitHub.',
      'Join a corporate enterprise as a Junior Data Analyst, moving into Senior BI Developer.'
    ],
    pros: [
      'Fast entry into the tech and corporate intelligence sector without needing highly complex software engineering degrees.',
      'Excellent desk-based environment with highly structured, predictable working hours.',
      'Highly transferable skills usable in any domain: retail, finance, music, or healthcare.'
    ],
    topEmployers: ['Deloitte, Accenture, JPMorgan Chase, Amazon, TCS, and business consultancies.'],
    workLifeBalance: 'Excellent',
    classification: 'business'
  },
  {
    id: 'petroleum_engineer',
    streamId: 'science_pcm',
    title: 'Petroleum & Drilling Reservoir Engineer',
    shortDescription: 'Locate underground oil and natural gas reserves, design drilling equipment, and optimize extraction yields.',
    longDescription: 'Petroleum Engineers locate, access, and extract oil and natural gas from underground reservoirs. They design drills, manage reservoir fluid dynamics, evaluate well safety, and deploy smart sensors to extract energy reserves safely and with maximum chemical efficiency.',
    requiredEducation: 'B.Tech / B.E. in Petroleum Engineering or Chemical Engineering.',
    durationYears: '4 Years (Post-12th)',
    demandLevel: 'High',
    keySkills: ['Reservoir Geophysics & Modeling', 'Drilling Mechanics', 'Fluid Flow in Porous Media', 'Geological Mapping', 'Industrial Safety Regulations'],
    salaryInsights: {
      entry: 6.5,
      mid: 15.5,
      senior: 38.0
    },
    careerPath: [
      'Choose Science (PCM) in 11th & 12th.',
      'Pass national engineering entrance exams.',
      'Earn a B.Tech in Petroleum Engineering.',
      'Complete safety drill certifications and secure internships on offshore oil rigs.',
      'Join energy conglomerates as a Drilling or Production Engineer.'
    ],
    pros: [
      'Historically one of the absolute highest-paying fields in physical engineering.',
      'Highly global career with frequent relocations to ocean rigs and resource-rich regions.',
      'Opportunities to direct massive scale projects that power cities.'
    ],
    topEmployers: ['ONGC, Schlumberger, Shell, Chevron, Indian Oil, and Halliburton.'],
    workLifeBalance: 'Challenging',
    classification: 'technical'
  },
  {
    id: 'nanotechnology_engineer',
    streamId: 'science_pcm',
    title: 'Nanotechnology & Smart Materials Scientist',
    shortDescription: 'Manipulate molecules and atoms to fabricate smart medical drug capsules, tiny microchips, and carbon fibers.',
    longDescription: 'Nanotechnology Engineers work at the molecular level, manipulating individual atoms to create revolutionary new materials. They develop high-capacity batteries, ultra-strong lightweight carbon composites, cancer-targeting microscopic drug capsules, and ultra-miniaturized electronic transistors.',
    requiredEducation: 'B.Tech / B.Sc. followed by M.Tech / M.Sc. in Nanotechnology or Material Science.',
    durationYears: '4 to 6 Years',
    demandLevel: 'High',
    keySkills: ['Electron Microscopy (SEM/TEM)', 'Nanomaterials Fabrication', 'Solid-State Physics & Chemistry', 'Microfluidics', 'Advanced Laboratory Safety'],
    salaryInsights: {
      entry: 5.5,
      mid: 13.0,
      senior: 28.5
    },
    careerPath: [
      'Choose Science (PCM) in 11th & 12th.',
      'Complete a B.Tech in Chemical, Electronics, or Material Engineering.',
      'Earn a specialized Master\'s or PhD in Nanotechnology or Smart Materials.',
      'Conduct laboratory experiments in cleanroom environments.',
      'Join high-tech research labs, semiconductor manufacturers, or biotech research firms.'
    ],
    pros: [
      'Pioneering, intellectually thrilling research shaping the future of medicine and computing.',
      'Access to state-of-the-art laboratory machinery, electron microscopes, and cleanrooms.',
      'Extremely high valuation in cutting-edge industries like quantum computing and cancer therapies.'
    ],
    topEmployers: ['Intel, Samsung Research, DRDO, CSIR Laboratories, Biotech research labs, and Advanced Materials startups.'],
    workLifeBalance: 'Good',
    classification: 'technical'
  },

  // ==========================================
  // COMPREHENSIVE DIGITAL CREATIVE & ALTERNATIVE CAREERS (VOCATIONAL/HUMANITIES)
  // ==========================================
  {
    id: 'content_creator',
    streamId: 'vocational',
    title: 'Digital Content Creator & YouTuber',
    shortDescription: 'Script, shoot, and edit educational, entertainment, or lifestyle media to build a personal brand and monetize an audience.',
    longDescription: 'Content Creators are modern multimedia entrepreneurs. They identify trending social topics, write engaging scripts, shoot high-definition video assets, edit sound and transitions, and publish content across online media platforms to monetize their audience through brand sponsors, merchandise, and ad revenue.',
    requiredEducation: 'High School complete; B.A. in Media Studies or Mass Communication is helpful but entirely optional.',
    durationYears: 'Self-Determined (usually 1-3 years of consistent building)',
    demandLevel: 'Very High',
    keySkills: ['Video Editing (Premiere, FCP)', 'Creative Scriptwriting & Copywriting', 'On-camera Confidence', 'Audience Analytics & SEO', 'Brand Sponsorship Negotiation'],
    salaryInsights: {
      entry: 2.4,  // Highly variable; starts small, but scales exponentially
      mid: 9.6,
      senior: 36.0  // Virtually unlimited upper ceiling for top-tier creators
    },
    careerPath: [
      'Graduate 10th or 12th in any stream.',
      'Select a specific niche (e.g., tech reviews, travel storytelling, comedy, coding).',
      'Learn basic sound recording, camera handling, and software-based editing.',
      'Build a systematic upload schedule across YouTube, Instagram, or TikTok.',
      'Analyze search algorithms, build community engagement, and transition to a full-time brand studio.'
    ],
    pros: [
      'Complete creative freedom and professional independence; you are your own boss.',
      'Incredible potential to build massive global fame and diversified business assets.',
      'Flexible remote work layout; can record and publish content from absolutely anywhere.'
    ],
    topEmployers: ['Self-employed, digital media houses (Only Much Louder, Pocket Aces), or joining corporate brand creative wings.'],
    workLifeBalance: 'Challenging',
    classification: 'creative'
  },
  {
    id: 'tour_guide',
    streamId: 'vocational',
    title: 'Tourism, Travel & Heritage Guide',
    shortDescription: 'Lead international travelers through historic monuments, explain cultural heritage, and manage travel logistics.',
    longDescription: 'Tourism and Heritage Guides act as storytelling ambassadors for cities and countries. They take tour groups through castles, temples, and natural preserves, explaining geological, historical, and artistic context in multiple languages, while coordinating transit safety and travel logistics.',
    requiredEducation: 'Diploma in Tourism Studies or Regional/National Tourist Guide Licensing (like Ministry of Tourism certification).',
    durationYears: '1 to 2 Years (Post-12th)',
    demandLevel: 'Moderate',
    keySkills: ['Deep Historical & Cultural Knowledge', 'Charismatic Public Speaking', 'Fluency in Foreign Languages', 'First Aid & Emergency Logistics', 'Empathetic Hospitality Etiquette'],
    salaryInsights: {
      entry: 2.2,
      mid: 5.5,
      senior: 12.0  // High earnings in international tips and custom private tours
    },
    careerPath: [
      'Choose Humanities or any stream in 11th & 12th.',
      'Learn a key foreign language (e.g., German, French, Mandarin, Japanese, Spanish).',
      'Earn a Diploma or Bachelor in Tourism Management (BTM) or History.',
      'Enroll in regional tourism board licensing classes and pass the official guide examination.',
      'Register with travel agencies or list online as an independent private boutique guide.'
    ],
    pros: [
      'Wonderful, highly active career for people who love traveling, history, and socializing with diverse foreign people.',
      'Very low office stress; your office is beautiful heritage palaces, museums, and natural parks.',
      'Excellent cash tips and freelance independence in world-class travel hubs.'
    ],
    topEmployers: ['Thomas Cook, SOTC Travel, Cox & Kings, State Tourism Boards, Luxury cruise lines, and independent private operations.'],
    workLifeBalance: 'Good',
    classification: 'social'
  },
  {
    id: 'fashion_designer',
    streamId: 'vocational',
    title: 'Fashion Designer & Apparel Stylist',
    shortDescription: 'Sketch clothing apparel lines, choose textile draping fabrics, and coordinate runway modeling sessions.',
    longDescription: 'Fashion Designers create original clothing, accessories, and footwear. They analyze global color trends, sketch digital design templates, source suitable fabrics and buttons, construct prototypes on sewing mannequins, and coordinate with models and tailors to produce high-end haute couture or retail consumer garments.',
    requiredEducation: 'Bachelor of Design (B.Des) or Diploma in Fashion Technology (from NIFT, NID, etc.).',
    durationYears: '3 to 4 Years (Post-12th)',
    demandLevel: 'High',
    keySkills: ['Apparel Sketching & CAD (Illustrator)', 'Textile Draping & Sewing', 'Knowledge of Garment Construction', 'Global Fashion Trends Analysis', 'Visual Brand Merchandising'],
    salaryInsights: {
      entry: 3.6,
      mid: 8.5,
      senior: 21.0
    },
    careerPath: [
      'Graduate 10th or 12th in any stream.',
      'Crack fashion entrance examinations (like NIFT, NID, or UCEED).',
      'Pursue a B.Des or Diploma in Fashion Design.',
      'Complete extensive apprenticeships under established national couturiers and fashion houses.',
      'Create a physical portfolio of custom collections and launch an independent clothing line or join a major retail brand.'
    ],
    pros: [
      'High creative prestige, leaving a visual signature on personal styles and luxury garments.',
      'Dynamic, fast-paced environment interacting with luxury models, publishers, and celebrities.',
      'Excellent potential to establish highly profitable luxury boutiques or global lifestyle brands.'
    ],
    topEmployers: ['Aditya Birla Fashion, Zara, Marks & Spencer, designer labels (Sabyasachi, Manish Malhotra), and retail chains.'],
    workLifeBalance: 'Challenging',
    classification: 'creative'
  },
  {
    id: 'graphic_designer',
    streamId: 'vocational',
    title: 'Graphic Designer & Visual Illustrator',
    shortDescription: 'Create corporate color typography schemes, brand vector logos, and visual digital advertising designs.',
    longDescription: 'Graphic Designers translate business concepts into eye-catching visual arts. They design company brand manuals, vector logos, web banners, product packages, and digital magazine layouts, balancing visual aesthetics with communication layout psychology.',
    requiredEducation: 'Diploma or B.Des in Graphic Design / Communication Design, or self-taught with a design portfolio.',
    durationYears: '2 to 4 Years',
    demandLevel: 'Very High',
    keySkills: ['Adobe Photoshop, Illustrator & InDesign', 'Typography & Color Systems', 'Visual Branding & Merchandising', 'Vector Art & Digital Illustration', 'Layout Architecture'],
    salaryInsights: {
      entry: 3.2,
      mid: 7.5,
      senior: 16.5
    },
    careerPath: [
      'Complete 10th or 12th grade in any stream.',
      'Obtain a BFA (Fine Arts) or B.Des in Communication Design, or learn online.',
      'Master professional raster and vector graphic editing software.',
      'Build an elegant portfolio (on Behance/Dribbble) showcasing logos, typography, and visual brand layouts.',
      'Join creative advertising agencies, tech companies, or consult freelance global clients.'
    ],
    pros: [
      'Massive remote work flexibility and high volume of freelance contracts globally.',
      'Highly creative, non-code digital tech path that is easy to enter based purely on visual merit.',
      'Deeply rewarding seeing your visual illustrations on actual physical billboard signs and product packaging.'
    ],
    topEmployers: ['Advertising agencies (Ogilvy, Leo Burnett), Tech MNCs, Publishing houses, and digital marketing studios.'],
    workLifeBalance: 'Good',
    classification: 'creative'
  },
  {
    id: 'interior_designer',
    streamId: 'vocational',
    title: 'Interior & Residential Spatial Designer',
    shortDescription: 'Plan color palettes, specify furniture placements, and optimize internal lighting for homes and offices.',
    longDescription: 'Interior Designers plan and style the interior layouts of residential, corporate, and retail buildings. They balance structural space constraints, specify aesthetic furniture and textile placements, coordinate mood lighting, and oversee carpenters to make environments safe, functional, and beautiful.',
    requiredEducation: 'B.Des in Interior Design, or Diploma in Interior Space Designing.',
    durationYears: '3 to 4 Years (Post-12th)',
    demandLevel: 'High',
    keySkills: ['Interior Space CAD & SketchUp 3D', 'Color & Lighting Schemes', 'Furniture & Material Sourcing', 'Client Relationship Management', 'Construction Blueprint Reading'],
    salaryInsights: {
      entry: 3.5,
      mid: 8.0,
      senior: 19.5
    },
    careerPath: [
      'Graduate 10th or 12th in any stream.',
      'Pursue a B.Des or professional diploma in Interior Design.',
      'Learn 3D rendering and drafting softwares (AutoCAD, SketchUp, V-Ray).',
      'Intern at active architectural or design firms sourcing materials and managing contractors.',
      'Join commercial design cells or launch your own lucrative interior styling agency.'
    ],
    pros: [
      'Direct, beautiful creative control in designing luxury physical home and office environments.',
      'Highly profitable commission-based self-employment model sourcing high-end materials.',
      'Active physical workflow, constantly searching for unique furniture, paints, and artworks.'
    ],
    topEmployers: ['Livspace, Homelane, architectural practices, real-estate firms, and private design consultancies.'],
    workLifeBalance: 'Average',
    classification: 'creative'
  },
  {
    id: 'professional_gamer',
    streamId: 'vocational',
    title: 'Professional Esports Player & Streamer',
    shortDescription: 'Compete in high-stakes regional/international gaming tournaments and stream live tactical gameplay.',
    longDescription: 'Esports Athletes train intensively in competitive multiplayer video games (like shooting, strategy, or fighting arenas). They study tactical game mechanics, build team coordination, compete in multi-million dollar arena tournaments, and stream interactive gameplay on Twitch/YouTube to monetize a digital fanbase.',
    requiredEducation: 'No formal degrees; requires exceptional muscle reflexes and tactical gaming coordination.',
    durationYears: 'Self-Driven (highly competitive fast-entry pipeline)',
    demandLevel: 'Moderate',
    keySkills: ['High-Speed Cognitive Reflexes', 'Arena Tactical Strategy & Positioning', 'Live Streaming & Commentary', 'Audience Engagement', 'Extreme Stress Resilience'],
    salaryInsights: {
      entry: 1.8,  // Highly dependent on team salaries, prize pools, and subscriptions
      mid: 6.0,
      senior: 24.0
    },
    careerPath: [
      'Choose any stream in school.',
      'Focus on a single competitive esport title (e.g., Valorant, BGMI, Dota, League of Legends).',
      'Climb the online matchmaking ladder to reach top national rankings.',
      'Join junior competitive rosters, participate in community scrims, and secure signings with professional Esports organizations.',
      'Simultaneously stream your gameplay and build a personal digital brand.'
    ],
    pros: [
      'Earn substantial money doing what you are incredibly passionate about: playing video games.',
      'Travel the world for global arena LAN finals, sponsored fully by gaming conglomerates.',
      'Join the rapidly expanding gaming ecosystem with options to transition into coaching or commentary.'
    ],
    topEmployers: ['Esports organizations (S8UL, Global Esports, Team Liquid, Fnatic), gaming publishers, and hardware sponsors.'],
    workLifeBalance: 'Challenging',
    classification: 'creative'
  },
  {
    id: 'sound_engineer',
    streamId: 'vocational',
    title: 'Sound Engineer & Music Producer',
    shortDescription: 'Record, mix, and master audio tracks, design cinematic soundscapes, and produce music beats in studios.',
    longDescription: 'Sound Engineers manage the physical and digital recording of sound. They configure microphones inside studios, mix vocal tracks, apply acoustic effects, design background sounds for movies (Foley), and master master-tracks for global music stream distribution.',
    requiredEducation: 'Diploma in Audio Engineering, Music Production, or Sound Recording.',
    durationYears: '1 to 2 Years',
    demandLevel: 'High',
    keySkills: ['Digital Audio Workstations (ProTools, Logic, Ableton)', 'Studio Acoustics & Mic Placements', 'EQ & Dynamic Processing', 'Sound Synthesis & Beat-making', 'Pristine Pitch Hearing'],
    salaryInsights: {
      entry: 3.0,
      mid: 7.8,
      senior: 18.0
    },
    careerPath: [
      'Complete high school in any stream.',
      'Enroll in specialized music academies or sound recording diplomas.',
      'Master professional DAW softwares, synthesisers, and physical mixing desks.',
      'Intern as an assistant recorder in local music studios or post-production movie booths.',
      'Offer independent mixing services, produce custom beats, or join media houses as a Lead Audio Engineer.'
    ],
    pros: [
      'A deeply artistic, sensory career working with musicians, vocalists, and movie directors.',
      'Highly viable freelance career, selling music loops and mixing audio from home setups.',
      'Exciting tech-art hybrid keeping you at the bleeding edge of acoustic technology.'
    ],
    topEmployers: ['Film recording studios, music labels (T-Series, Sony), broadcast stations, game developers, and freelance platforms.'],
    workLifeBalance: 'Average',
    classification: 'creative'
  },
  {
    id: 'event_planner',
    streamId: 'vocational',
    title: 'Luxury Event & Wedding Planner',
    shortDescription: 'Coordinate banquet bookings, manage vendor contracts, design themes, and coordinate large guest gatherings.',
    longDescription: 'Event Planners structure, organize, and execute large corporate conferences, product launches, music festivals, and luxury weddings. They manage logistics, negotiate vendor rates, coordinate catering, handle staging and lighting architectures, and ensure guest protocols run flawlessly.',
    requiredEducation: 'Diploma or MBA in Event Management / Public Relations.',
    durationYears: '1 to 3 Years',
    demandLevel: 'High',
    keySkills: ['Budget Allocation & Negotiations', 'Vendor & Logistics Management', 'Spatial Design & Decoration Coordination', 'High Stress Problem Solving', 'Corporate PR Communication'],
    salaryInsights: {
      entry: 3.0,
      mid: 8.2,
      senior: 20.0
    },
    careerPath: [
      'Choose Commerce or Humanities in 11th & 12th.',
      'Earn a Diploma or BBA in Event Management or Public Relations.',
      'Intern at wedding or corporate event agencies, running ground coordination and vendor liaison.',
      'Build a strong network of florists, chefs, sound rental agencies, and premium hotel banquets.',
      'Become an Event Director or launch your own lucrative luxury event planning venture.'
    ],
    pros: [
      'High-energy, highly interactive lifestyle organizing beautiful luxury festivals and celebrations.',
      'Extremely high profit margins on custom high-budget weddings and corporate galas.',
      'Direct role in seeing months of logistical design translate into a flawless event.'
    ],
    topEmployers: ['Event agencies (Wizcraft, DNA Networks), luxury hotel chains, corporate PR departments, and wedding boutiques.'],
    workLifeBalance: 'Challenging',
    classification: 'business'
  },
  {
    id: 'film_director',
    streamId: 'humanities',
    title: 'Film Director & Cinematographer',
    shortDescription: 'Script visual story arcs, audition acting casts, direct camera angles, and coordinate overall cinematic production.',
    longDescription: 'Film Directors are the ultimate visual storytellers. They read scripts, storyboard scene shots, audition acting casts, supervise camera placements and lighting designs, and direct actors to translate a written story into an immersive, emotional movie, commercial, or web series.',
    requiredEducation: 'Degree or Diploma in Filmmaking, Cinematography, or Direction (e.g., from FTII, SRFTI), or hands-on crew experience.',
    durationYears: '3 to 4 Years',
    demandLevel: 'Moderate',
    keySkills: ['Visual Storyboarding & Framing', 'Actor Direction & Creative Empathy', 'Cinematography & Lighting Physics', 'Screenwriting & Script Analysis', 'Post-production Supervision'],
    salaryInsights: {
      entry: 2.4,  // Highly project-dependent; crew pay starts low
      mid: 9.0,
      senior: 35.0  // Unlimited earnings for hit movie directors
    },
    careerPath: [
      'Choose Humanities or Arts in 11th & 12th.',
      'Enroll in professional film academies or start shooting independent short films with basic cameras.',
      'Work as an Assistant Director (AD) or camera assistant in active commercial production crews.',
      'Direct corporate ads, short films, or music videos to build a robust directing showreel.',
      'Pitch script concepts to producers and studios to secure funding for feature-length cinema or web series.'
    ],
    pros: [
      'Arguably the ultimate creative career, bringing your deep internal imagination to life on theater screens.',
      'Massive artistic prestige and ability to influence global cultural ideas and social perspectives.',
      'Highly collaborative work alongside talented actors, animators, and musicians.'
    ],
    topEmployers: ['Movie production studios (Yash Raj Films, Dharma Productions), OTT networks (Netflix, Amazon Prime), and commercial agencies.'],
    workLifeBalance: 'Challenging',
    classification: 'creative'
  },
  {
    id: 'creative_writer',
    streamId: 'humanities',
    title: 'Creative Writer, Copywriter & Author',
    shortDescription: 'Draft novels, script television screens, write high-converting copy for marketing brands, and publish columns.',
    longDescription: 'Creative Writers construct stories, characters, and informational articles. They write fictional novels, script television series, write high-impact marketing ad copies that persuade consumers to buy products (Copywriting), and compose essays for print and digital publishing houses.',
    requiredEducation: 'B.A. / M.A. in English Literature, Journalism, or Creative Writing (helpful but completely optional).',
    durationYears: '3 Years (Undergraduate degree)',
    demandLevel: 'High',
    keySkills: ['Immersive Storytelling & Prose', 'Advertising Copywriting Psychology', 'Exhaustive Vocabulary & Grammar', 'Creative Ideation & Structuring', 'Proofreading & Editing'],
    salaryInsights: {
      entry: 3.0,
      mid: 7.2,
      senior: 16.5
    },
    careerPath: [
      'Choose Humanities / English in 11th & 12th.',
      'Pursue a Bachelor in English Literature, Journalism, or Creative Writing.',
      'Draft stories, maintain a digital blog, or write freelance articles.',
      'Learn SEO and brand copywriting layouts.',
      'Join advertising agencies as a Copywriter, pitch scripts to studios, or write novels to secure book deals.'
    ],
    pros: [
      'Complete freedom of schedule; can write novels and copy from a beach or coffee shop.',
      'Excellent freelance flexibility, securing global remote contracts on international copy platforms.',
      'Satisfying creative outlet seeing your stories published or your slogans driving national brand campaigns.'
    ],
    topEmployers: ['Ad agencies (Ogilvy, DDB), publishing houses (Penguin, HarperCollins), tech firms, film crews, and independent self-publishing.'],
    workLifeBalance: 'Excellent',
    classification: 'creative'
  },
  {
    id: 'makeup_artist',
    streamId: 'vocational',
    title: 'Professional Makeup & SFX Artist',
    shortDescription: 'Apply facial beauty cosmetics, design prosthetic wounds for sci-fi cinema, and style models for commercial photography.',
    longDescription: 'Makeup Artists design visual facial appearances. They apply high-definition cosmetics for weddings and runway fashion, and construct complex silicon prosthetics, scars, and alien skin structures (SFX Makeup) for horror and sci-fi movie productions.',
    requiredEducation: 'Vocational Certification or Diploma in Cosmetology, Hair Styling, and SFX Makeup.',
    durationYears: '6 Months to 1 Year',
    demandLevel: 'High',
    keySkills: ['Cosmetics Application Techniques', 'SFX Prosthetic Sculpting & Molding', 'Knowledge of Color Theory & Lighting', 'Skin Anatomy & Product Safety', 'Extreme Creative Detail'],
    salaryInsights: {
      entry: 2.4,
      mid: 6.5,
      senior: 15.0  // Highly lucrative in bridal and film shooting contracts
    },
    careerPath: [
      'Complete 10th or 12th in any stream.',
      'Enroll in accredited cosmetology or cinematic makeup academies.',
      'Build a portfolio displaying beauty and SFX creations on Instagram and digital catalogs.',
      'Intern as an assistant under senior artists on film sets or wedding events.',
      'Launch an independent bridal salon or register as a freelance cinematic makeup artist.'
    ],
    pros: [
      'A highly artistic, tactile vocational trade that is fully based on visual portfolio merit.',
      'Outstanding self-employment income, earning large premium fees for bridal weddings.',
      'Fun, highly energetic workflow preparing actors and models right before camera shoots.'
    ],
    topEmployers: ['Film crews, theatrical productions, bridal boutiques, fashion magazines, cosmetic brands (L’Oreal, MAC), and private salons.'],
    workLifeBalance: 'Good',
    classification: 'creative'
  },
  {
    id: 'travel_vlogger',
    streamId: 'vocational',
    title: 'Adventure Travel Vlogger & Writer',
    shortDescription: 'Document offbeat travel destinations, write cultural travel articles, and edit cinematic travel videos.',
    longDescription: 'Travel Vloggers explore remote tourist sites, coordinate travel filming gear under varying climates, write cultural guides, and produce highly visual vlog episodes to build a dedicated digital following and monetize via brand sponsorships, tourism boards, and hotels.',
    requiredEducation: 'No formal degrees; requires a deep passion for exploration and high digital storytelling skills.',
    durationYears: '1 to 3 Years of systematic audience building',
    demandLevel: 'Moderate',
    keySkills: ['Cinematic Video Editing & Drone Operation', 'Travel Writing & Storytelling', 'Foreign Culture Adaptation', 'Logistics Planning', 'Social Media Monetization'],
    salaryInsights: {
      entry: 1.8,
      mid: 6.8,
      senior: 22.0
    },
    careerPath: [
      'Complete school in any stream.',
      'Learn basic camera cinematography, drone handling, and editing programs.',
      'Save budget to begin backpacking and documenting local offbeat sites.',
      'Build highly visual video journals across digital platforms (YouTube, Instagram).',
      'Collaborate with hostel chains, travel equipment brands, and national tourism boards.'
    ],
    pros: [
      'The ultimate adventure lifestyle, traveling the globe and seeing beautiful natural wonders paid by sponsors.',
      'High creative independence, designing your own routes and cultural topics.',
      'Deep personal expansion discovering foreign languages, cuisines, and historical communities.'
    ],
    topEmployers: ['Self-employed, travel channels (National Geographic, Discovery), tourism ministries, and travel magazines.'],
    workLifeBalance: 'Challenging',
    classification: 'creative'
  },
  {
    id: 'photography_professional',
    streamId: 'vocational',
    title: 'Commercial Photographer & Photojournalist',
    shortDescription: 'Capture high-resolution commercial products, shoot wildlife spreads, edit lighting dynamics, and publish news snapshots.',
    longDescription: 'Professional Photographers use high-end cameras and studio lighting equipment to capture visual images. They specialize in Product photography, Fashion catalogs, Wedding documentation, Wildlife features, or ground-level Photojournalism, managing post-production image retouching files.',
    requiredEducation: 'Diploma or Bachelor of Fine Arts (BFA) in Photography.',
    durationYears: '1 to 3 Years (Post-12th)',
    demandLevel: 'High',
    keySkills: ['DSLR/Mirrorless Camera Physics', 'Studio Lighting Systems (Strobes, Reflectors)', 'Adobe Lightroom & Photoshop Retouching', 'Visual Framing & Composition', 'Client Direction'],
    salaryInsights: {
      entry: 2.8,
      mid: 7.0,
      senior: 16.0
    },
    careerPath: [
      'Complete school in any stream.',
      'Enroll in photography certifications or pursue a BFA in digital arts.',
      'Master lighting setups, color grading, and framing aesthetics.',
      'Assist senior photographers in commercial studios or document municipal events.',
      'Publish photography spreads online and establish an independent boutique commercial studio.'
    ],
    pros: [
      'Deeply creative, visually gratifying career, capturing split-second memories and raw beauty.',
      'Excellent freelance flexibility, taking client contracts across weddings, products, and travel sectors.',
      'Opportunities to travel to remote natural sites or high-profile fashion events.'
    ],
    topEmployers: ['Fashion magazines (Vogue), e-commerce portals, advertising agencies, news publishers, and private studios.'],
    workLifeBalance: 'Good',
    classification: 'creative'
  },
  {
    id: 'voice_over_artist',
    streamId: 'vocational',
    title: 'Voice-Over Artist & Podcaster',
    shortDescription: 'Record commercial vocal narrations, dub cinema voices, and host educational podcast episodes.',
    longDescription: 'Voice Artists use their vocal range and pacing to narrate television advertisements, dub animated characters, read audiobooks, and record automated phone messages. They construct high-quality acoustic home recording booths to deliver clean, raw sound assets.',
    requiredEducation: 'No formal degrees; requires a clear voice, strong pronunciation, and vocal emotional control.',
    durationYears: '1 to 2 Years',
    demandLevel: 'High',
    keySkills: ['Vocal Range & Emotion Control', 'Clean Diction & Accent Modification', 'Microphone Audio Recording', 'Sound Editing (Audacity/Audition)', 'Acoustic Soundproofing Setup'],
    salaryInsights: {
      entry: 2.0,
      mid: 6.2,
      senior: 14.5
    },
    careerPath: [
      'Complete school in any stream.',
      'Take public speaking, theater acting, or vocal modulation classes.',
      'Build a home recording booth with dynamic microphones and acoustics.',
      'Record a "Vocal Reel" showcasing narration, commercial slogans, and voice characters.',
      'Register on digital vocal portals (Fiverr, Voices.com) or audition for commercial dubbing houses.'
    ],
    pros: [
      'Complete location independence, recording vocal assets from a cozy home recording booth.',
      'Very fun, expressive career acting behind microchips and cinema screens.',
      'Great passive scale possibilities recording audiobooks and long-lasting educational clips.'
    ],
    topEmployers: ['Animation studios, commercial advertising agencies, audiobook publishers, localized dubbing groups, and corporate phone services.'],
    workLifeBalance: 'Excellent',
    classification: 'creative'
  },
  {
    id: 'standup_comedian',
    streamId: 'vocational',
    title: 'Stand-up Comedian & Stage Performer',
    shortDescription: 'Write comedic scripts, perform storytelling acts on comedy stages, and host corporate ceremonies.',
    longDescription: 'Stand-up Comedians are structural humorists. They observe social ironies, draft comedic scripts, edit timings, and perform interactive storytelling acts before live audiences. They organize tours, manage social channels, and host events.',
    requiredEducation: 'No academic degrees required; built purely on charisma, stage presence, and continuous open-mic testing.',
    durationYears: '2 to 4 Years of open-mic testing and routine drafting',
    demandLevel: 'Moderate',
    keySkills: ['Comedic Scriptwriting & Timing', 'Stage Charisma & Crowd Control', 'Emotional Storytelling', 'Self-deprecating Humor', 'High Stage Stress Management'],
    salaryInsights: {
      entry: 1.5,  // Highly variable; starts with free open-mics
      mid: 5.5,
      senior: 20.0  // High earnings for ticket-selling touring comedians
    },
    careerPath: [
      'Graduate school in any stream.',
      'Begin writing observational notes, funny ironies, and structural routines.',
      'Perform consistently at local "Open Mic" nights to test jokes and learn stage pacing.',
      'Record your best comedy sets and publish them online to build a digital subscriber base.',
      'Coordinate ticket-selling comedy tours, secure slots in streaming comedy specials, and host corporate events.'
    ],
    pros: [
      'Incredibly personal high performing live, hearing rooms of people laugh at your written jokes.',
      'High creative freedom; you write and perform exactly your own thoughts and stories.',
      'Excellent networking with creators, television networks, and digital publishers.'
    ],
    topEmployers: ['Self-employed, comedy collectives (Nishant Tanwar, Canvas Laugh Club), streaming platforms, and corporate event organizers.'],
    workLifeBalance: 'Challenging',
    classification: 'creative'
  },
  {
    id: 'armed_forces_officer',
    streamId: 'science_pcm',
    title: 'Armed Forces Officer (Air Force Pilot, Navy Fleet & Tech Officer)',
    shortDescription: 'Pilot high-speed supersonic fighter jets, navigate modern warships, or direct complex military defense communications.',
    longDescription: 'Armed Forces Commissioned Officers are elite military leaders serving in the Indian Air Force or Indian Navy. They undergo rigorous training to command advanced mechanical units, pilot combat aircraft, maneuver high-tech guided missile destroyers, or oversee technical aviation and submarine electronics.',
    requiredEducation: 'Pass NDA (Post-12th with PCM) or clear CDS, AFCAT, or direct Technical Entry Scheme (TES) / TGC.',
    durationYears: '3 to 4 Years (Academy Training)',
    demandLevel: 'High',
    keySkills: ['Combat Flight Mechanics & Navigation', 'Naval Fleet Architecture', 'Aviation Electronics & Engineering', 'High-Stress Crisis Management', 'Tactical Intelligence Command'],
    salaryInsights: {
      entry: 10.5,
      mid: 18.0,
      senior: 32.0
    },
    careerPath: [
      'Choose Science (PCM) in 11th & 12th.',
      'Clear the UPSC NDA written examination and clear the 5-day SSB interview board.',
      'For flying branches, pass the specialized CPSS (Computerised Pilot Selection System) test.',
      'For Naval/Air Force engineering entries, clear direct Technical Entry Schemes (TES) or TGC.',
      'Undergo intensive professional officer training at National Defence Academy, INA (Ezhimala), or AFA (Dundigal).',
      'Commission as a Sub-Lieutenant (Navy) or Flying Officer (Air Force), commanding high-tech divisions.'
    ],
    pros: [
      'Extremely high prestige, patriotism, and social honor commanding elite combat units.',
      'Premium lifestyle with subsidized military housing, world-class medical facilities, defense clubs, and canteens.',
      'Dynamic, highly active daily career with opportunities for global military deployments, aviation sports, and deep-sea exploration.'
    ],
    topEmployers: ['Indian Air Force, Indian Navy, Integrated Defence Staff.'],
    workLifeBalance: 'Challenging',
    classification: 'defence'
  },
  {
    id: 'army_infantry_officer',
    streamId: 'humanities',
    title: 'Indian Army Officer (Ground Forces Command & Infantry)',
    shortDescription: 'Command tactical infantry battalions, coordinate border security posts, and direct rescue operations.',
    longDescription: 'Indian Army Officers are elite ground commanders responsible for the sovereignty of national borders. They lead infantry soldiers, armored corps, or artillery regiments, directing tactical maneuvers, high-risk security operations, anti-insurgency activities, and humanitarian disaster rescue missions.',
    requiredEducation: 'UPSC NDA (Post-12th in any stream) or UPSC CDS (Post-Graduation), followed by SSB clearance.',
    durationYears: '3 to 4 Years (Academy Training)',
    demandLevel: 'High',
    keySkills: ['Tactical Combat Command', 'Ground Operations & Logistics', 'Weaponry & Artillery Mechanics', 'Physical Endurance & Drill', 'Crisis Leadership & Motivation'],
    salaryInsights: {
      entry: 10.0,
      mid: 17.5,
      senior: 30.0
    },
    careerPath: [
      'Choose Humanities (or any stream) in 11th & 12th.',
      'Apply and clear the UPSC NDA (National Defence Academy) written exam during 12th or post-12th.',
      'Alternatively, complete graduation in any major and pass the UPSC CDS (Combined Defence Services) exam.',
      'Clear the intensive 5-day Service Selection Board (SSB) interview, medical testing, and merit rankings.',
      'Complete 3-4 years of academic study and tactical military drills at NDA (Pune) and IMA (Dehradun).',
      'Commission as a Lieutenant, taking immediate operational command of a platoon/infantry unit.'
    ],
    pros: [
      'Unmatched leadership responsibility at a young age, directing hundreds of trained soldiers.',
      'Highly honored patriotic identity with deep camaraderie and prestigious officer mess life.',
      'Lifetime financial stability with high government allowances, army club memberships, and comprehensive healthcare.'
    ],
    topEmployers: ['Indian Army, Border Roads Organisation (BRO), National Disaster Response Force (NDRF).'],
    workLifeBalance: 'Challenging',
    classification: 'defence'
  }
];
