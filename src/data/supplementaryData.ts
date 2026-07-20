import { QuizQuestion, FAQItem } from '../types';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    text: "Which of these activities sounds the most exciting or natural to you?",
    options: [
      {
        text: "Building a mobile app, solving a hard math riddle, or taking apart a gadget.",
        weights: { science_pcm: 3, vocational: 1 }
      },
      {
        text: "Learning about human organs, observing micro-organisms, or helping a sick pet.",
        weights: { science_pcb: 3 }
      },
      {
        text: "Managing a budget, understanding stock markets, or pitch a product idea.",
        weights: { commerce: 3 }
      },
      {
        text: "Writing stories, debating social issues, or designing a creative poster.",
        weights: { humanities: 3, vocational: 1 }
      },
      {
        text: "Learning practical skills directly, like professional cooking, 3D printing, or video editing.",
        weights: { vocational: 3 }
      }
    ]
  },
  {
    id: 2,
    text: "When you look at a successful company like Netflix, what interests you the most?",
    options: [
      {
        text: "The search recommendations engine and the video-streaming streaming servers.",
        weights: { science_pcm: 3 }
      },
      {
        text: "How the screen interface looks and the creative cinematography of their movies.",
        weights: { humanities: 2, vocational: 2 }
      },
      {
        text: "How they set subscription prices, market their plans, and calculate net profits.",
        weights: { commerce: 3 }
      },
      {
        text: "The psychological effects of binge-watching on teenage brains and behavior.",
        weights: { science_pcb: 2, humanities: 2 }
      }
    ]
  },
  {
    id: 3,
    text: "What is your comfort level with complex mathematics and numeric formulas?",
    options: [
      {
        text: "I love mathematics! Solving hard equations is fun and logical.",
        weights: { science_pcm: 3, commerce: 1 }
      },
      {
        text: "I can handle practical math (interest rates, budgets), but I dislike advanced abstract calculus.",
        weights: { commerce: 2, humanities: 1, vocational: 1 }
      },
      {
        text: "I prefer descriptive subjects where I analyze concepts using language, diagrams, or facts.",
        weights: { science_pcb: 2, humanities: 3 }
      },
      {
        text: "I prefer entirely hands-on physical or digital crafts over standard academic math.",
        weights: { vocational: 3 }
      }
    ]
  },
  {
    id: 4,
    text: "How long are you willing to study before securing a high-paying professional career?",
    options: [
      {
        text: "I am fine with a long-term commitment (7-10 years) for deep research or medical certifications.",
        weights: { science_pcb: 3, science_pcm: 1 }
      },
      {
        text: "A standard university duration (3-4 years) is perfect for starting my corporate or technical job.",
        weights: { science_pcm: 2, commerce: 2, humanities: 2 }
      },
      {
        text: "I want to gain specific industry skills quickly and enter the workforce or start earning within 1-2 years.",
        weights: { vocational: 3 }
      }
    ]
  },
  {
    id: 5,
    text: "In your free time, what kind of content do you find yourself watching on YouTube or reading?",
    options: [
      {
        text: "Coding tutorials, engineering marvels, rockets, or computer hardware reviews.",
        weights: { science_pcm: 3 }
      },
      {
        text: "Medical diagnoses, wildlife documentaries, biotechnology advancements, or health secrets.",
        weights: { science_pcb: 3 }
      },
      {
        text: "Stock trading strategies, marketing case studies, or cryptocurrency explanations.",
        weights: { commerce: 3 }
      },
      {
        text: "History mysteries, world politics, legal drama, psychology, or philosophy lectures.",
        weights: { humanities: 3 }
      },
      {
        text: "Vlogs about restaurant kitchens, game design, visual effects breakdown, or hands-on tutorials.",
        weights: { vocational: 3 }
      }
    ]
  },
  {
    id: 6,
    text: "If you had to lead a school team project, which role would you naturally pick?",
    options: [
      {
        text: "The technical lead who handles data modeling, formulas, or system assembly.",
        weights: { science_pcm: 3 }
      },
      {
        text: "The human coordinator who understands people's feelings and ensures health or safety.",
        weights: { science_pcb: 2, humanities: 1 }
      },
      {
        text: "The finance manager who allocates budgets, estimates costs, and controls materials.",
        weights: { commerce: 3 }
      },
      {
        text: "The chief designer or writer who creates the presentation look and scripts the speech.",
        weights: { humanities: 3, vocational: 1 }
      }
    ]
  },
  {
    id: 7,
    text: "What kind of working environment sounds the most appealing to your work style?",
    options: [
      {
        text: "An innovative corporate tech office or a remote digital setup writing logical solutions.",
        weights: { science_pcm: 3, vocational: 1 }
      },
      {
        text: "A highly dynamic healthcare environment, clinic, or laboratory discovering biological solutions.",
        weights: { science_pcb: 3 }
      },
      {
        text: "A high-stakes corporate meeting room, trading floor, or starting my own company.",
        weights: { commerce: 3 }
      },
      {
        text: "A creative design studio, a law court, a public administration district, or traveling for journalism.",
        weights: { humanities: 3 }
      },
      {
        text: "A fast-paced hands-on setup: a professional kitchen, a film set, an animation studio, or field workshops.",
        weights: { vocational: 3 }
      }
    ]
  }
];

export const faqs: FAQItem[] = [
  {
    category: "General",
    question: "Can I change my academic stream after 12th grade?",
    answer: "Yes, to a large extent. Students who study Science (PCM) can shift to Commerce degrees (B.Com, BBA) or Humanities degrees (BA in law, design, psychology) for college. Similarly, Commerce students can easily switch to Humanities. However, you cannot switch back into core Science streams (like Engineering or MBBS) if you did not study Physics, Chemistry, Mathematics, or Biology in 11th & 12th."
  },
  {
    category: "Math Dilemma",
    question: "Is Mathematics compulsory for pursuing Commerce?",
    answer: "No, Mathematics is not strictly compulsory for Commerce in high school, but it is highly recommended. Many premier finance colleges, B.Com (Hons.) programs, and economics degrees require high school mathematics as a prerequisite. If you plan to pursue CA, CS, or general marketing, you can succeed without high-school math, but having Applied Mathematics can give you an outstanding edge in finance."
  },
  {
    category: "Science Choices",
    question: "What is the difference between PCM, PCB, and PCMB?",
    answer: "PCM includes Mathematics and is the gateway to Engineering, Architecture, and Computer Science. PCB includes Biology and leads to Medicine, Dental Surgery, Biotechnology, and Veterinary Science. PCMB includes BOTH Mathematics and Biology. It keeps all medical and technical paths open, but it is highly academically challenging as it combines the two heaviest subjects together."
  },
  {
    category: "Humanities Perception",
    question: "Are Humanities careers lower-paying than Science careers?",
    answer: "Absolutely not! While entry-level salaries in basic academic arts degrees can sometimes be lower, premium professional careers reachable via Humanities—such as Corporate Law, UI/UX Design, Management Consulting, and Public Administration (Civil Services)—are among the highest-paid and most influential professions globally."
  },
  {
    category: "Vocational Path",
    question: "Who should choose a Vocational Diploma instead of 11th & 12th?",
    answer: "Students who are eager to enter the job market quickly, prefer physical, digital, or manual crafts over standard academic theories, or want early specialization in fields like Web Development, Animation, Culinary Arts, or Hotel Management should choose a Diploma. It is highly practical and skips the general high-school academic syllabus."
  }
];
