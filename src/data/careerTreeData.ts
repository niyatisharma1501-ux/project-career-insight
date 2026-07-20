import { Career } from '../types';

export interface TreeCareerNode {
  id: string;
  label: string;
  type: 'career';
}

export interface TreeCategoryNode {
  id: string;
  label: string;
  type: 'category';
  color: string;
  children: TreeCareerNode[];
}

export interface TreeSpecializationNode {
  id: string;
  label: string;
  type: 'specialization';
  color: string;
  description: string;
  children: TreeCategoryNode[];
}

export interface TreeStreamNode {
  id: string;
  label: string;
  type: 'stream';
  color: string;
  description: string;
  children: (TreeSpecializationNode | TreeCategoryNode)[];
}

export interface TreeRootNode {
  id: string;
  label: string;
  type: 'root';
  description: string;
  children: TreeStreamNode[];
}

export const CAREER_TREE_DATA: TreeRootNode = {
  id: 'class10',
  label: '🎓 Class 10 Crossroads',
  type: 'root',
  description: 'The starting point of all higher education and professional pathways.',
  children: [
    {
      id: 'science',
      label: '🔬 Science Stream',
      type: 'stream',
      color: 'blue',
      description: 'The path of logic, medical analysis, engineering, and empirical research.',
      children: [
        {
          id: 'pcm',
          label: '📐 PCM (Maths Group)',
          type: 'specialization',
          color: 'blue',
          description: 'Physics, Chemistry, and Mathematics. Gateway to engineering and technology.',
          children: [
            {
              id: 'engineering',
              label: '⚙️ Engineering Sector',
              type: 'category',
              color: 'blue',
              children: [
                { id: 'software_engineer', label: '💻 Computer Science Engineer', type: 'career' },
                { id: 'ai_engineer', label: '🤖 AI & Machine Learning Engineer', type: 'career' },
                { id: 'robotics_engineer', label: '🦾 Robotics & Automation Engineer', type: 'career' },
                { id: 'mechanical_engineer', label: '🔧 Mechanical Engineer', type: 'career' },
                { id: 'aerospace_engineer', label: '🚀 Aerospace & Rocket Engineer', type: 'career' },
                { id: 'civil_engineer', label: '🏗️ Civil & Infrastructure Engineer', type: 'career' },
                { id: 'chemical_engineer', label: '🧪 Chemical Engineer', type: 'career' },
                { id: 'petroleum_engineer', label: '⛽ Petroleum Engineer', type: 'career' },
                { id: 'marine_engineer', label: '🛳️ Marine Engineer', type: 'career' },
                { id: 'nuclear_engineer', label: '☢️ Nuclear Engineer', type: 'career' },
              ]
            },
            {
              id: 'pcm_non_eng',
              label: '🚀 Technology & Allied Sciences',
              type: 'category',
              color: 'blue',
              children: [
                { id: 'architect', label: '🏛️ Architect', type: 'career' },
                { id: 'merchant_navy', label: '🛳️ Merchant Navy Officer', type: 'career' },
                { id: 'aviation', label: '✈️ Commercial Pilot / Aviator', type: 'career' },
                { id: 'defence_jobs', label: '🎖️ Defence Services Officer (NDA)', type: 'career' },
                { id: 'data_scientist', label: '📊 Data Scientist', type: 'career' },
                { id: 'cybersecurity', label: '🔒 Cybersecurity & Ethical Hacker', type: 'career' },
                { id: 'game_developer', label: '🎮 Game Developer', type: 'career' },
                { id: 'product_manager', label: '💼 Product Manager', type: 'career' },
                { id: 'finance_pcm', label: '📈 Quantitative Finance Analyst', type: 'career' },
                { id: 'teaching_pcm', label: '🏫 High School Math/Physics Teacher', type: 'career' },
              ]
            }
          ]
        },
        {
          id: 'pcb',
          label: '🧬 PCB (Biology Group)',
          type: 'specialization',
          color: 'emerald',
          description: 'Physics, Chemistry, and Biology. Path of healthcare and organic sciences.',
          children: [
            {
              id: 'pcb_medical',
              label: '🩺 Core Clinical Medicine',
              type: 'category',
              color: 'emerald',
              children: [
                { id: 'mbbs_doctor', label: '🩺 General Surgeon / Doctor (MBBS)', type: 'career' },
                { id: 'dentist', label: '🦷 Dental Surgeon (BDS)', type: 'career' },
                { id: 'ayurveda_doctor', label: '🌿 Ayurveda Practitioner (BAMS)', type: 'career' },
                { id: 'homeopathy_doctor', label: '💧 Homeopath (BHMS)', type: 'career' },
                { id: 'veterinary_doctor', label: '🐾 Veterinary Surgeon (BVSc)', type: 'career' },
              ]
            },
            {
              id: 'pcb_allied',
              label: '🧪 Allied Health & Life Sciences',
              type: 'category',
              color: 'emerald',
              children: [
                { id: 'biotech_scientist', label: '🧬 Biotechnologist', type: 'career' },
                { id: 'biomedical_engineer_pcb', label: '🔬 Biomedical Engineer', type: 'career' },
                { id: 'geneticist', label: '🧬 Genetics Specialist', type: 'career' },
                { id: 'pharmacist', label: '💊 Pharmacist (B.Pharm)', type: 'career' },
                { id: 'nurse', label: '🧑‍⚕️ Professional Registered Nurse', type: 'career' },
                { id: 'physiotherapist', label: '🏃 Physiotherapist (BPT)', type: 'career' },
                { id: 'nutritionist', label: '🍎 Clinical Nutritionist & Dietitian', type: 'career' },
                { id: 'psychologist_pcb', label: '🧠 Clinical Psychologist', type: 'career' },
                { id: 'clinical_researcher', label: '🔬 Clinical Research Associate', type: 'career' },
                { id: 'public_health_expert', label: '🌍 Public Health Epidemiologist', type: 'career' },
                { id: 'medical_scientist', label: '🔬 Medical Laboratory Scientist', type: 'career' },
              ]
            }
          ]
        },
        {
          id: 'pcmb',
          label: '🧬📐 PCMB (Biology & Maths Group)',
          type: 'specialization',
          color: 'indigo',
          description: 'Physics, Chemistry, Maths, and Biology. Offers ultimate cross-disciplinary flexibility.',
          children: [
            {
              id: 'pcmb_interdisciplinary',
              label: '🔬 Interdisciplinary Sciences',
              type: 'category',
              color: 'indigo',
              children: [
                { id: 'biomedical_engineer', label: '🧬 Biomedical Robotics Engineer', type: 'career' },
                { id: 'bioinformatics_analyst', label: '💻 Bioinformatics Research Scientist', type: 'career' },
                { id: 'computational_biologist', label: '🧮 Computational Biologist', type: 'career' },
                { id: 'agricultural_engineer', label: '🚜 Agricultural Systems Engineer', type: 'career' },
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'commerce',
      label: '💰 Commerce Stream',
      type: 'stream',
      color: 'amber',
      description: 'Focused on financial management, business laws, accounting, and economic markets.',
      children: [
        {
          id: 'commerce_finance',
          label: '📈 Professional Finance & Audit',
          type: 'category',
          color: 'amber',
          children: [
            { id: 'chartered_accountant', label: '📊 Chartered Accountant (CA)', type: 'career' },
            { id: 'company_secretary', label: '📜 Company Secretary (CS)', type: 'career' },
            { id: 'cma_officer', label: '📉 Cost & Management Accountant (CMA)', type: 'career' },
            { id: 'auditor', label: '🔎 Corporate Auditor', type: 'career' },
            { id: 'tax_consultant', label: '⚖️ Tax Consultant', type: 'career' },
            { id: 'accountant', label: '📁 Forensic Accountant', type: 'career' },
          ]
        },
        {
          id: 'commerce_banking',
          label: '🏦 Banking & Capital Markets',
          type: 'category',
          color: 'amber',
          children: [
            { id: 'investment_banker', label: '🏦 Investment Banker', type: 'career' },
            { id: 'financial_analyst', label: '📊 Financial Analyst', type: 'career' },
            { id: 'stock_trader', label: '📈 Stock Market & Portfolio Broker', type: 'career' },
            { id: 'insurance_manager', label: '🛡️ Risk Underwriter & Actuary', type: 'career' },
            { id: 'actuary', label: '🧮 Actuarial Analyst', type: 'career' },
          ]
        },
        {
          id: 'commerce_business',
          label: '💼 Business & Management Services',
          type: 'category',
          color: 'amber',
          children: [
            { id: 'business_analyst', label: '📊 Business Intelligence Analyst', type: 'career' },
            { id: 'data_analyst_commerce', label: '📉 Commercial Data Analyst', type: 'career' },
            { id: 'economist', label: '🌍 Econometrician & Researcher', type: 'career' },
            { id: 'entrepreneur', label: '🚀 Startup Founder / Entrepreneur', type: 'career' },
            { id: 'digital_marketer', label: '📣 Digital Marketing Director', type: 'career' },
            { id: 'hr_manager', label: '👥 Human Resources Manager', type: 'career' },
            { id: 'supply_chain_expert', label: '📦 Logistics Planner', type: 'career' },
            { id: 'intl_business_manager', label: '🌐 International Trade Manager', type: 'career' },
            { id: 'retail_manager', label: '🏬 Retail Operations Specialist', type: 'career' },
            { id: 'mba_paths', label: '🎓 MBA Path (Management Trainee)', type: 'career' },
          ]
        }
      ]
    },
    {
      id: 'humanities',
      label: '🎨 Humanities Stream',
      type: 'stream',
      color: 'rose',
      description: 'Critical analysis of society, cultural design, law, literature, and policy.',
      children: [
        {
          id: 'humanities_civil',
          label: '🏛️ Public Service & Civil Policy',
          type: 'category',
          color: 'rose',
          children: [
            { id: 'upsc_officer', label: '🇮🇳 Civil Services Officer (IAS/IPS)', type: 'career' },
            { id: 'diplomat', label: '🌐 Foreign Diplomat (IFS)', type: 'career' },
            { id: 'public_policy_analyst', label: '📋 Public Policy Specialist', type: 'career' },
            { id: 'intl_relations_expert', label: '🌍 International Relations Officer', type: 'career' },
            { id: 'social_worker', label: '🤝 NGO & Social Welfare Director', type: 'career' },
          ]
        },
        {
          id: 'humanities_social_sciences',
          label: '⚖️ Law & Social Sciences',
          type: 'category',
          color: 'rose',
          children: [
            { id: 'lawyer', label: '⚖️ Corporate & Constitutional Lawyer', type: 'career' },
            { id: 'psychologist', label: '🧠 Clinical & Counseling Psychologist', type: 'career' },
            { id: 'political_scientist', label: '🗳️ Political Science Analyst', type: 'career' },
            { id: 'sociologist', label: '👥 Sociological Researcher', type: 'career' },
            { id: 'historian', label: '📚 Historian / Heritage Archivist', type: 'career' },
            { id: 'geographer', label: '🗺️ GIS Analyst & Urban Planner', type: 'career' },
          ]
        },
        {
          id: 'humanities_creative_media',
          label: '🎨 Creative Arts & Digital Media',
          type: 'category',
          color: 'rose',
          children: [
            { id: 'journalist', label: '📰 Investigative Journalist / Editor', type: 'career' },
            { id: 'designer_fashion', label: '👗 Fashion Designer', type: 'career' },
            { id: 'designer_graphic', label: '🎨 Graphic & Brand Designer', type: 'career' },
            { id: 'animator', label: '🎬 3D CGI Animator', type: 'career' },
            { id: 'filmmaker', label: '🎥 Film Director & Producer', type: 'career' },
            { id: 'musician', label: '🎵 Composer & Sound Designer', type: 'career' },
            { id: 'fine_artist', label: '🖼️ Fine Artist & Art Curator', type: 'career' },
            { id: 'content_creator', label: '📹 Digital Content Creator', type: 'career' },
            { id: 'uiux_designer', label: '📱 UI/UX Interface Designer', type: 'career' },
            { id: 'product_designer', label: '📦 Industrial Product Designer', type: 'career' },
            { id: 'languages', label: '🗣️ Translator & Linguist', type: 'career' },
            { id: 'teaching_arts', label: '🏫 High School Humanities Teacher', type: 'career' },
          ]
        }
      ]
    },
    {
      id: 'vocational',
      label: '🛠️ Vocational Stream',
      type: 'stream',
      color: 'purple',
      description: 'Hands-on training, industry certifications, and early career specializations.',
      children: [
        {
          id: 'vocational_hospitality',
          label: '🏨 Service & Leisure Hospitality',
          type: 'category',
          color: 'purple',
          children: [
            { id: 'hotel_manager', label: '🏨 Hotel & Resort General Manager', type: 'career' },
            { id: 'chef', label: '🍳 Executive Head Chef', type: 'career' },
            { id: 'tourism_expert', label: '✈️ Tourism Operations Director', type: 'career' },
            { id: 'event_planner', label: '🎉 Professional Event & Wedding Planner', type: 'career' },
            { id: 'beauty_aesthetician', label: '💄 Professional Makeup Artist', type: 'career' },
            { id: 'fitness_coach', label: '💪 Certified Personal Trainer', type: 'career' },
          ]
        },
        {
          id: 'vocational_technical_crafts',
          label: '🔧 Creative Crafts & Applied Trades',
          type: 'category',
          color: 'purple',
          children: [
            { id: 'interior_designer', label: '🏠 Interior & Space Designer', type: 'career' },
            { id: 'photographer', label: '📷 Commercial & Fashion Photographer', type: 'career' },
            { id: 'automobile_tech', label: '🚗 Automobile Service Technician', type: 'career' },
            { id: 'electrician', label: '⚡ Senior Industrial Electrician', type: 'career' },
            { id: 'mechanic', label: '🔧 Precision Machinist / Mechanic', type: 'career' },
            { id: 'digital_media_crafts', label: '💻 Audio/Video Technical Editor', type: 'career' },
          ]
        },
        {
          id: 'vocational_agro_food',
          label: '🌾 Agriculture & Applied Bio-Trades',
          type: 'category',
          color: 'purple',
          children: [
            { id: 'agriculturist', label: '🌾 Scientific Farming Specialist', type: 'career' },
            { id: 'fisheries_expert', label: '🐟 Aquaculture Specialist', type: 'career' },
            { id: 'food_technologist', label: '🍕 Food Quality & Processing Officer', type: 'career' },
          ]
        }
      ]
    },
    {
      id: 'diploma',
      label: '📜 Diploma Options',
      type: 'stream',
      color: 'teal',
      description: 'Direct skill certificates and engineering polytechnic tracks after Class 10.',
      children: [
        {
          id: 'diploma_polytechnic',
          label: '🏗️ Polytechnic & ITI Technical Tracks',
          type: 'category',
          color: 'teal',
          children: [
            { id: 'polytechnic_cs', label: '💻 Diploma in Computer Application & IT', type: 'career' },
            { id: 'polytechnic_civil', label: '🏗️ Diploma in Civil Engineering', type: 'career' },
            { id: 'polytechnic_electrical', label: '🔌 Diploma in Electrical Engineering', type: 'career' },
            { id: 'polytechnic_mech', label: '⚙️ Diploma in Mechanical Engineering', type: 'career' },
            { id: 'iti_machinist', label: '🔧 ITI Machinist & Precision Fitter', type: 'career' },
          ]
        },
        {
          id: 'diploma_allied',
          label: '📋 Allied Specialty Diplomas',
          type: 'category',
          color: 'teal',
          children: [
            { id: 'diploma_aviation', label: '✈️ Diploma in Ground Services & Cabin Crew', type: 'career' },
            { id: 'diploma_nursing', label: '🧑‍⚕️ Diploma in Nursing Care (GNM)', type: 'career' },
            { id: 'diploma_design', label: '🎨 Diploma in Fashion Design & Styling', type: 'career' },
            { id: 'diploma_hotel', label: '🏨 Diploma in Food & Beverage Operations', type: 'career' },
            { id: 'diploma_animation', label: '🎬 Diploma in Visual Effects (VFX)', type: 'career' },
            { id: 'diploma_pharmacy', label: '💊 Diploma in Pharmacy (D.Pharm)', type: 'career' },
            { id: 'diploma_agriculture', label: '🚜 Diploma in Modern Horticulture', type: 'career' },
          ]
        }
      ]
    }
  ]
};

// Returns robust detailed fallback data for any new node that isn't fully defined in the standard database
export function getFallbackCareerData(id: string): Career {
  const baseTitle = id.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  
  // Custom definitions for high-importance careers
  const specializations: Record<string, Partial<Career>> = {
    software_engineer: {
      title: 'Computer Science Engineer',
      classification: 'technical',
      requiredEducation: 'B.Tech / B.E. in Computer Science',
      durationYears: '4 Years',
      demandLevel: 'Very High',
      keySkills: ['Data Structures & Algorithms', 'Full Stack Development', 'System Design', 'Cloud Computing', 'Git'],
      salaryInsights: { entry: 8, mid: 18, senior: 38 },
      careerPath: ['12th PCM', 'JEE Main / Advanced / State Engineering Entrance', 'B.Tech in CS / IT', 'Junior Software Engineer', 'Senior Engineer / Solutions Architect'],
      topEmployers: ['Google', 'Microsoft', 'Amazon', 'Tata Consultancy Services', 'Infosys', 'Tech Startups'],
      workLifeBalance: 'Good',
      longDescription: 'Computer Science Engineering focuses on software development, algorithmic analysis, cloud systems, and building scalable computer applications to solve global business and consumer challenges.'
    },
    ai_engineer: {
      title: 'Artificial Intelligence Engineer',
      classification: 'technical',
      requiredEducation: 'B.Tech / BS in CS with AI/ML Specialization',
      durationYears: '4 Years',
      demandLevel: 'Very High',
      keySkills: ['Python', 'Deep Learning (PyTorch)', 'TensorFlow', 'Natural Language Processing', 'Data Structures', 'Linear Algebra'],
      salaryInsights: { entry: 10, mid: 22, senior: 45 },
      careerPath: ['12th PCM', 'B.Tech / BS in Computer Science', 'Specialization or Certifications in AI/ML', 'Machine Learning Engineer', 'AI Research Scientist'],
      topEmployers: ['OpenAI', 'Google DeepMind', 'NVIDIA', 'Meta', 'Enterprise Tech Firms'],
      workLifeBalance: 'Average',
      longDescription: 'An AI and Machine Learning Engineer builds smart, predictive systems using neural networks, large language models (LLMs), and advanced statistical models to automate reasoning and visual analysis.'
    },
    robotics_engineer: {
      title: 'Robotics & Automation Engineer',
      classification: 'technical',
      requiredEducation: 'B.Tech in Robotics / Mechatronics / Electrical',
      durationYears: '4 Years',
      demandLevel: 'High',
      keySkills: ['ROS (Robot Operating System)', 'Embedded C++', 'CAD Designing', 'Inverse Kinematics', 'Microcontrollers'],
      salaryInsights: { entry: 6.5, mid: 14, senior: 30 },
      careerPath: ['12th PCM', 'B.Tech in Mechatronics or Robotics', 'Robotics Internships', 'Systems Integrator', 'Senior Robotics Engineer'],
      topEmployers: ['Tesla', 'Boston Dynamics', 'ABB Robotics', 'DRDO', 'Automotive Assembly Plants'],
      workLifeBalance: 'Good',
      longDescription: 'Robotics Engineering combines mechanical, electrical, and computer engineering to design, build, and program autonomous robots, industrial cobots, and automated manufacturing systems.'
    },
    aerospace_engineer: {
      title: 'Aerospace & Rocket Engineer',
      classification: 'technical',
      requiredEducation: 'B.Tech / BS in Aerospace Engineering',
      durationYears: '4 Years',
      demandLevel: 'High',
      keySkills: ['Aerodynamics', 'CFD Analysis', 'Propulsion Systems', 'ANSYS', 'Structural Mechanics'],
      salaryInsights: { entry: 7, mid: 15, senior: 32 },
      careerPath: ['12th PCM', 'GATE / National Exams', 'B.Tech in Aerospace Engineering', 'Scientist SC at ISRO', 'Senior Flight Dynamics Engineer'],
      topEmployers: ['ISRO', 'DRDO', 'Boeing', 'Airbus', 'SpaceX', 'HAL'],
      workLifeBalance: 'Average',
      longDescription: 'Aerospace Engineering covers the science and design of aircraft, launch vehicles, satellites, missiles, and deep space exploration crafts, emphasizing aerodynamic efficiency and extreme safety factors.'
    },
    actuary: {
      title: 'Actuary & Financial Risk Mathematician',
      classification: 'business',
      requiredEducation: 'B.Sc in Actuarial Science / Mathematics + IAI Fellowship',
      durationYears: '3-5 Years',
      demandLevel: 'Very High',
      keySkills: ['Probability & Statistics', 'Risk Modeling', 'R Programming', 'Financial Economics', 'Predictive Analytics'],
      salaryInsights: { entry: 11, mid: 25, senior: 55 },
      careerPath: ['12th Commerce with Math / PCM', 'Clear Actuarial Common Entrance Test (ACET)', 'Clear Series of 13+ Professional Exams by IAI / IFoA', 'Associate Actuary', 'Chief Actuarial Officer'],
      topEmployers: ['LIC', 'HDFC Ergo', 'Swiss Re', 'KPMG', 'Prudential', 'Deloitte'],
      workLifeBalance: 'Excellent',
      longDescription: 'An Actuary evaluates, manages, and structures financial risks for insurance providers, pension funds, investment banks, and government regulators using complex probability theories.'
    },
    chartered_accountant: {
      title: 'Chartered Accountant (CA)',
      classification: 'business',
      requiredEducation: 'CA Certification (ICAI)',
      durationYears: '5 Years',
      demandLevel: 'Very High',
      keySkills: ['Statutory Audit', 'Corporate Taxation', 'Financial Reporting', 'Tally Prime', 'IFRS Standards'],
      salaryInsights: { entry: 9, mid: 19, senior: 35 },
      careerPath: ['12th Commerce', 'Clear CA Foundation Exam', 'Clear CA Intermediate Exams + 2 Years Articleship', 'Clear CA Final Exam', 'Statutory Auditor / Financial Advisor'],
      topEmployers: ['PwC', 'Deloitte', 'EY', 'KPMG', 'Aditya Birla Group', 'Independent Practice'],
      workLifeBalance: 'Challenging',
      longDescription: 'A Chartered Accountant is an elite financial professional licensed to perform statutory audits, consult on corporate taxation, manage mergers & acquisitions, and structure corporate accounting pipelines.'
    },
    upsc_officer: {
      title: 'Civil Services Officer (IAS/IPS/IFS)',
      classification: 'government',
      requiredEducation: 'Any Graduation Degree',
      durationYears: '3 Years (inc. Preparation)',
      demandLevel: 'Very High',
      keySkills: ['Public Policy', 'Public Administration', 'Crisis Leadership', 'Constitution & Law', 'Liaisoning'],
      salaryInsights: { entry: 8, mid: 15, senior: 28 },
      careerPath: ['Any Stream in High School', 'Completed Graduation', 'Clear UPSC CSE Prelims, Mains & Personality Interview', 'LBSNAA Training', 'Assistant Commissioner / SDM', 'District Magistrate / Secretary'],
      topEmployers: ['Government of India', 'State Governments', 'Ministry of External Affairs'],
      workLifeBalance: 'Challenging',
      longDescription: 'UPSC Civil Services are India’s premier administrative, diplomatic, and police leaders. Officers oversee public administration, write regulatory policy, secure law and order, and represent India globally.'
    },
    lawyer: {
      title: 'Corporate & Litigating Lawyer',
      classification: 'social',
      requiredEducation: 'Integrated B.A. LL.B (Hons) / LL.B',
      durationYears: '5 Years',
      demandLevel: 'High',
      keySkills: ['Legal Drafting', 'Contract Negotiation', 'Litigation', 'Case Analysis', 'Arbitration'],
      salaryInsights: { entry: 6, mid: 15, senior: 35 },
      careerPath: ['Any Stream in High School', 'Clear CLAT Entrance Exam', 'Integrated 5-Year B.A. LL.B', 'Bar Council Examination Certification', 'Associate Advocate', 'Partner / Senior Counsel'],
      topEmployers: ['Shardul Amarchand Mangaldas', 'Khaitan & Co', 'Trilegal', 'High Courts & Supreme Court of India', 'Corporate Law Departments'],
      workLifeBalance: 'Challenging',
      longDescription: 'Lawyers research judicial statutes, draft legal documents, defend clients in civil or criminal litigation, and consult corporate boards on mergers, intellectual properties, and regulatory compliance.'
    },
    mbbs_doctor: {
      title: 'General Surgeon / Doctor (MBBS)',
      classification: 'social',
      requiredEducation: 'MBBS + MD / MS Specialization',
      durationYears: '5.5 Years + 3 Years MD/MS',
      demandLevel: 'Very High',
      keySkills: ['Clinical Diagnostics', 'Surgical Procedures', 'Emergency Care', 'Pharmacology', 'Patient Empathy'],
      salaryInsights: { entry: 10, mid: 22, senior: 50 },
      careerPath: ['12th PCB', 'Clear NEET UG Entrance Exam', 'Completed 5.5-Year MBBS Program & Internship', 'Clear NEET PG Exam', 'Completed MD/MS Specialization', 'Senior Consultant Specialist / Surgeon'],
      topEmployers: ['Apollo Hospitals', 'Max Healthcare', 'Fortis', 'AIIMS', 'Armed Forces Medical Services (AFMC)'],
      workLifeBalance: 'Challenging',
      longDescription: 'A licensed Medical Doctor with MBBS and Postgraduate Specialization diagnoses acute medical pathologies, designs clinical interventions, executes surgical procedures, and manages long-term public health.'
    }
  };

  // Default Fallback
  const defaultFields: Career = {
    id,
    streamId: id.includes('pcm') ? 'science_pcm' : id.includes('pcb') ? 'science_pcb' : id.includes('commerce') ? 'commerce' : id.includes('diploma') ? 'vocational' : 'humanities',
    title: specializations[id]?.title || baseTitle,
    shortDescription: specializations[id]?.shortDescription || `Excelling career path in ${baseTitle} utilizing advanced skills and specialized credentials.`,
    longDescription: specializations[id]?.longDescription || `${baseTitle} is a critical, highly rewarding professional pathway focusing on industry-level execution, innovation, and strategic advancement. This career demands continuous professional learning, theoretical precision, and leadership capability.`,
    requiredEducation: specializations[id]?.requiredEducation || 'Bachelor’s Degree in Relevant Field',
    durationYears: specializations[id]?.durationYears || '3-4 Years',
    demandLevel: specializations[id]?.demandLevel || 'High',
    keySkills: specializations[id]?.keySkills || ['Analytical Thinking', 'Problem Solving', 'Effective Communication', 'Technical Competence', 'Team Collaboration'],
    salaryInsights: specializations[id]?.salaryInsights || { entry: 5.5, mid: 12, senior: 26 },
    careerPath: specializations[id]?.careerPath || ['High School Completion', 'Bachelor’s Degree in Field', 'Industry Certifications', 'Entry Level Position', 'Senior / Team Lead'],
    pros: specializations[id]?.pros || ['High demand globally', 'Lucrative salary potential', 'Direct positive impact on society', 'Intellectual satisfaction'],
    topEmployers: specializations[id]?.topEmployers || ['Major Multinationals', 'National Laboratories', 'Consulting Conglomerates', 'Private Sectors'],
    workLifeBalance: specializations[id]?.workLifeBalance || 'Good',
    classification: specializations[id]?.classification || 'technical'
  };

  return defaultFields;
}
