const fs = require('fs');

// ==========================================
// DLD111 QUIZ 1: Leadership Redefined (55 Questions)
// ==========================================
const quiz1 = {
  meta: {
    title: "DLD111 Lecture 1: Leadership Redefined Assessment",
    description: "Comprehensive assessment on debunking leadership myths, neuroscience & psychology of development, Dr. David Oyedepo's 13 core definitions, 10 demands, and applied leadership scenarios.",
    timeMinutes: 30
  },
  questions: [
    {
      note: "Opening Maxim",
      type: "mcq",
      q: "According to Dr. David Oyedepo's opening quote in Lecture 1, what is true about reaching the top in leadership?",
      options: [
        "The top is strictly reserved for aristocratic heirs",
        "The top is open and free, but everyone has to make his way there",
        "The top is gated by academic degrees alone",
        "The top is an automatic gift granted at birth"
      ],
      correct: 1,
      explain: "Dr. David Oyedepo stated: 'The top is open and free, but everyone has to make his way there.'"
    },
    {
      note: "Provocative Questions",
      type: "mcq",
      q: "To challenge the 'born leader' myth, Dr. Azubuike Ezenwoke asked two provocative questions. Which pair accurately reflects those questions?",
      options: [
        "'Are wealth and fame permanent?' and 'Can money buy wisdom?'",
        "'Are lawyers, doctors, and engineers born?' and 'Can anyone inherit the world heavyweight championship?'",
        "'Are kings always righteous?' and 'Do professors always lead?'",
        "'Is intelligence measurable?' and 'Are sports purely physical?'"
      ],
      correct: 1,
      explain: "Slide 4 asks: 'Are lawyers, doctors, and engineers born?' and 'Can anyone inherit the world heavyweight championship?' Both answers are NO."
    },
    {
      note: "Myth #1: Leaders Are Born",
      type: "mcq",
      q: "Which of the following represents the REALITY that refutes Myth #1 ('Leaders are born')?",
      options: [
        "Leadership is genetic and cannot be taught",
        "You either have innate leadership traits or you never will",
        "Leadership is developed, not inherited; skills are learned through practice; anyone can become a leader",
        "Leadership emerges spontaneously only after age forty"
      ],
      correct: 2,
      explain: "Slide 5 contrasts the myth with the reality: leadership is developed through practice and accessible to anyone."
    },
    {
      note: "Neuroscience Evidence",
      type: "fill",
      q: "In brain science, the brain's ability to rewire itself through experience and form new neural pathways when practicing leadership skills is called ___.",
      accepted: ["Neuroplasticity", "neuroplasticity"],
      display: "Neuroplasticity",
      explain: "Neuroplasticity proves that practicing leadership skills creates new neural pathways and strengthens brain connections."
    },
    {
      note: "Neuroscience Evidence",
      type: "mcq",
      q: "Which specific brain region highlighted in Lecture 1 develops with use, enhancing decision-making, emotional regulation, and strategic thinking?",
      options: [
        "Brainstem",
        "Prefrontal cortex",
        "Cerebellar medulla",
        "Occipital lobe"
      ],
      correct: 1,
      explain: "Slide 6 identifies the prefrontal cortex as a key area of the brain that develops with deliberate use."
    },
    {
      note: "Psychology Perspective",
      type: "mcq",
      q: "Which psychologist authored 'Mindset' and proved that believing abilities can be developed enables actual growth?",
      options: [
        "Daniel Goleman",
        "Anders Ericsson",
        "Dr. Carol Dweck",
        "James Allen"
      ],
      correct: 2,
      explain: "Dr. Carol Dweck's Growth Mindset research shows abilities are developed, not fixed."
    },
    {
      note: "Psychology Perspective",
      type: "mcq",
      q: "In Daniel Goleman's Emotional Intelligence framework, which of the following is proven to be learnable and predicts leadership success?",
      options: [
        "Self-awareness, empathy, social skills, and self-management",
        "Genetic muscle mass and height",
        "Family inheritance of corporate shares",
        "Rote memorization of legal statutes"
      ],
      correct: 0,
      explain: "Slides 7 & 17 highlight Daniel Goleman's findings that self-awareness, empathy, social skills, and self-management are learnable and predict leadership success."
    },
    {
      note: "Deliberate Practice",
      type: "fill",
      q: "According to Anders Ericsson's research, achieving world-class performance in leadership or sports requires roughly ___ hours of deliberate practice.",
      accepted: ["10,000", "10000", "ten thousand"],
      display: "10,000",
      explain: "Slide 8 outlines the 10,000-Hour Rule: deliberate practice (focused effort, feedback, refinement), not mere repetition."
    },
    {
      note: "Deliberate Practice",
      type: "mcq",
      q: "How does 'deliberate practice' differ from 'mere repetition' in Ericsson's research?",
      options: [
        "Deliberate practice involves repeating the easiest tasks effortlessly",
        "Deliberate practice involves focused, systematic effort, learning from feedback, and continuous refinement",
        "Deliberate practice requires zero feedback from mentors",
        "Deliberate practice only applies to athletic boxing"
      ],
      correct: 1,
      explain: "Slide 8 explains that deliberate practice means focused, systematic effort, learning from feedback, and continuous refinement."
    },
    {
      note: "Myth #2: Inheritance Fallacy",
      type: "mcq",
      q: "What is the key historical lesson drawn from failed royal heirs, collapsed business dynasties, and incompetent political families?",
      options: [
        "Only monarchs should lead corporations",
        "Position equals Leadership Capacity",
        "Position does NOT equal Leadership Capacity (Position ≠ Leadership Capacity)",
        "Titles automatically confer competence"
      ],
      correct: 2,
      explain: "Slide 10 concludes: 'The Lesson: Position ≠ Leadership Capacity.'"
    },
    {
      note: "Myth #2: Inheritance Fallacy",
      type: "mcq",
      q: "According to Slide 9, what CAN be inherited versus what MUST be earned?",
      options: [
        "Surgical expertise can be inherited; position must be earned",
        "Position can be inherited; leadership must be earned",
        "Championship boxing skills can be inherited; titles must be earned",
        "Neither position nor leadership can ever be inherited"
      ],
      correct: 1,
      explain: "Position can be inherited, but titles don't guarantee competence—leadership must be earned."
    },
    {
      note: "Core Definition #1",
      type: "mcq",
      q: "In Core Definition #1, Dr. David Oyedepo states: 'Leadership is Taking the Lead; Not occupying a position, But...'",
      options: [
        "...waiting for official promotion.'",
        "...setting the pace and blazing the trail.'",
        "...delegating all difficult tasks.'",
        "...accumulating academic certificates.'"
      ],
      correct: 1,
      explain: "Core Definition #1: Setting the pace and blazing the trail—demonstrating excellence personally and pioneering innovative solutions."
    },
    {
      note: "Core Definition #2",
      type: "fill",
      q: "Complete Core Definition #2: 'Leadership is not occupying a seat; it is accomplishing a ___.'",
      accepted: ["Feat", "feat"],
      display: "Feat",
      explain: "Positions can be given and titles are temporary, but feats must be earned and accomplishments endure."
    },
    {
      note: "Core Definition #3",
      type: "mcq",
      q: "According to Core Definition #3, by what metrics should leadership be measured?",
      options: [
        "Title held, office square footage, and salary grade",
        "Value added, problems solved, impact created, and lives changed",
        "Number of subordinates supervised and years on payroll",
        "Quantity of speeches delivered annually"
      ],
      correct: 1,
      explain: "Slide 13 marks Value added, Problems solved, Impact created, and Lives changed as true measures, rejecting 'Title held'."
    },
    {
      note: "Core Definition #4",
      type: "mcq",
      q: "In Core Definition #4 ('Great leaders are not those with chains of degrees but those who change the world'), what is the true role of education?",
      options: [
        "Education is completely irrelevant to leadership",
        "Credentials prepare and learning is a tool, while impact defines and contribution is the goal",
        "Degrees automatically guarantee global impact",
        "Chains of degrees are the ultimate end goal of leadership"
      ],
      correct: 1,
      explain: "Slide 14: 'Credentials prepare, Impact defines, Learning is a tool, Contribution is the goal.'"
    },
    {
      note: "Core Definition #5",
      type: "fill",
      q: "In Core Definition #5, outstanding leaders are those whose impacts constitute ___ on the sands of time.",
      accepted: ["Footprints", "footprints"],
      display: "Footprints",
      explain: "What endures is not the positions held or honors received, but the difference made and lives touched."
    },
    {
      note: "Core Definition #6",
      type: "dnd",
      q: "Match each of the four domains in Core Definition #6 ('Leadership is the effective management of...') with its focus:",
      pairs: [
        { "left": "Self", "right": "Emotions, discipline, character" },
        { "left": "Task", "right": "Planning, execution, quality" },
        { "left": "Time", "right": "Strategic allocation, elimination of waste" },
        { "left": "Resources", "right": "Material and human assets" }
      ],
      explain: "Mastering Self, Task, Time, and Resources develops true leadership capacity."
    },
    {
      note: "Core Definition #7",
      type: "mcq",
      q: "Core Definition #7 distinguishes between 'talking the lead' and 'taking the lead.' Which behavior exemplifies TAKING the lead?",
      options: [
        "Describing challenges eloquently from the sidelines",
        "Demonstrating, modeling, acting, and going first rather than merely advising or pointing the way",
        "Publishing theoretical critiques of current managers",
        "Waiting for unanimous committee approval before solving an urgent crisis"
      ],
      correct: 1,
      explain: "Slide 18: True leadership demonstrates (not just describes), models (not just mentions), acts (not just advises), and goes first."
    },
    {
      note: "Core Definition #8",
      type: "dnd",
      q: "Classify each attribute as belonging to an 'Appointment' or an 'Attainment' (Core Definition #8):",
      pairs: [
        { "left": "Come from outside & can be political", "right": "Appointment" },
        { "left": "Are temporary & may lack foundation", "right": "Appointment (Temporary)" },
        { "left": "Earned through effort & based on competence", "right": "Attainment" },
        { "left": "Built on character & are permanent", "right": "Attainment (Permanent)" }
      ],
      explain: "Leadership is not an appointment (external, political, temporary) but an attainment (earned, competent, character-built, permanent)."
    },
    {
      note: "Core Definition #9",
      type: "fill",
      q: "Complete Core Definition #9: 'Leadership is not in the titles we wear but in the ___ we bear.'",
      accepted: ["Values", "values"],
      display: "Values",
      explain: "Titles change with jobs, elections, and restructuring; values like Integrity, Excellence, Character, and Service endure."
    },
    {
      note: "Core Definition #10",
      type: "mcq",
      q: "According to Core Definition #10, what distinguishes an 'Endowment' from an 'Achievement'?",
      options: [
        "Endowments are earned; achievements are inherited",
        "Endowments are given (natural talents, family connections, inherited wealth); achievements are earned (developed competencies, proven results, built character)",
        "Endowments are permanent; achievements vanish quickly",
        "Endowments require 10,000 hours of practice"
      ],
      correct: 1,
      explain: "Slide 21: Leadership is not an endowment (given), it is an achievement (earned), and it cannot be inherited."
    },
    {
      note: "Core Definition #11",
      type: "mcq",
      q: "Core Definition #11 states: 'Leaders are readers, and committed READERS are potential leaders.' Which is NOT listed on Slide 22 as a reason reading develops leadership?",
      options: [
        "Access to accumulated wisdom",
        "Expanded perspective and cognitive development",
        "Learning from others' experiences",
        "Replacing the need for any real-world action"
      ],
      correct: 3,
      explain: "Slide 22 lists accumulated wisdom, expanded perspective, knowledge foundation, cognitive development, and learning from others' experiences."
    },
    {
      note: "Core Definition #12",
      type: "dropdown",
      q: "Core Definition #12 states: 'Leaders are ___, and all committed THINKERS are potential leaders.'",
      options: ["thinkers", "talkers", "dreamers", "managers"],
      correct: "thinkers",
      explain: "All great leaders schedule dedicated thinking time to enhance problem-solving, strategic planning, and innovation."
    },
    {
      note: "Core Definition #13",
      type: "mcq",
      q: "How does Core Definition #13 redefine the essence of leadership?",
      options: [
        "Commanding large armies and political parties",
        "Taking the lead in a given task; the art of taking the lead in meeting the needs around us",
        "Occupying a corporate executive suite",
        "Delegating all responsibilities to assistants"
      ],
      correct: 1,
      explain: "Slide 24: 'Leadership is not about leading people; it is essentially about taking the lead in a given task... meeting the needs around us.'"
    },
    {
      note: "Self-Management",
      type: "mcq",
      q: "Before leading others, what five things must a person master in Self-Management (Slide 17)?",
      options: [
        "Public speaking, fundraising, lobbying, networking, and branding",
        "Emotional self-regulation, personal discipline, continuous learning, character development, and integrity & ethics",
        "Financial accounting, tax law, marketing, coding, and negotiation",
        "Delegation, supervision, auditing, scheduling, and hiring"
      ],
      correct: 1,
      explain: "Slide 17 lists: emotional self-regulation, personal discipline, continuous learning, character development, and integrity and ethics."
    },
    {
      note: "Universal Accessibility",
      type: "mcq",
      q: "Who is leadership available to, according to Dr. David Oyedepo on Slide 25?",
      options: [
        "Only the genetically gifted and wealthy",
        "Only those with prestigious degrees or political families",
        "EVERYONE willing to develop and give it what it takes",
        "Only firstborn children in royal households"
      ],
      correct: 2,
      explain: "'Anybody can become a leader if he is willing to give it what it takes.' Available to EVERYONE willing to develop."
    },
    {
      note: "The Sports Metaphor",
      type: "fill",
      q: "Complete the equation from the Sports Metaphor (Slide 26): Universal Potential + Individual Investment = ___ Performance.",
      accepted: ["Star", "star"],
      display: "Star",
      explain: "Every player has potential, but training, dedication, discipline, and sacrifice produce Star Performance."
    },
    {
      note: "No Artificial Barriers",
      type: "mcq",
      q: "What three elements summarize 'No Artificial Barriers' (Slide 27)?",
      options: [
        "Privilege, Inheritance, and Luck",
        "Encouragement (summit accessible to all), Reality (each must climb their own mountain), Implication (success requires personal effort)",
        "Wealth, Titles, and Degrees",
        "Talent, Fame, and Connections"
      ],
      correct: 1,
      explain: "Slide 27 emphasizes Encouragement, Reality, and Implication: everyone must climb their own mountain through personal effort."
    },
    {
      note: "The 10 Demands",
      type: "mcq",
      q: "Which of the following is Demand #5 among 'The Demands of Leadership' (Slide 28)?",
      options: [
        "Wait for explicit permission before acting",
        "Take initiative without permission",
        "Prioritize position over contribution",
        "Avoid obstacles until someone removes them"
      ],
      correct: 1,
      explain: "Demand #5 is 'Take initiative without permission'—stepping up to meet needs proactively."
    },
    {
      note: "The Professor Example",
      type: "mcq",
      q: "In the 'Professor Example' (Slide 29), why did Professor B demonstrate true leadership over Professor A?",
      options: [
        "Professor B held more administrative titles and was Department HOD",
        "Professor B had a longer CV and higher salary",
        "Professor B held a basic faculty title yet conducted groundbreaking research and mentored students who won Nobel Prizes, leaving an enduring legacy",
        "Professor B retired earlier than Professor A"
      ],
      correct: 2,
      explain: "Professor A had impressive titles and was forgotten after retirement; Professor B created lasting impact through research and empowering students."
    },
    {
      note: "Dr. Oyedepo's Journey",
      type: "mcq",
      q: "How does Slide 30 illustrate that Dr. David Oyedepo was 'Not Born a Leader'?",
      options: [
        "He inherited one of the world's largest churches from his parents",
        "Through decades of study, reading thousands of books, continuous learning, and practice, his leadership was earned, not inherited",
        "He never read books and relied purely on natural talent",
        "He was appointed to leadership by a secular parliament"
      ],
      correct: 1,
      explain: "Slide 30 details decades of study, thousands of books, continuous learning, and refinement producing global impact."
    },
    {
      note: "Immediate Actions",
      type: "mcq",
      q: "Which of the following is part of the 8 Immediate Actions in 'Your Leadership Starts Now' (Slide 31)?",
      options: [
        "Wait until graduation before reading leadership books",
        "Reject the 'born leader' myth, start a daily reading habit, schedule weekly thinking time, and identify one need to meet",
        "Focus solely on obtaining student union titles",
        "Rely on natural intuition and skip skill development"
      ],
      correct: 1,
      explain: "Slide 31 lists 8 immediate steps: reject the myth, daily reading, weekly thinking time, identify a need, take initiative, focus on contribution, accept responsibility, develop one skill this month."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "Tunde refuses to run for any student club executive post, saying, 'I don't have the leadership gene; my siblings are the extroverted ones.' Which scientific evidence directly disproves Tunde's excuse?",
      options: [
        "The Inheritance Fallacy",
        "Neuroplasticity and Carol Dweck's Growth Mindset, which prove the brain rewires through practice and abilities are developed, not fixed",
        "The assumption that introverts cannot read books",
        "The idea that titles determine leadership"
      ],
      correct: 1,
      explain: "Neuroplasticity and Growth Mindset scientifically show leadership skills create new neural pathways and grow through deliberate effort."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "Chinedu is appointed president of his department's association due to his father's influence, yet he ignores meetings and lets projects fail. Which core definition best diagnoses Chinedu's situation?",
      options: [
        "Core Definition #11: Leaders are readers",
        "Core Definition #8 & #10: He holds a temporary appointment/endowment, not an earned leadership attainment or achievement",
        "Core Definition #12: Committed thinkers",
        "The Sports Metaphor: Star performance"
      ],
      correct: 1,
      explain: "Position and appointments can be given externally, but true leadership is an attainment earned through competence, character, and results."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "In a hostel with frequent littering around the stairwell, Ngozi doesn't wait to be appointed hostel prefect. She organizes a cleanup rota and places labeled bins. Which core definition does Ngozi embody?",
      options: [
        "Core Definition #13: Taking the lead in a given task and meeting the needs around us",
        "Core Definition #4: Chains of degrees",
        "Myth #2: Inherited leadership",
        "The Fixed Mindset"
      ],
      correct: 0,
      explain: "Ngozi took initiative without permission to meet a real need around her—pure Definition #13 and Demand #5."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "A software intern complains that after two weeks of watching tutorials, she isn't an expert team lead yet. Based on Anders Ericsson's research, what should her mentor advise?",
      options: [
        "Quit immediately because leadership cannot be learned",
        "Mastery requires ~10,000 hours of deliberate practice with focused effort, feedback, and continuous refinement",
        "Just repeat the same basic tutorial passively without seeking feedback",
        "Buy an impressive title instead"
      ],
      correct: 1,
      explain: "Ericsson's research emphasizes sustained, feedback-driven deliberate practice over time (~10,000 hours for world-class mastery)."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "A graduating student has a 4.95 GPA and three student awards, yet refuses to mentor freshmen or solve community issues because 'there's no title in it.' Which definition challenges this attitude?",
      options: [
        "Core Definition #3 & #4: Greatness is measured by contribution, problems solved, and changing the world—not chains of degrees or titles held",
        "Myth #1: Leaders are born",
        "Neuroplasticity theory",
        "The Inheritance Fallacy"
      ],
      correct: 0,
      explain: "Credentials prepare, but impact defines; contribution—not titles or awards—is the goal."
    },
    {
      note: "Core Definitions Synthesis",
      type: "dnd",
      q: "Match each Core Definition quote with its core theme:",
      pairs: [
        { "left": "Not occupying a seat; accomplishing a feat", "right": "Enduring Results (#2)" },
        { "left": "Not talking the lead; taking the lead", "right": "Action & Modeling (#7)" },
        { "left": "Not in titles we wear; in values we bear", "right": "Integrity & Character (#9)" },
        { "left": "Management of Self, Task, Time, Resources", "right": "Holistic Stewardship (#6)" }
      ],
      explain: "These core definitions synthesize Oyedepo's teachings on results, action, values, and self/resource management."
    },
    {
      note: "Key Quotes",
      type: "fill",
      q: "In Core Definition #11, Dr. Oyedepo states: 'Leaders are ___, and committed READERS are potential leaders.'",
      accepted: ["Readers", "readers"],
      display: "Readers",
      explain: "All great leaders are voracious readers who access accumulated wisdom and expand their perspective."
    },
    {
      note: "Psychology & Neuroscience",
      type: "dropdown",
      q: "Research by ___ proves that self-management predicts leadership success.",
      options: ["Daniel Goleman", "James Allen", "Professor A", "Anders Ericsson"],
      correct: "Daniel Goleman",
      explain: "Slide 17 explicitly cites Daniel Goleman's work proving self-management predicts leadership success."
    },
    {
      note: "Core Definitions",
      type: "mcq",
      q: "Why does Slide 23 advise leaders to 'Schedule dedicated thinking time'?",
      options: [
        "To avoid answering urgent team emails",
        "Because thinking enhances problem-solving, strategic planning, decision-making, innovation, and analyzing complex situations",
        "Because reading books is unnecessary if you daydream",
        "To memorize sports statistics"
      ],
      correct: 1,
      explain: "Slide 23 lists those five strategic dividends of committed thinking."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "Seyi often snaps angrily at teammates when project deadlines tighten, blaming his 'fiery temperament.' What foundational element of leadership is Seyi neglecting?",
      options: [
        "Self-management—specifically emotional self-regulation and personal discipline (Core Definition #6 & Slide 17)",
        "Accumulating more degrees",
        "Inherited corporate position",
        "Public speaking volume"
      ],
      correct: 0,
      explain: "Emotional regulation is learnable (neuroscience) and is the first pillar of self-management before leading others."
    },
    {
      note: "The 10 Demands",
      type: "fill",
      q: "Demand #1 of Leadership states: 'Master ___ first.'",
      accepted: ["Yourself", "yourself", "Self", "self"],
      display: "Yourself",
      explain: "Self-mastery is the indispensable foundation before attempting to lead others."
    },
    {
      note: "The 10 Demands",
      type: "mcq",
      q: "Which pair correctly reflects Demands #7 and #8 of Leadership (Slide 28)?",
      options: [
        "Seek comfort and avoid conflict",
        "Accept full responsibility and persist through obstacles",
        "Claim credit for team wins and shift blame for failures",
        "Wait for permission and chase titles"
      ],
      correct: 1,
      explain: "Slide 28: #7 Accept full responsibility; #8 Persist through obstacles."
    },
    {
      note: "Core Definitions",
      type: "mcq",
      q: "In Core Definition #9, why are values superior to titles?",
      options: [
        "Titles change with jobs, elections, and organizational restructuring, whereas values like integrity and service endure",
        "Titles are illegal in modern workplaces",
        "Values pay higher automatic salaries immediately",
        "Titles can never be revoked"
      ],
      correct: 0,
      explain: "Slide 20 contrasts temporary, shifting titles with enduring values (integrity, excellence, character, service orientation)."
    }
  ]
};

