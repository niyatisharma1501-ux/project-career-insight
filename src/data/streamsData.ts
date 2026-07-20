import { Stream } from '../types';

export const streams: Stream[] = [
  {
    id: 'science_pcm',
    name: 'Science (PCM)',
    fullName: 'Physics, Chemistry, and Mathematics',
    tagline: 'The path of logic, innovation, engineering, and numerical problem solving.',
    description: 'Science with Mathematics (PCM) is the gateway to technical, analytical, and analytical careers. It focuses on understanding the physical laws of the universe and applying mathematical principles to build technologies, infrastructure, and software systems.',
    coreSubjects: ['Physics', 'Chemistry', 'Mathematics', 'English', 'Computer Science / IP / Physical Education'],
    skillsDeveloped: ['Analytical Reasoning', 'Quantitative Aptitude', 'Logical Deductions', 'Technical Literacy', 'Advanced Problem Solving'],
    suitableFor: [
      'Students who love working with numbers, formulas, and complex equations.',
      'Those curious about how machines, software, and structures are built.',
      'Students aspiring for careers in engineering, space, architecture, or data sciences.'
    ],
    difficulty: 'High',
    pros: [
      'High versatility; allows switching to Commerce or Arts careers later if desired.',
      'Direct entry to highly lucrative engineering and tech fields.',
      'Develops strong mathematical and rational thinking skills.'
    ],
    cons: [
      'Demands high academic rigor, long study hours, and regular practice.',
      'Relatively high competition in national and global entrance examinations.',
      'Requires strong conceptual understanding rather than rote memorization.'
    ],
    durationText: '2 Years (High School / 11th & 12th)'
  },
  {
    id: 'science_pcb',
    name: 'Science (PCB)',
    fullName: 'Physics, Chemistry, and Biology',
    tagline: 'The path of life, medicine, healthcare, and organic systems.',
    description: 'Science with Biology (PCB) is designed for students interested in living organisms, human anatomy, ecosystems, and chemical processes. It is the foundational pathway for medicine, surgery, biochemistry, genetics, and environmental research.',
    coreSubjects: ['Physics', 'Chemistry', 'Biology', 'English', 'Biotechnology / Psychology / Physical Education'],
    skillsDeveloped: ['Empirical Observation', 'Scientific Research', 'Clinical Thinking', 'Empathy & Caregiving', 'Information Synthesis'],
    suitableFor: [
      'Students fascinated by living creatures, plants, human health, and genetics.',
      'Those who enjoy laboratory experiments, research, and deep conceptual studies.',
      'Students with a long-term commitment to serving in medical, healthcare, or research roles.'
    ],
    difficulty: 'High',
    pros: [
      'Fulfilling careers with direct positive societal impact.',
      'Highly respected, evergreen fields in healthcare, pharmaceuticals, and biotechnology.',
      'Offers a pathway into cutting-edge genetics and vaccine research.'
    ],
    cons: [
      'Requires massive retention of complex terminology and extensive reading.',
      'Medical careers (like MBBS) have a very long academic journey (5.5 to 10+ years).',
      'Extremely high competition for medical seats in government colleges.'
    ],
    durationText: '2 Years (High School / 11th & 12th)'
  },
  {
    id: 'commerce',
    name: 'Commerce',
    fullName: 'Business, Finance, and Accountancy',
    tagline: 'The path of trade, wealth creation, economics, and corporate strategy.',
    description: 'Commerce is the study of trade, business operations, financial markets, economics, and fiscal laws. It is ideal for students who want to understand how businesses generate profits, how stock markets function, and how global financial systems operate.',
    coreSubjects: ['Accountancy', 'Business Studies', 'Economics', 'English', 'Mathematics / Applied Mathematics / Informatics Practices'],
    skillsDeveloped: ['Financial Literacy', 'Strategic Planning', 'Business Communication', 'Commercial Math', 'Data Analysis'],
    suitableFor: [
      'Students interested in investments, trading, stock markets, and entrepreneurship.',
      'Those who enjoy organizational management, accounting, and financial planning.',
      'Students with good logical reasoning who want to enter the corporate or banking sector.'
    ],
    difficulty: 'Medium',
    pros: [
      'Highly professional options with excellent starting salaries (like CA, Investment Banking).',
      'Extremely practical skills directly applicable to starting or running a business.',
      'Balanced curriculum with moderate academic stress compared to the Science streams.'
    ],
    cons: [
      'Math is highly recommended for premium college placements, which can be challenging for some.',
      'Saturated market at the entry level; requires high professional certification (CA, MBA, CFA) to stand out.',
      'Predominantly desk-bound, numbers-intensive roles.'
    ],
    durationText: '2 Years (High School / 11th & 12th)'
  },
  {
    id: 'humanities',
    name: 'Humanities & Arts',
    fullName: 'Social Sciences, Literature, and Creative Arts',
    tagline: 'The path of human behavior, society, expression, and policy.',
    description: 'Humanities/Arts is a highly diverse stream exploring human culture, history, behavior, societies, languages, and laws. It encourages critical thinking, creative expression, and deep analysis of social, legal, and political structures.',
    coreSubjects: ['History', 'Geography', 'Political Science', 'Sociology', 'Psychology / Fine Arts / Economics / English'],
    skillsDeveloped: ['Critical Thinking', 'Creative Expression', 'Debating & Rhetoric', 'Social Awareness', 'Qualitative Analysis'],
    suitableFor: [
      'Students passionate about writing, reading, public speaking, and debating.',
      'Those interested in human behavior, counseling, law, international affairs, or history.',
      'Creative minds seeking careers in design, writing, media, or civil services (IAS/IPS).'
    ],
    difficulty: 'Medium',
    pros: [
      'Highest range of career choices, from law and psychology to design and journalism.',
      'Excellent foundation for civil services, public policy, and administrative exams.',
      'Encourages personal creativity and critical thinking over standardized testing.'
    ],
    cons: [
      'Career paths are sometimes less linear and require self-directed networking.',
      'Initial entry-level salaries can be lower in core arts subjects compared to tech.',
      'Perception bias (though rapidly changing, some regions still hold traditional biases).'
    ],
    durationText: '2 Years (High School / 11th & 12th)'
  },
  {
    id: 'vocational',
    name: 'Vocational & Diplomas',
    fullName: 'Skill-Based Training and Professional Certifications',
    tagline: 'The path of early employment, practical skills, and specialization.',
    description: 'Vocational courses and diplomas offer hands-on, practical training in specific technical and non-technical fields. Rather than studying broad theoretical high-school subjects, students can start gaining specific industry-ready skills immediately after 10th grade.',
    coreSubjects: ['Specialized Trade Theory', 'Hands-on Workshops', 'Applied Mathematics', 'Communication Skills', 'Computer Applications'],
    skillsDeveloped: ['Hands-on Technical Ability', 'Troubleshooting', 'Specific Tool Mastery', 'Entrepreneurial Skills', 'Industry Adaptability'],
    suitableFor: [
      'Students wanting to enter the workforce early or start their own practical businesses.',
      'Those who prefer physical work, lab experiments, coding, design, or specialized trade skills.',
      'Students seeking practical alternatives to the traditional 11th and 12th grade theory.'
    ],
    difficulty: 'Easy',
    pros: [
      'Direct, fast route to technical jobs or business ownership (within 1 to 3 years).',
      'Extremely high focus on practical exposure, lab sessions, and actual on-site workshops.',
      'Lower overall cost of education.'
    ],
    cons: [
      'May limit direct vertical growth into senior administrative corporate management without subsequent degrees.',
      'Lower academic and theoretical foundation in general sciences/arts.',
      'Starting salaries can sometimes be lower, though highly skilled professionals earn extremely well.'
    ],
    durationText: '1 to 3 Years (Diploma / Certification)'
  }
];
