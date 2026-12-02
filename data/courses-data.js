const courses = [
  { name: "Beginner English", fee: "₹1,500", duration: "3 Months", level: "Basic", slug: "beginner", description: "Build a strong foundation in grammar, vocabulary and daily speaking." },
  { name: "Intermediate English", fee: "₹1,700", duration: "3 Months", level: "Intermediate", slug: "intermediate", description: "Improve sentence formation, fluency and everyday conversations." },
  { name: "Fluent English", fee: "₹2,000", duration: "3 Months", level: "Advanced", slug: "fluent-english", description: "Communicate smoothly and confidently in personal and professional situations." },
  { name: "Interview Skills", fee: "₹1,500", duration: "3 Months", level: "Career", slug: "interview-skills", description: "Prepare for interviews with strong answers, body language and confidence." },
  { name: "English Talk Class", fee: "₹1,800", duration: "3 Months", level: "Speaking", slug: "english-talk", description: "Practice real-life conversations and develop natural speaking fluency." },
  { name: "Monthly Basic Class", fee: "₹650", duration: "1 Month", level: "Starter", slug: "monthly-basic", description: "Strengthen essential English skills through focused monthly learning." },
  { name: "10 Days Grammar Class", fee: "₹800", duration: "10 Days", level: "Grammar", slug: "grammar-10-days", description: "Learn essential grammar rules clearly with guided practical exercises." }
];

const courseDetails = {
  beginner: {
    name: "Beginner English", fee: "₹1,500", duration: "3 Months", level: "Basic",
    intro: "Start speaking English confidently with simple grammar, useful vocabulary and guided daily practice.",
    audience: ["Beginners with little or no English", "School and college students", "Job seekers", "Anyone who wants to speak confidently"],
    objectives: ["Build basic grammar", "Learn daily-use vocabulary", "Form simple sentences", "Practice pronunciation"],
    syllabus: ["English alphabet and pronunciation", "Nouns, pronouns and verbs", "Present, past and future tenses", "Simple sentence formation", "Asking and answering questions", "Daily conversation"],
    activities: ["Daily speaking practice", "Role plays", "Listening exercises", "Grammar correction"],
    benefits: ["Strong English foundation", "Reduced hesitation", "Better classroom and workplace communication"]
  },
  intermediate: {
    name: "Intermediate English", fee: "₹1,700", duration: "3 Months", level: "Intermediate",
    intro: "Improve your fluency, accuracy and ability to hold clear everyday and professional conversations.",
    audience: ["Learners with basic English", "College and university students", "Working professionals", "Interview candidates"],
    objectives: ["Improve grammar accuracy", "Expand vocabulary", "Speak with better fluency", "Build structured conversations"],
    syllabus: ["Advanced tenses", "Active and passive voice", "Question tags", "Reported speech", "Vocabulary building", "Group discussions"],
    activities: ["Debates", "Picture description", "Situational conversations", "Storytelling"],
    benefits: ["Better fluency", "Clearer sentence structure", "Improved confidence"]
  },
  "fluent-english": {
    name: "Fluent English", fee: "₹2,000", duration: "3 Months", level: "Advanced",
    intro: "Develop natural, confident English for presentations, interviews and professional communication.",
    audience: ["Intermediate English learners", "Career-focused students", "Business and working professionals"],
    objectives: ["Speak naturally", "Improve pronunciation", "Master professional vocabulary", "Deliver confident presentations"],
    syllabus: ["Fluency and listening skills", "Advanced pronunciation", "Idioms and phrasal verbs", "Presentation language", "Telephone and meeting English", "Error-free communication"],
    activities: ["Presentations", "Mock meetings", "Public speaking", "Listening drills"],
    benefits: ["Natural fluency", "Professional speaking skills", "Leadership-ready communication"]
  },
  "interview-skills": {
    name: "Interview Skills", fee: "₹1,500", duration: "3 Months", level: "Career",
    intro: "Prepare for interviews with polished answers, confident body language and career-focused communication.",
    audience: ["Final-year students", "Job seekers", "Career switchers", "Anyone attending interviews"],
    objectives: ["Answer interview questions", "Introduce yourself professionally", "Explain strengths and goals", "Perform confidently"],
    syllabus: ["Self-introduction", "Common interview questions", "Resume discussion", "Strengths and weaknesses", "Body language", "Mock interviews"],
    activities: ["Mock interviews", "Question banks", "Resume practice", "Feedback sessions"],
    benefits: ["Interview readiness", "Positive body language", "Clear career communication"]
  },
  "english-talk": {
    name: "English Talk Class", fee: "₹1,800", duration: "3 Months", level: "Speaking",
    intro: "Learn through active English conversation, speaking challenges and supportive real-life practice.",
    audience: ["Learners who understand English", "Students who want more speaking practice", "Working professionals", "Shy or hesitant speakers"],
    objectives: ["Speak without hesitation", "Improve listening response", "Learn expressions", "Discuss everyday topics"],
    syllabus: ["Daily conversations", "Travel English", "Office conversations", "Social English", "Discussion skills", "Common expressions"],
    activities: ["Pair conversations", "News discussion", "Topic talks", "Situation-based role plays"],
    benefits: ["More speaking confidence", "Faster response time", "Natural conversation skills"]
  },
  "monthly-basic": {
    name: "Monthly Basic Class", fee: "₹650", duration: "1 Month", level: "Starter",
    intro: "A focused one-month program for essential English grammar and speaking basics.",
    audience: ["Complete beginners", "Learners needing revision", "Students preparing for basic exams"],
    objectives: ["Learn essential grammar", "Build basic vocabulary", "Ask and answer questions", "Start daily conversation"],
    syllabus: ["Basic parts of speech", "Simple tenses", "Common questions", "Daily vocabulary", "Sentence practice", "Short conversations"],
    activities: ["Quick vocabulary games", "Spoken drills", "Sentence correction", "Daily talk"],
    benefits: ["Quick foundation", "Low-pressure learning", "Clear practical basics"]
  },
  "grammar-10-days": {
    name: "10 Days Grammar Class", fee: "₹800", duration: "10 Days", level: "Grammar",
    intro: "Correct common grammar mistakes quickly with focused explanations and practical exercises.",
    audience: ["Learners needing grammar revision", "Students preparing for exams", "Working professionals"],
    objectives: ["Correct common errors", "Use tenses correctly", "Understand sentence structure", "Improve written English"],
    syllabus: ["Day 1: Parts of speech", "Day 2: Tenses", "Day 3: Articles", "Day 4: Subject-verb agreement", "Day 5: Prepositions", "Days 6-10: Voice, speech, questions and practice"],
    activities: ["Error correction", "Mini worksheets", "Sentence building", "Grammar quizzes"],
    benefits: ["Fewer grammar mistakes", "Stronger writing", "Better exam confidence"]
  }
};