fs.writeFileSync('data/courses/DLD111/quiz1.json', JSON.stringify(quiz1, null, 2), 'utf8');
console.log('DLD111 quiz1.json generated with ' + quiz1.questions.length + ' questions.');

// ==========================================
// DLD111 QUIZ 2: Timeless Foundation for Leadership (55 Questions)
// ==========================================
const quiz2 = {
  meta: {
    title: "DLD111 Lecture 2: Timeless Foundation for Leadership Assessment",
    description: "Comprehensive assessment on biblical leadership principles, Genesis origins, the Elizabeth Holmes case study, the 3 pillars (Stewardship, Service, Influence), Covenant vs Contract, and Abraham/Moses/David templates.",
    timeMinutes: 30
  },
  questions: [
    {
      note: "The Leadership Crisis",
      type: "mcq",
      q: "Despite hundreds of leadership books, TED Talks, and podcasts, why do modern leaders still fail spectacularly (political scandals, CEO violations)?",
      options: [
        "Because podcasts are too short to teach management",
        "Because most leadership development focuses on techniques ('what to do') while ignoring character ('who to be')",
        "Because modern technology eliminates the need for leaders",
        "Because organizations have too many ethical rules"
      ],
      correct: 1,
      explain: "Slide 10 explains the crisis: development prioritizes techniques (what to do) while neglecting character (who to be)."
    },
    {
      note: "The Bible as Textbook",
      type: "mcq",
      q: "What paradox does Pastor David Oyedepo (Jnr) highlight about Dr. Oyedepo's bold claim that the Bible is the most dependable text on leadership?",
      options: [
        "It is the longest text, yet the simplest to ignore",
        "It is the oldest text, yet the most current",
        "It is purely religious, yet banned in churches",
        "It was written for kings, yet forbids authority"
      ],
      correct: 1,
      explain: "Slide 4: 'The Paradox: The oldest text, Yet the most current.'"
    },
    {
      note: "What Makes the Bible Different",
      type: "dnd",
      q: "Match each of the 3 distinguishing features of the Bible as a leadership textbook with its explanation:",
      pairs: [
        { "left": "Divine Origin (#1)", "right": "Reveals deeper motivations, fears, and addresses the whole person" },
        { "left": "Universal Application (#2)", "right": "Works across Lagos or London with timeless truths, not fads" },
        { "left": "Character + Competence (#3)", "right": "Emphasizes who you are AND what you do, preventing manipulation" }
      ],
      explain: "Slides 5–7 detail Divine Origin, Universal Application, and Character + Competence."
    },
    {
      note: "What Makes the Bible Different",
      type: "fill",
      q: "According to Slide 7, leadership techniques without character inevitably lead to ___.",
      accepted: ["Manipulation", "manipulation"],
      display: "Manipulation",
      explain: "Slide 7 warns: 'It recognizes that techniques without character lead to manipulation.'"
    },
    {
      note: "The Transformation Difference",
      type: "mcq",
      q: "Complete Dr. David Oyedepo's quote on Slide 8: 'Every other text ___, but this book ___.'",
      options: [
        "Entertains / Commands",
        "Informs / Transforms",
        "Confuses / Clarifies",
        "Criticizes / Celebrates"
      ],
      correct: 1,
      explain: "Other books inform your mind and give techniques/strategies; the Bible transforms your heart, develops character, and changes who you are."
    },
    {
      note: "Real-World Validation",
      type: "mcq",
      q: "Which two historical figures are cited on Slide 9 as real-world proof that biblical leadership principles drive transformative change?",
      options: [
        "Julius Caesar and Napoleon Bonaparte",
        "William Wilberforce and Dr. Martin Luther King Jr.",
        "Elizabeth Holmes and Karl Marx",
        "Genghis Khan and Alexander the Great"
      ],
      correct: 1,
      explain: "Slide 9 cites William Wilberforce and MLK Jr. as historical leaders guided by biblical principles."
    },
    {
      note: "Genesis Origins",
      type: "mcq",
      q: "Which of the following is NOT one of the 'Four Truths' from Genesis 1:26–28 ('Leadership Started In Genesis')?",
      options: [
        "You're designed to lead — It's in your DNA",
        "Leadership is stewardship — You manage, not own",
        "Leadership is shared — Not gender-exclusive (Male & Female)",
        "Leadership is exclusive domination over weaker humans"
      ],
      correct: 3,
      explain: "The four truths are: Designed to lead, Stewardship (manage not own), Shared (Male & Female), and Creative (build up, don't tear down)."
    },
    {
      note: "Genesis Origins",
      type: "fill",
      q: "In Genesis 1:26–28, the fourth truth states that Leadership is ___ — meaning you build up, rather than tear down.",
      accepted: ["Creative", "creative"],
      display: "Creative",
      explain: "Leadership is Creative — build up, don't tear down."
    },
    {
      note: "The Fall (Genesis 3)",
      type: "dnd",
      q: "Match each distorted leadership consequence of the Fall (Genesis 3) with what it replaced:",
      pairs: [
        { "left": "Self-promotion", "right": "Replaced Service" },
        { "left": "Control", "right": "Replaced Care" },
        { "left": "Blame-shifting", "right": "Replaced Accountability" },
        { "left": "Power Abuse", "right": "Replaced Empowerment" }
      ],
      explain: "Slide 12 maps sin's corruption: Self-promotion vs Service, Control vs Care, Blame-shifting vs Accountability, Power Abuse vs Empowerment."
    },
    {
      note: "Case Study: Elizabeth Holmes",
      type: "mcq",
      q: "In the Elizabeth Holmes (Theranos) case study, what fatal error caused the collapse of her multibillion-dollar enterprise?",
      options: [
        "She refused to adopt a minimalist tech persona",
        "The technology didn't work, yet she prioritized maintaining a powerful image over transparency about failures",
        "She lacked media attention and investor interest",
        "She spent too much time mentoring junior staff"
      ],
      correct: 1,
      explain: "Slide 14 ('Image Over Truth'): She prioritized image over honesty about failing blood-testing tech, resulting in fraud."
    },
    {
      note: "Case Study: Elizabeth Holmes",
      type: "fill",
      q: "As a legal consequence of widespread deception at Theranos, Elizabeth Holmes was sentenced to 11 years and ___ months in federal prison.",
      accepted: ["3", "three", "Three"],
      display: "3",
      explain: "Slide 14 records her sentence as 11 years & 3 months in federal prison."
    },
    {
      note: "Three Pillars of Biblical Leadership",
      type: "mcq",
      q: "What are the Three Pillars of Biblical Leadership outlined on Slide 15?",
      options: [
        "Power, Prestige, and Profit",
        "Stewardship, Service, and Influence",
        "Control, Competition, and Compliance",
        "Titles, Charisma, and Wealth"
      ],
      correct: 1,
      explain: "The three pillars are Stewardship, Service, and Influence."
    },
    {
      note: "Pillar 1: Stewardship",
      type: "mcq",
      q: "How does Pillar 1 (Stewardship) define the leader's relationship to organizational resources and people?",
      options: [
        "You're an Owner who can dispose of assets recklessly",
        "You're a Manager, Not an Owner — managing resources faithfully and leaving things better than you found them",
        "You are exempt from accountability because of your title",
        "You should optimize strictly for immediate personal gain"
      ],
      correct: 1,
      explain: "Slide 16: 'You're a Manager, Not an Owner' anchored on Luke 12:48 ('From everyone who has been given much, much will be demanded')."
    },
    {
      note: "Pillar 1: Stewardship",
      type: "dropdown",
      q: "The anchor scripture for Pillar 1 (Stewardship) — 'From everyone who has been given much, much will be demanded' — is found in ___.",
      options: ["Luke 12:48", "Mark 10:43", "Matthew 5:14", "Genesis 3:1"],
      correct: "Luke 12:48",
      explain: "Luke 12:48 underscores accountability in stewardship."
    },
    {
      note: "Pillar 2: Service",
      type: "mcq",
      q: "According to Pillar 2 (Service) and Mark 10:43, how should a biblical leader measure success?",
      options: [
        "By personal fame and followers' fear",
        "By others' growth, doing unglamorous work when needed, celebrating others genuinely, and staying accessible",
        "By avoiding menial tasks reserved for subordinates",
        "By strictly protecting executive privacy"
      ],
      correct: 1,
      explain: "Slide 17: Leadership exists to serve others—motivated by obedience to Christ and love for people."
    },
    {
      note: "Pillar 2: Service",
      type: "fill",
      q: "Mark 10:43 states: 'Whoever wants to become great must be your ___.'",
      accepted: ["Servant", "servant"],
      display: "Servant",
      explain: "Biblical greatness is rooted in sacrificial service motivated by love and obedience to Christ."
    },
    {
      note: "Pillar 3: Influence",
      type: "fill",
      q: "According to Slide 18, Real Leadership = Character + ___.",
      accepted: ["Trust", "trust"],
      display: "Trust",
      explain: "Slide 18: 'Real Leadership = Character + Trust.' Your generation questions authority and follows leaders they TRUST."
    },
    {
      note: "Pillar 3: Influence",
      type: "mcq",
      q: "Why does influence matter especially to the current generation according to Slide 18?",
      options: [
        "This generation blindly obeys any formal title",
        "This generation questions authority, so people follow leaders they TRUST",
        "Influence removes the need for integrity",
        "Modern generations reject all forms of mentorship"
      ],
      correct: 1,
      explain: "Slide 18: 'Your generation questions authority → People follow leaders they TRUST.'"
    },
    {
      note: "Defining Biblical Leadership",
      type: "mcq",
      q: "Which statement accurately captures the formal definition of Biblical Leadership on Slide 19?",
      options: [
        "Using institutional rank to enforce unquestioned obedience",
        "Using your God-given abilities to influence others toward positive purposes through Faithful Stewardship, Sacrificial Service, and Character-driven influence",
        "Mastering secular corporate manipulation tactics",
        "Achieving financial monopolies through competitive ruthlessness"
      ],
      correct: 1,
      explain: "Slide 19 defines biblical leadership through faithful stewardship, sacrificial service, and character-driven influence."
    },
    {
      note: "Biblical vs Secular Leadership",
      type: "dnd",
      q: "Match each Biblical Leadership dimension with its contrasting Secular Leadership counterpart (Slide 20):",
      pairs: [
        { "left": "Authority from God's calling", "right": "Authority from position" },
        { "left": "Serve God's purposes", "right": "Serve personal goals" },
        { "left": "Measured by faithfulness", "right": "Measured by results" },
        { "left": "Accountable to God", "right": "Accountable to bosses" }
      ],
      explain: "Slide 20 contrasts calling vs position, God's purposes vs personal goals, faithfulness vs results, long-term vs short-term, and God vs bosses."
    },
    {
      note: "Biblical vs Secular Leadership",
      type: "mcq",
      q: "In Slide 20's comparison table, how does the time horizon of Biblical Leadership differ from Secular Leadership?",
      options: [
        "Biblical focuses on quarterly profits; Secular focuses on eternity",
        "Biblical takes a long-term perspective; Secular chases short-term wins",
        "Both focus exclusively on daily immediate wins",
        "Biblical rejects planning altogether"
      ],
      correct: 1,
      explain: "Biblical Leadership operates with a long-term perspective, unlike secular leadership's fixation on short-term wins."
    },
    {
      note: "Contract vs Covenant",
      type: "mcq",
      q: "What is the fundamental difference between a 'Contract' and a 'Covenant' in leadership (Slide 21)?",
      options: [
        "A contract is written on paper; a covenant is illegal",
        "Contract is transactional ('I'll do this IF you do that'); Covenant is relational ('I commit REGARDLESS of circumstances')",
        "A contract is permanent; a covenant expires every year",
        "There is no difference between them"
      ],
      correct: 1,
      explain: "Slide 21 teaches that biblical leadership operates on Covenant Principles (long-term commitment), not mere transactions."
    },
    {
      note: "Covenant Templates",
      type: "dnd",
      q: "Match each Covenant Biblical Leader with their assigned leadership archetype and key actions (Slide 22):",
      pairs: [
        { "left": "Abraham — The Pioneer Leader", "right": "Led with vision, faith, generosity & intercession; trusted God's promise" },
        { "left": "Moses — The Transformation Leader", "right": "Developed through humility, mentoring & endurance; led patiently for 40 years" },
        { "left": "David — The Shepherd King", "right": "Excelled in small tasks, admitted faults & valued character over image" }
      ],
      explain: "Slide 22 profiles Abraham (Pioneer), Moses (Transformation), and David (Shepherd King)."
    },
    {
      note: "Covenant Templates",
      type: "mcq",
      q: "Which covenant leader 'excelled in small tasks, admitted faults, and valued character over image'?",
      options: ["Abraham", "Moses", "David (The Shepherd King)", "Pharaoh"],
      correct: 2,
      explain: "David, The Shepherd King, exemplified faithfulness in small tasks (shepherding), transparency when confronted with sin, and character over image."
    },
    {
      note: "Covenant Principles Today",
      type: "mcq",
      q: "What are the '4 Principles from Biblical Leaders' for Covenant Leadership Today (Slide 23)?",
      options: [
        "Career move, Competence precedes character, Short-term flexibility, Personal wealth",
        "Leadership is a Calling, Character Precedes Competence, Long-Term Commitment Required, Success = The flourishing of Others",
        "Title accumulation, Image branding, Blame-shifting, Contractual leverage",
        "Self-promotion, Secrecy, Solo execution, Popularity"
      ],
      correct: 1,
      explain: "Slide 23 lists: Calling (not career move), Character precedes competence, Long-term commitment, and Success = flourishing of others."
    },
    {
      note: "Covenant Principles Today",
      type: "fill",
      q: "Under Covenant Leadership Today, 'Success = The ___ of Others' (measured by positive impact on others).",
      accepted: ["Flourishing", "flourishing"],
      display: "Flourishing",
      explain: "True leadership success is measured by the flourishing and growth of those you lead."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "A tech startup founder discovers a bug in her medical device weeks before a major investor pitch. Remembering the Elizabeth Holmes case study, what does biblical leadership require her to do?",
      options: [
        "Hide the bug and launch a polished marketing campaign to protect investor hype",
        "Prioritize truth over image, disclose the engineering flaw transparently, and fix it before deployment",
        "Blame the junior engineers publicly to preserve her personal brand",
        "Wear a black turtleneck to project visionary authority"
      ],
      correct: 1,
      explain: "Elizabeth Holmes prioritized image over truth and ended in federal prison; biblical leaders prioritize integrity and transparency over image."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "A student union treasurer views the association's funds as a reward for winning elections, using part of the budget for personal outings. Which biblical pillar is he violating?",
      options: [
        "Pillar 1: Stewardship — believing he is an Owner rather than a faithful Manager",
        "Pillar 3: Adaptability",
        "The Inheritance Fallacy",
        "The 10,000-hour rule"
      ],
      correct: 0,
      explain: "Stewardship teaches 'You're a Manager, Not an Owner'—managing resources faithfully and guarding trust (Luke 12:48)."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "After a group project misses its deadline due to poor planning by the team lead, the lead yells at a freshman member and claims 'I did my part; she ruined it.' Which post-Fall leadership distortion is visible here?",
      options: [
        "Care over Control",
        "Blame-shifting instead of Accountability",
        "Service over Self-promotion",
        "Empowerment over Power Abuse"
      ],
      correct: 1,
      explain: "Slide 12 identifies 'Blame-shifting → instead of Accountability' as one of the four consequences of the Fall."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "A class representative stays late after a campus event to help clean up chairs alongside freshmen, even though nobody is filming her. Which pillar and motivation does this reflect?",
      options: [
        "Pillar 2 (Service): Doing unglamorous work motivated by obedience to Christ and love for people",
        "Contractual leadership: Expecting future votes in return",
        "Secular manipulation: Building a personal brand",
        "Pillar 1: Controlling employees"
      ],
      correct: 0,
      explain: "Slide 17 defines biblical service as doing unglamorous work when needed, motivated by obedience to Christ and love for people."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "Two project partners tell each other: 'I will only help you study for the exam IF you carry my lab equipment all semester.' Which model are they using versus Covenant leadership?",
      options: [
        "They are using a Covenant model; Biblical leadership is Transactional",
        "They are using a Transactional Contract model, whereas Biblical leadership operates on Relational Covenant commitment",
        "They are demonstrating Pillar 3 Influence",
        "They are following Moses' transformation model"
      ],
      correct: 1,
      explain: "Slide 21 contrasts Transactional Contracts ('I'll do this IF you do that') with Relational Covenants ('I commit regardless of circumstances')."
    },
    {
      note: "Final Action Mandate",
      type: "fill",
      q: "Complete the three-line call to action at the conclusion of Lecture 2: 'Start where you are. Use what you have. ___ who's around you.'",
      accepted: ["Serve", "serve"],
      display: "Serve",
      explain: "Slide 26 closes with: 'Start where you are. Use what you have. Serve who's around you.'"
    },
    {
      note: "Final Conclusion",
      type: "mcq",
      q: "According to Slide 26, what is leadership genuinely about vs. what is it NOT about?",
      options: [
        "It IS about personal branding and titles; NOT about serving others",
        "It is NOT about titles, impressive accomplishments, or personal branding; it IS about faithfully using influence, making positive differences in others' lives, and serving God's purposes",
        "It is NOT about character; it IS about rapid short-term profits",
        "It IS about controlling teams through fear"
      ],
      correct: 1,
      explain: "Slide 26 contrasts empty title-chasing and personal branding with faithful influence, helping others, and serving God's purposes."
    },
    {
      note: "Next Steps",
      type: "mcq",
      q: "Under 'Your Next Steps — This Semester' (Slide 25), what three actions are students challenged to take?",
      options: [
        "Skip classes, start a business, and avoid mentors",
        "Find a mentor, read and study one biblical account (Abraham/Moses/David), and look for opportunities to serve and make contributions",
        "Focus exclusively on grades and ignore character development",
        "Memorize secular TED Talks"
      ],
      correct: 1,
      explain: "Slide 25 challenges students this semester to find a mentor, study Abraham/Moses/David, and seek service opportunities."
    },
    {
      note: "Genesis Truths",
      type: "mcq",
      q: "How does Genesis 1:26–28 settle the debate on whether women are called to leadership?",
      options: [
        "It limits leadership strictly to firstborn males",
        "It establishes that leadership is shared and NOT gender-exclusive (Male & Female both given dominion)",
        "It restricts women to behind-the-scenes administrative roles",
        "It leaves leadership undefined until the New Testament"
      ],
      correct: 1,
      explain: "Slide 11 Truth #3: 'Leadership is shared - Not gender-exclusive (Male & Female).'"
    },
    {
      note: "Covenant Templates",
      type: "fill",
      q: "Moses, the Transformation Leader, grew through failure, empowered others, and led patiently for ___ years.",
      accepted: ["40", "forty", "Forty"],
      display: "40",
      explain: "Slide 22: Moses led Israel patiently for 40 years."
    },
    {
      note: "Biblical Leadership Pillars",
      type: "mcq",
      q: "According to Pillar 3 (Influence), how does genuine leadership influence grow?",
      options: [
        "Through intimidation and strict punishment",
        "Through consistent integrity, genuine relationships, leading by example, and helping people see possibilities",
        "Through withholding vital information from teammates",
        "Through flashy personal branding without substance"
      ],
      correct: 1,
      explain: "Slide 18 lists: consistent integrity, genuine relationships, leading by example, and helping people see possibilities."
    },
    {
      note: "Core Principle",
      type: "fill",
      q: "Complete the foundational statement on Slide 19: 'Who you ___ matters as much as what you do.'",
      accepted: ["Are", "are"],
      display: "Are",
      explain: "Slide 19 & 23 stress that who you are (character) precedes and matters as much as what you do (competence)."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "In a campus project group, Chike notices a timid first-year student has brilliant coding ideas. Instead of taking credit for the code, Chike coaches him and lets him present to the panel. Which Covenant principle is Chike demonstrating?",
      options: [
        "Success = The flourishing of Others, and Power Empowerment rather than Self-promotion",
        "Contractual selfishness",
        "Power Abuse",
        "Image over Truth"
      ],
      correct: 0,
      explain: "Chike measures success by another's growth and flourishing (Slides 17 & 23)."
    },
    {
      note: "Summary Truths",
      type: "mcq",
      q: "What are the '3 Core Truths of Biblical Leadership' summarized on Slide 24?",
      options: [
        "Control, Profit, and Image",
        "The Bible is your Most Reliable guide; Biblical Leadership is Different (Stewardship + Service + Influence); Biblical Leaders teach Timeless Principles",
        "Secular techniques trump character; Positions last forever; Contracts replace covenants",
        "Charisma alone builds organizations; Mistakes end leadership; Mentorship is unnecessary"
      ],
      correct: 1,
      explain: "Slide 24 summarizes these exact 3 core truths."
    }
  ]
};

fs.writeFileSync('data/courses/DLD111/quiz2.json', JSON.stringify(quiz2, null, 2), 'utf8');
console.log('DLD111 quiz2.json generated with ' + quiz2.questions.length + ' questions.');
