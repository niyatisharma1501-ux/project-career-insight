export interface DetailedCareerInfo {
  entranceExams: { name: string; description: string; link: string }[];
  bestColleges: { name: string; location: string; details: string; link: string }[];
  youtubeLinks: { title: string; channel: string; url: string }[];
  books: { title: string; author: string; type: 'Prep' | 'Core' | 'Inspirational'; description: string }[];
  websites: { name: string; purpose: string; url: string }[];
  pyqResources: { title: string; description: string; url: string }[];
  studyMaterial: { title: string; type: string; url: string }[];
}

export function getDetailedCareerInfo(careerId: string, streamId: string, careerTitle: string): DetailedCareerInfo {
  // 0. Defence & Armed Forces Group
  if (
    careerId === 'armed_forces_officer' ||
    careerId === 'army_infantry_officer' ||
    careerId === 'military_doctor' ||
    careerId === 'defence_accounts_officer' ||
    careerId === 'intelligence_analyst' ||
    careerId === 'military_tradesman'
  ) {
    const isDoctor = careerId === 'military_doctor';
    const isAccounts = careerId === 'defence_accounts_officer';
    const isIntelligence = careerId === 'intelligence_analyst';
    const isTradesman = careerId === 'military_tradesman';
    const isOfficer = careerId === 'armed_forces_officer' || careerId === 'army_infantry_officer';
    
    return {
      entranceExams: [
        {
          name: isDoctor 
            ? 'NEET-UG + AFMC Screening' 
            : isAccounts 
            ? 'UPSC Civil Services (IDAS)' 
            : isIntelligence 
            ? 'IB ACIO / SSC CGL' 
            : isTradesman 
            ? 'Army Tradesmen Rally / ITI' 
            : 'UPSC NDA (National Defence Academy) / CDS',
          description: isDoctor 
            ? 'NEET-UG followed by exceptional rank selection and physical aptitude tests for AFMC Pune.' 
            : isAccounts 
            ? 'India\'s premier Civil Services exam, qualifying for the Indian Defence Accounts Service.' 
            : isIntelligence 
            ? 'Intelligence Bureau Assistant Central Intelligence Officer written exam and interview.' 
            : isTradesman 
            ? 'Open military rally physical, medical and written tests for specific technical trades.' 
            : 'National level written exam by UPSC, followed by the rigorous 5-day SSB interview.',
          link: isTradesman ? 'https://joinindianarmy.nic.in/' : 'https://upsc.gov.in/'
        },
        {
          name: isOfficer ? 'UPSC CDS (Combined Defence Services)' : 'SSB Interview Board',
          description: isOfficer 
            ? 'Written exam conducted twice a year for graduates to enter IMA, INA, AFA, or OTA.' 
            : '5-day rigorous psychological, group task, and personal interview evaluation conducted by Services Selection Board.',
          link: 'https://upsc.gov.in/'
        },
        {
          name: isOfficer ? 'AFCAT (Air Force Admission Test)' : 'Medical Standards Board',
          description: isOfficer 
            ? 'The national level admission test for commissioning into flying and ground duty officer branches of IAF.' 
            : 'Comprehensive physical fitness and medical eligibility testing required for commission.',
          link: 'https://afcat.cdac.in/'
        }
      ],
      bestColleges: [
        {
          name: isDoctor ? 'Armed Forces Medical College (AFMC)' : isAccounts ? 'National Institute of Defence Financial Management' : isTradesman ? 'Army Technical Training Centers' : 'National Defence Academy (NDA)',
          location: isDoctor ? 'Pune, Maharashtra' : isAccounts ? 'Pune, Maharashtra' : isTradesman ? 'Various Military bases' : 'Khadakwasla, Pune',
          details: isDoctor 
            ? 'The elite military medical college in India, training premier physicians and field surgeons.' 
            : isAccounts 
            ? 'The central academy training IDAS officers in military procurement codes and state auditing.' 
            : isTradesman 
            ? 'Specialized centers providing vocations in combat engineering, weapon systems, and mechanical repair.' 
            : 'The premier tri-service academy in the world training young cadets of Army, Navy, and Air Force.',
          link: isDoctor ? 'https://afmc.nic.in/' : 'https://joinindianarmy.nic.in/'
        },
        {
          name: isOfficer ? 'Indian Military Academy (IMA)' : 'Officers Training Academy (OTA)',
          location: isOfficer ? 'Dehradun, Uttarakhand' : 'Chennai, Tamil Nadu',
          details: isOfficer 
            ? 'Cradle of army leadership training gentleman cadets for permanent military commission.' 
            : 'Elite academy training officers for Short Service Commission (SSC) in the Indian Army.',
          link: 'https://joinindianarmy.nic.in/'
        },
        {
          name: isOfficer ? 'Indian Naval Academy (INA) / Air Force Academy' : 'Services Selection Boards',
          location: 'Ezhimala, Kerala / Dundigal, Hyderabad',
          details: 'Apex academies for commissioning officers into India\'s modern naval fleets and supersonic fighter squadrons.',
          link: 'https://www.joinindiannavy.gov.in/'
        }
      ],
      youtubeLinks: [
        {
          title: 'Life Inside National Defence Academy (Official Documentary)',
          channel: 'Discovery / National Geographic',
          url: 'https://www.youtube.com/results?search_query=life+at+national+defence+academy+documentary'
        },
        {
          title: 'SSB 5-Day Interview Process Simplified Guide',
          channel: 'SSBCrack',
          url: 'https://www.youtube.com/@SSBCrack'
        },
        {
          title: 'UPSC NDA & CDS Written Exam Prep Lectures',
          channel: 'Defence Wallah - Physics Wallah',
          url: 'https://www.youtube.com/@DefenceWallahPW'
        }
      ],
      books: [
        {
          title: 'Pathfinder NDA & CDS Examination Handbook',
          author: 'Arihant Experts',
          type: 'Prep',
          description: 'A highly exhaustive self-study guide containing theories, formulas, and mock questions.'
        },
        {
          title: 'Let\'s Crack SSB Interview: 5-Day Selection Mechanics',
          author: 'SSBCrack',
          type: 'Prep',
          description: 'Detailed breakdowns of the OIR tests, picture perception (PPDT), psychological testing, and GTO tasks.'
        },
        {
          title: 'The Brave: Param Vir Chakra Stories',
          author: 'Rachna Bisht Rawat',
          type: 'Inspirational',
          description: 'Gripping, authentic accounts of India\'s twenty-one finest war heroes and their acts of unparalleled bravery.'
        }
      ],
      websites: [
        {
          name: 'Join Indian Army Official Portal',
          purpose: 'Official online application portal for all army commissioning schemes and officer entries.',
          url: 'https://joinindianarmy.nic.in/'
        },
        {
          name: 'UPSC Examinations Portal',
          purpose: 'Conducts registrations, prints schedules, and publishes results for NDA and CDS tests.',
          url: 'https://upsc.gov.in/'
        },
        {
          name: 'Indian Air Force Careers',
          purpose: 'Official platform to register for AFCAT and view physical flying branch requirements.',
          url: 'https://careerindianairforce.cdac.in/'
        }
      ],
      pyqResources: [
        {
          title: 'UPSC Previous Year NDA & CDS Question Banks',
          description: 'Official downloadable PDF collections of previous years\' written tests including key answers.',
          url: 'https://upsc.gov.in/previous-question-papers'
        },
        {
          title: 'SSBCrack Mock Tests and Memory-Based Papers',
          description: 'Interactive and solved past GAT, English, and Mathematics question papers with solution keys.',
          url: 'https://ssbcrack.com/'
        }
      ],
      studyMaterial: [
        {
          title: 'Services Selection Board (SSB) Officer Intelligence Rating (OIR) Test Sheets',
          type: 'Verbal & Non-Verbal Reasoning Booklet',
          url: 'https://ssbcrack.com/'
        },
        {
          title: 'NCERT Mathematics, Physics & General Studies (Class 10-12)',
          type: 'Core Concept Textbooks',
          url: 'https://ncert.nic.in/textbook.php'
        }
      ]
    };
  }

  // 1. Engineering, Tech & Computer Science Group
  if (
    careerId === 'software_engineer' || 
    careerId === 'data_scientist' || 
    careerId === 'cybersecurity_analyst' || 
    careerId === 'game_developer' || 
    careerId === 'quantitative_analyst' ||
    careerId === 'aerospace_engineer' ||
    careerId === 'railway_engineer' ||
    careerId === 'defence_scientist' ||
    streamId === 'science_pcm'
  ) {
    const isAerospace = careerId === 'aerospace_engineer';
    const isDefence = careerId === 'defence_scientist';
    const isRailway = careerId === 'railway_engineer';
    
    return {
      entranceExams: [
        {
          name: isRailway ? 'UPSC ESE / IES' : isDefence ? 'GATE / RAC Scientist Entry' : 'JEE Main (Joint Entrance Exam)',
          description: isRailway 
            ? 'UPSC Engineering Services Exam is the apex national test to enter central public transit services.' 
            : isDefence 
            ? 'DRDO Recruitment Assessment Centre and GATE exams evaluate engineering graduates.' 
            : 'The primary national engineering test in India conducted by the National Testing Agency.',
          link: isRailway ? 'https://upsc.gov.in/' : 'https://jeemain.nta.ac.in/'
        },
        {
          name: 'JEE Advanced',
          description: 'High-difficulty screening exam for admission to the premier Indian Institutes of Technology (IITs).',
          link: 'https://jeeadv.ac.in/'
        },
        {
          name: 'BITSAT / State CETs',
          description: 'Aptitude tests conducted for premium private technical universities and state-level engineering colleges.',
          link: 'https://www.bitsadmission.com/'
        }
      ],
      bestColleges: [
        {
          name: 'Indian Institutes of Technology (IITs)',
          location: 'Bombay, Delhi, Madras, Kharagpur',
          details: 'Global gold standards for computer engineering, metallurgy, aerospace, and mathematical science.',
          link: 'https://www.iitb.ac.in/'
        },
        {
          name: 'BITS Pilani',
          location: 'Pilani, Hyderabad, Goa',
          details: 'Ranked as India\'s top private technical college with a premium zero-attendance flexibility model.',
          link: 'https://www.bits-pilani.ac.in/'
        },
        {
          name: 'National Institutes of Technology (NITs)',
          location: 'Trichy, Surathkal, Warangal',
          details: 'Apex state-level engineering academies offering top-tier campus placement records.',
          link: 'https://www.nitt.edu/'
        }
      ],
      youtubeLinks: [
        {
          title: 'Full Software Bootcamps & CS Courses',
          channel: 'freeCodeCamp.org',
          url: 'https://www.youtube.com/@freecodecamp'
        },
        {
          title: 'Hindi Programming & DSA Tutorials',
          channel: 'CodeWithHarry',
          url: 'https://www.youtube.com/@CodeWithHarry'
        },
        {
          title: 'Engineering Mechanics & Space Science',
          channel: 'Computerphile / Veritasium',
          url: 'https://www.youtube.com/@computerphile'
        }
      ],
      books: [
        {
          title: 'Introduction to Algorithms',
          author: 'Thomas H. Cormen',
          type: 'Core',
          description: 'The global standard academic bible detailing advanced computer science logic and data structures.'
        },
        {
          title: 'Cracking the Coding Interview',
          author: 'Gayle Laakmann McDowell',
          type: 'Prep',
          description: '189 technical programming questions and mathematical riddles designed for top tech interviews.'
        },
        {
          title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
          author: 'Robert C. Martin',
          type: 'Core',
          description: 'A structural guide teaching how to write beautiful, professional, and easily maintainable code.'
        }
      ],
      websites: [
        {
          name: 'NTA JEE Main Portal',
          purpose: 'Official online application site for national engineering entrance allocations.',
          url: 'https://jeemain.nta.ac.in/'
        },
        {
          name: 'JoSAA Joint Seat Allocation',
          purpose: 'Official central counseling portal for seat allocation in IITs, NITs, and IIITs.',
          url: 'https://josaa.nic.in/'
        },
        {
          name: 'GitHub',
          purpose: 'Developer cloud platform to host open-source portfolio repositories.',
          url: 'https://github.com/'
        }
      ],
      pyqResources: [
        {
          title: 'NTA Past Exam Booklets',
          description: 'Official digital booklets containing full authentic PCM exam archives with answer sheets.',
          url: 'https://nta.ac.in/Downloads'
        },
        {
          title: 'ExamSide Computer Science JEE Archives',
          description: 'Interactive chapter-wise sorted previous year questions with descriptive solutions.',
          url: 'https://examside.com/'
        }
      ],
      studyMaterial: [
        {
          title: 'Harvard CS50: Intro to Computer Science',
          type: 'Interactive Video & Code Lab',
          url: 'https://pll.harvard.edu/course/cs50-introduction-computer-science'
        },
        {
          title: 'NCERT Class 11 & 12 (Physics, Chemistry, Maths)',
          type: 'Core Textbooks',
          url: 'https://ncert.nic.in/textbook.php'
        }
      ]
    };
  }

  // 2. Medical, Biology, Healthcare & Chemistry Group
  if (
    careerId === 'medical_doctor' || 
    careerId === 'biotechnologist' || 
    careerId === 'clinical_psychologist' || 
    careerId === 'veterinarian' || 
    careerId === 'military_doctor' ||
    careerId === 'environmental_scientist' ||
    careerId === 'medical_illustrator' ||
    careerId === 'pharma_product_manager' ||
    streamId === 'science_pcb'
  ) {
    const isPsychology = careerId === 'clinical_psychologist';
    const isForestry = careerId === 'environmental_scientist';
    
    return {
      entranceExams: [
        {
          name: isForestry ? 'UPSC Indian Forest Service (IFS)' : isPsychology ? 'CUET-PG Psychology Entry' : 'NEET-UG (National Eligibility cum Entrance Test)',
          description: isForestry 
            ? 'The civil service exam for ecological conservation administrative appointments.'
            : isPsychology 
            ? 'Post-graduate test for enrolling in accredited clinical counseling courses.'
            : 'The unified single-window national exam for securing MBBS, BDS, and veterinary seats in India.',
          link: isForestry ? 'https://upsc.gov.in/' : 'https://neet.nta.nic.in/'
        },
        {
          name: isPsychology ? 'RCI Clinical Licensing' : 'NEET-PG',
          description: isPsychology 
            ? 'Rehabilitation Council of India exam for official therapeutic practice clearance.' 
            : 'Post-graduate exam for medical professionals seeking residency specializations.',
          link: 'https://natboard.edu.in/'
        }
      ],
      bestColleges: [
        {
          name: 'All India Institute of Medical Sciences (AIIMS)',
          location: 'New Delhi',
          details: 'India\'s premier research-oriented government hospital and medical academy.',
          link: 'https://www.aiims.edu/'
        },
        {
          name: 'Armed Forces Medical College (AFMC)',
          location: 'Pune, Maharashtra',
          details: 'Fully military-funded medical residency with immediate commission as Captain/Lieutenant.',
          link: 'https://www.afmc.nic.in/'
        },
        {
          name: 'Madras Veterinary College',
          location: 'Chennai, Tamil Nadu',
          details: 'India\'s historic apex academy for veterinarian studies and livestock husbandry.',
          link: 'https://www.tanuvas.ac.in/'
        }
      ],
      youtubeLinks: [
        {
          title: 'Neuroanatomy & Physiology Lectures',
          channel: 'Dr. Najeeb Lectures',
          url: 'https://www.youtube.com/@DrNajeebLectures'
        },
        {
          title: 'NEET Biology Concept Modules',
          channel: 'Biomentors Online Classes',
          url: 'https://www.youtube.com/@BiomentorsClassesOnline'
        },
        {
          title: 'Anatomy, Microbiology & Gen-Biology',
          channel: 'Armando Hasudungan Lectures',
          url: 'https://www.youtube.com/@armandohasudungan'
        }
      ],
      books: [
        {
          title: 'Textbook of Medical Physiology',
          author: 'Guyton and Hall',
          type: 'Core',
          description: 'The absolute classic global reference for medical physiology, cellular dynamics, and organs.'
        },
        {
          title: 'NCERT Biology Class 11 & 12',
          author: 'NCERT Editorial Board',
          type: 'Prep',
          description: 'The core conceptual textbook that accounts for 95%+ of questions in medical entrance exams.'
        },
        {
          title: 'Gray\'s Anatomy for Students',
          author: 'Richard Drake',
          type: 'Core',
          description: 'Stunningly illustrated clinical reference mapping out the physical structural systems of humans.'
        }
      ],
      websites: [
        {
          name: 'NTA NEET Official Portal',
          purpose: 'Online registration, admit-card downloads, and counseling announcements.',
          url: 'https://neet.nta.nic.in/'
        },
        {
          name: 'Medical Counselling Committee (MCC)',
          purpose: 'Handles national seat allotments under All India Quotas for medical academies.',
          url: 'https://mcc.nic.in/'
        },
        {
          name: 'PubMed',
          purpose: 'Global database to search published biomedical papers and clinical research trials.',
          url: 'https://pubmed.ncbi.nlm.nih.gov/'
        }
      ],
      pyqResources: [
        {
          title: 'BYJU\'S NEET previous year question papers',
          description: 'Downloadable PDFs with complete answer keys and explained structural diagrams.',
          url: 'https://byjus.com/neet/neet-previous-year-question-paper/'
        },
        {
          title: 'NTA Mock Test Archive',
          description: 'Online practice sets simulating real test timelines and previous papers.',
          url: 'https://nta.ac.in/Downloads'
        }
      ],
      studyMaterial: [
        {
          title: 'Khan Academy Medicine & Anatomy',
          type: 'Interactive Video Tutorials',
          url: 'https://www.khanacademy.org/science/biology'
        },
        {
          title: 'Physics Wallah NEET Toppers Notes',
          type: 'PDF Revision Notes',
          url: 'https://www.physicswallah.live/'
        }
      ]
    };
  }

  // 3. Commerce, Business, Accounts, Law & Finance Group
  if (
    careerId === 'chartered_accountant' || 
    careerId === 'investment_banker' || 
    careerId === 'business_analyst' || 
    careerId === 'actuary' || 
    careerId === 'revenue_officer' ||
    careerId === 'defence_accounts_officer' ||
    careerId === 'marketing_director' ||
    careerId === 'microfinance_director' ||
    streamId === 'commerce'
  ) {
    const isCA = careerId === 'chartered_accountant';
    const isActuary = careerId === 'actuary';
    const isGov = careerId === 'revenue_officer' || careerId === 'defence_accounts_officer';
    
    return {
      entranceExams: [
        {
          name: isCA ? 'CA Foundation Exam (ICAI)' : isActuary ? 'IAI Actuarial Papers' : isGov ? 'UPSC Civil Services' : 'CAT (Common Admission Test)',
          description: isCA 
            ? 'The structural entry-level exam managed by the Institute of Chartered Accountants of India.' 
            : isActuary 
            ? 'Rigorous math exams conducted by the Institute of Actuaries of India.' 
            : 'Premier national competitive test for top-tier government finance posts and elite business schools.',
          link: isCA ? 'https://www.icai.org/' : 'https://iimcat.ac.in/'
        },
        {
          name: 'IPMAT (Integrated MBA Aptitude)',
          description: 'Five-year integrated management entrance exam conducted directly by top IIMs (Indore, Rohtak).',
          link: 'https://www.iimidr.ac.in/'
        },
        {
          name: 'CFA Level 1 Exam',
          description: 'Chartered Financial Analyst international certification for elite portfolio asset managers.',
          link: 'https://www.cfainstitute.org/'
        }
      ],
      bestColleges: [
        {
          name: 'Shri Ram College of Commerce (SRCC)',
          location: 'New Delhi',
          details: 'Undisputed leader in economics and corporate bookkeeping placements in South Asia.',
          link: 'https://www.srcc.edu/'
        },
        {
          name: 'Indian Institutes of Management (IIMs)',
          location: 'Ahmedabad, Bangalore, Calcutta',
          details: 'Global powerhouses for MBA corporate finance, consulting, and merchant banking recruitment.',
          link: 'https://www.iima.ac.in/'
        },
        {
          name: 'St. Xavier\'s College',
          location: 'Mumbai, Maharashtra',
          details: 'Prestigious legacy academy known for its business ethics and executive corporate alumni.',
          link: 'https://www.xaviers.edu/'
        }
      ],
      youtubeLinks: [
        {
          title: 'Stock Markets, Taxation & Financial Literacy',
          channel: 'CA Rachana Phadke Ranade',
          url: 'https://www.youtube.com/@CA.RachanaRanade'
        },
        {
          title: 'CA Foundation & Bookkeeping Classes',
          channel: 'CA Wallah (Physics Wallah)',
          url: 'https://www.youtube.com/@CAWallah'
        },
        {
          title: 'Corporate Mergers & Business Case Studies',
          channel: 'Ankur Warikoo / SlideTeam',
          url: 'https://www.youtube.com/@ankurwarikoo'
        }
      ],
      books: [
        {
          title: 'Financial Accounting & Advanced Bookkeeping',
          author: 'P.C. Tulsian',
          type: 'Core',
          description: 'The cornerstone reference work containing detailed ledger mechanics and auditing principles.'
        },
        {
          title: 'The Intelligent Investor',
          author: 'Benjamin Graham',
          type: 'Inspirational',
          description: 'The definitive classic on value investing, helping build a resilient analytical business mind.'
        },
        {
          title: 'ICAI Board of Studies Foundation Syllabus',
          author: 'ICAI Board',
          type: 'Prep',
          description: 'The official free standard material explaining mercantile law, math, and accounting standards.'
        }
      ],
      websites: [
        {
          name: 'ICAI Board of Studies Knowledge Portal',
          purpose: 'Free access to official CA textbooks, case studies, and digital webinars.',
          url: 'https://boslive.icai.org/'
        },
        {
          name: 'Investopedia',
          purpose: 'Global wiki database for dictionary terms on finance, business, and commerce.',
          url: 'https://www.investopedia.com/'
        },
        {
          name: 'NTA CAT Exam Site',
          purpose: 'Common Admission Test notifications and application registries.',
          url: 'https://iimcat.ac.in/'
        }
      ],
      pyqResources: [
        {
          title: 'ICAI Past Exam Question Papers',
          description: 'Authentic 5-year exam sets with suggested model answers from the Board of Examiners.',
          url: 'https://www.icai.org/post/question-papers-suggested-answers'
        },
        {
          title: 'CAT Question Papers Archive',
          description: 'Historical CAT mock papers with detailed solutions and shortcuts.',
          url: 'https://iimcat.ac.in/'
        }
      ],
      studyMaterial: [
        {
          title: 'ICAI Board of Studies Study Modules',
          type: 'Complete Textbooks (Free PDF)',
          url: 'https://www.icai.org/post/bos-knowledge-portal'
        },
        {
          title: 'Investopedia Academy & Practice Logs',
          type: 'Glossary & Practice Guides',
          url: 'https://www.investopedia.com/'
        }
      ]
    };
  }

  // 4. Humanities, Arts, Design, Law & Public Policy Group
  if (
    careerId === 'corporate_lawyer' || 
    careerId === 'civil_servant' || 
    careerId === 'diplomat' || 
    careerId === 'foreign_service_officer' || 
    careerId === 'ui_ux_designer' || 
    careerId === 'journalist' || 
    careerId === 'military_intelligence_officer' ||
    streamId === 'humanities'
  ) {
    const isLaw = careerId === 'corporate_lawyer';
    const isCivil = careerId === 'civil_servant';
    
    return {
      entranceExams: [
        {
          name: isLaw ? 'CLAT (Common Law Admission Test)' : 'UPSC Civil Services Examination (CSE)',
          description: isLaw 
            ? 'Unified entrance exam for securing five-year integrated BA-LLB seats in National Law Universities.' 
            : 'The world\'s most rigorous administrative test choosing IAS, IPS, and Foreign Service officers.',
          link: isLaw ? 'https://consortiumofnlus.ac.in/' : 'https://upsc.gov.in/'
        },
        {
          name: 'NID DAT (Design Aptitude Test)',
          description: 'Aptitude entrance test evaluating visual layout, sketching, and structural logic for designers.',
          link: 'https://admissions.nid.edu/'
        },
        {
          name: 'UCEED / NATA',
          description: 'National level admissions for Bachelor of Design (B.Des) in premier IITs and architecture colleges.',
          link: 'https://www.uceed.iitb.ac.in/'
        }
      ],
      bestColleges: [
        {
          name: 'National Law School of India University (NLSIU)',
          location: 'Bangalore, Karnataka',
          details: 'Ranked #1 legal academy in the nation, known for intensive corporate law placements.',
          link: 'https://www.nls.ac.in/'
        },
        {
          name: 'National Institute of Design (NID)',
          location: 'Ahmedabad, Gujarat',
          details: 'India\'s absolute premier institute for UI/UX, product styling, and interactive layouts.',
          link: 'https://www.nid.edu/'
        },
        {
          name: 'St. Stephen\'s College',
          location: 'New Delhi',
          details: 'India\'s leading historic liberal arts academy with massive alumni in Civil Services.',
          link: 'https://www.ststephens.edu/'
        }
      ],
      youtubeLinks: [
        {
          title: 'Daily Current Affairs & UPSC Lectures',
          channel: 'Drishti IAS (Vikas Divyakirti)',
          url: 'https://www.youtube.com/@drishtiias'
        },
        {
          title: 'Polity, International Relations & Admin',
          channel: 'StudyIQ IAS',
          url: 'https://www.youtube.com/@StudyIQIAS'
        },
        {
          title: 'Law Entrance CLAT Mock Lectures',
          channel: 'LegalEdge CLAT',
          url: 'https://www.youtube.com/@LegalEdgeCLAT'
        }
      ],
      books: [
        {
          title: 'Indian Polity for Civil Services',
          author: 'M. Laxmikanth',
          type: 'Prep',
          description: 'The undisputed bible detailing the structural layout of the Indian Constitution and Parliament.'
        },
        {
          title: 'A Brief History of Modern India',
          author: 'Rajiv Ahir (Spectrum)',
          type: 'Prep',
          description: 'A beautifully consolidated review of South Asian history from the 18th century to independence.'
        },
        {
          title: 'Introduction to Psychology',
          author: 'Morgan & King',
          type: 'Core',
          description: 'A structural handbook on behavioral psychology, cognitive analysis, and human interaction.'
        }
      ],
      websites: [
        {
          name: 'UPSC Official Portal',
          purpose: 'Official online applications, notification alerts, and PDF syllabus guidelines.',
          url: 'https://upsc.gov.in/'
        },
        {
          name: 'Consortium of NLUs',
          purpose: 'CLAT law application site, test calendars, and model answer keys.',
          url: 'https://consortiumofnlus.ac.in/'
        },
        {
          name: 'ClearIAS',
          purpose: 'Free interactive current affairs notes, revision lists, and UPSC tips.',
          url: 'https://www.clearias.com/'
        }
      ],
      pyqResources: [
        {
          title: 'UPSC Question Paper Archive',
          description: 'Official 15-year central archive containing complete Prelims and Mains question sheets.',
          url: 'https://www.upsc.gov.in/examinations/previous-question-papers'
        },
        {
          title: 'CLAT previous year question papers',
          description: 'Chapter-wise past papers with complete logic explanations and comprehension answers.',
          url: 'https://consortiumofnlus.ac.in/'
        }
      ],
      studyMaterial: [
        {
          title: 'Vision IAS Current Affairs Summaries',
          type: 'Monthly PDFs (Free Resource)',
          url: 'https://visionias.in/resources/'
        },
        {
          title: 'InsightsOnIndia Daily General Studies Quiz',
          type: 'Online Interactive Exercises',
          url: 'https://www.insightsonindia.com/'
        }
      ]
    };
  }

  // 5. Vocational, Technical Trades, Sports & Skills Group (Default Fallback)
  const isFitness = careerId === 'fitness_trainer';
  const isHotel = careerId === 'hotel_chef';
  const isRailwayTech = careerId === 'railway_technician';

  return {
    entranceExams: [
      {
        name: isRailwayTech ? 'RRB (Railway Recruitment Board) Technician Exam' : isFitness ? 'NSCA / ACE Certification Exams' : 'State ITI Polytechnic Entrance Test',
        description: isRailwayTech 
          ? 'Central recruitment test evaluating electronics, metallurgy, and mechanics aptitude.' 
          : isFitness 
          ? 'Global accredited physical health fitness and personal coaching boards.' 
          : 'Unified state-level entrance test for polytechnic institutes and trade certifications.',
        link: isRailwayTech ? 'https://indianrailways.gov.in/' : 'https://www.msde.gov.in/'
      },
      {
        name: 'Armed Forces rally exams',
        description: 'Physical clearance and trade test rallies conducted for technical soldiers.',
        link: 'https://indianrailways.gov.in/'
      }
    ],
    bestColleges: [
      {
        name: 'Government Industrial Training Institutes (ITI)',
        location: 'Pusa Delhi, Mumbai, Kolkata',
        details: 'National apex centers for electrical engineering, mechanical fitting, and digital graphics trades.',
        link: 'https://www.msde.gov.in/'
      },
      {
        name: 'National Academy of Sports Medicine (NASM)',
        location: 'Online / Accredited Centers',
        details: 'The global leader in kinesiology, strength training, and athletic nutritional coaching.',
        link: 'https://www.nasm.org/'
      },
      {
        name: 'Institute of Hotel Management (IHM)',
        location: 'Pusa New Delhi, Mumbai',
        details: 'India\'s absolute premier public college for culinary arts, bakery, and hotel admin.',
        link: 'https://www.ihmpusa.net/'
      }
    ],
    youtubeLinks: [
      {
        title: 'Industrial Trades & Circuit Repairs',
        channel: 'ITI Master Tutorials',
        url: 'https://www.youtube.com/'
      },
      {
        title: 'Accredited Strength & Kinesiology Drills',
        channel: 'Guru Mann Fitness Coach',
        url: 'https://www.youtube.com/'
      },
      {
        title: 'Master Culinary Arts & Kitchen Skills',
        channel: 'Chef Ranveer Brar',
        url: 'https://www.youtube.com/'
      }
    ],
    books: [
      {
        title: 'Fitter Trade Theory & Practice',
        author: 'Balbir Singh',
        type: 'Core',
        description: 'Essential vocational textbook detailing metal milling, mechanical blueprints, and drilling tools.'
      },
      {
        title: 'Basic Electrical & Electronics Engineering',
        author: 'B.L. Theraja',
        type: 'Core',
        description: 'Comprehensive foundational guide to circuit repairs, transformers, relays, and motor wiring.'
      },
      {
        title: 'NASM Essentials of Personal Fitness Training',
        author: 'NASM Editorial Board',
        type: 'Core',
        description: 'The official textbook explaining human muscle kinesiology, posture, and diet planning.'
      }
    ],
    websites: [
      {
        name: 'Ministry of Skill Development & Entrepreneurship',
        purpose: 'Official portal for national skill development program directories.',
        url: 'https://www.msde.gov.in/'
      },
      {
        name: 'Railway Recruitment Board (RRB)',
        purpose: 'Official application site for technician and junior engineer central jobs.',
        url: 'https://indianrailways.gov.in/'
      }
    ],
    pyqResources: [
      {
        title: 'RRB Technician Exam Previous Year Papers',
        description: 'Authentic previous paper compilations evaluating trade math, physics, and basic electronics.',
        url: 'https://indianrailways.gov.in/'
      },
      {
        title: 'NCVT MIS Portal Past Trade Tests',
        description: 'Syllabus and past final trade test question booklets for ITI graduates.',
        url: 'https://www.ncvtmis.gov.in/'
      }
    ],
    studyMaterial: [
      {
        title: 'NIMI (National Instructional Media Institute) Books',
        type: 'E-Textbooks & Visual Manuals',
        url: 'https://www.msde.gov.in/'
      },
      {
        title: 'ACE / NASM Practice Guidebook Series',
        type: 'Nutritional and Strength Cheat Sheets',
        url: 'https://www.nasm.org/'
      }
    ]
  };
}
