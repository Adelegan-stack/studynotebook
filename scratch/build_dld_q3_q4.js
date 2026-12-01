const fs = require('fs');

// ==========================================
// DLD111 QUIZ 3: Visionary Leadership (55 Questions)
// ==========================================
const quiz3 = {
  meta: {
    title: "DLD111 Lecture 3: Visionary Leadership Assessment",
    description: "Comprehensive assessment covering dimensions of vision, Purpose-Vision connection, 8 essential qualities of visionary leaders, Abraham/Joseph/Moses profiles, Habakkuk principle, and Peter Drucker/Emerson insights.",
    timeMinutes: 30
  },
  questions: [
    {
      note: "What is Vision?",
      type: "mcq",
      q: "Which three key dimensions define 'Vision' in Prof. Abiodun Adebayo's lecture?",
      options: [
        "Wealth, Fame, and Political Power",
        "Foresight, A Clear and Inspiring Mental Image, and Divine Insight into God's Plan",
        "Nostalgia, Physical Sight, and Short-term Budgets",
        "Memorization, Routine, and Compliance"
      ],
      correct: 1,
      explain: "Slide 4 defines Vision across three dimensions: Foresight, Clear & Inspiring Mental Image, and Divine Insight into God's Plan."
    },
    {
      note: "Why Vision Matters",
      type: "fill",
      q: "Proverbs 29:18 warns: 'Where there is no ___, the people perish.'",
      accepted: ["Vision", "vision"],
      display: "Vision",
      explain: "Slide 5 emphasizes that vision is essential, not optional; without it, people drift and organizations stagnate."
    },
    {
      note: "Why Vision Matters",
      type: "dnd",
      q: "Contrast organizational states 'Without Vision' versus 'With Vision' (Slide 5):",
      pairs: [
        { "left": "Without Vision — People", "right": "Drift aimlessly" },
        { "left": "Without Vision — Organizations", "right": "Stagnate & potential stays untapped" },
        { "left": "With Vision — Direction & Energy", "right": "Clear direction & focused energy" },
        { "left": "With Vision — Outcome", "right": "Purpose drives action & legacy created" }
      ],
      explain: "Without vision, people drift and stagnate; with vision, direction is clear, energy is focused, and legacy is created."
    },
    {
      note: "Who is a Leader?",
      type: "mcq",
      q: "What 'Key Insight' does Slide 6 give about the fundamental nature of leadership?",
      options: [
        "Leadership is fundamentally about commanding obedience and accumulating accolades",
        "Leadership is fundamentally about serving and meeting needs, not just achieving goals",
        "Leadership is strictly about holding an executive title",
        "Leadership is about avoiding interpersonal involvement"
      ],
      correct: 1,
      explain: "Slide 6: 'Key Insight: Leadership is fundamentally about serving and meeting needs, not just achieving goals.'"
    },
    {
      note: "Visionary Leadership Defined",
      type: "mcq",
      q: "Which four behavioral traits describe a Visionary Leader on Slide 7?",
      options: [
        "Backward-looking, Traditional, Risk-averse, Profit-obsessed",
        "Forward-thinking, Innovative, Risk-taking (calculated), and Purpose-driven",
        "Passive, Routine-bound, Indecisive, Status-driven",
        "Authoritarian, Secretive, Stubborn, Short-sighted"
      ],
      correct: 1,
      explain: "Slide 7 highlights: Forward-thinking, Innovative, Risk-taking, and Purpose-driven."
    },
    {
      note: "Purpose-Vision Connection",
      type: "fill",
      q: "Complete the Purpose-Vision formula (Slide 8): Divine Purpose → Divine Revelation → Personal ___ → Purposeful Action.",
      accepted: ["Vision", "vision"],
      display: "Vision",
      explain: "Man's vision is derived from his God-given purpose (Genesis 1:26–31) and discovered via divine revelation."
    },
    {
      note: "Certainty of Vision",
      type: "mcq",
      q: "How does 1 Corinthians 14:8 ('For if the trumpet give an uncertain sound, who shall prepare himself to the battle?') apply to visionary leadership?",
      options: [
        "Leaders must learn to play brass instruments",
        "Clarity of vision is essential for mobilization; an unclear vision cannot inspire confidence or commitment",
        "Followers should fight without knowing the mission",
        "Vague, ambiguous goals motivate teams best"
      ],
      correct: 1,
      explain: "Slide 9 explains that just as soldiers need a clear trumpet call, followers need a clear vision to align efforts."
    },
    {
      note: "8 Essential Qualities",
      type: "mcq",
      q: "How many Essential Qualities (Characteristics) of Visionary Leaders are outlined on Slide 10?",
      options: ["4 Qualities", "6 Qualities", "8 Qualities", "12 Qualities"],
      correct: 2,
      explain: "Slide 10 lists 8 qualities: Clear Vision, Inspiration, Innovation, Strategic Thinking, Effective Communication, Empowerment, Adaptability, Long-Term Focus."
    },
    {
      note: "Characteristic #1: Clear Vision",
      type: "mcq",
      q: "Who authored the famous quote on Slide 11: 'The world steps aside for the man who knows where he is going'?",
      options: [
        "Steve Jobs",
        "James Allen",
        "Ralph Waldo Emerson",
        "Peter F. Drucker"
      ],
      correct: 1,
      explain: "Slide 11 pairs James Allen's quote with Dr. David Oyedepo's 'This is not what I saw, when I see what I saw I will know it.'"
    },
    {
      note: "Characteristic #1: Clear Vision",
      type: "fill",
      q: "According to Slide 12, possessing no iota of doubt, operating with no guesswork, and exuding compelling confidence creates ___ Leadership.",
      accepted: ["Magnetic", "magnetic"],
      display: "Magnetic",
      explain: "Slide 12 concludes: 'Result: Clear vision creates Magnetic Leadership.'"
    },
    {
      note: "Characteristic #2: Inspiration",
      type: "mcq",
      q: "What is the 'Critical Principle' regarding Inspiration on Slide 13 (citing Job 32:8)?",
      options: [
        "Fake enthusiasm until followers believe it",
        "Only the INSPIRED can INSPIRE — inspiration flows from a life connected to the divine source",
        "Inspiration is purely genetic",
        "Fear is more effective than inspiration"
      ],
      correct: 1,
      explain: "You cannot give what you do not have: 'Only the INSPIRED can INSPIRE.'"
    },
    {
      note: "Characteristic #3: Innovation",
      type: "mcq",
      q: "Which two quotes/scriptures anchor Characteristic #3 (Innovation) on Slide 15?",
      options: [
        "Luke 14:28 and Peter Drucker",
        "Proverbs 8:12 ('witty inventions') and Steve Jobs ('Innovation distinguishes between a leader and a follower')",
        "Habakkuk 2:2 and Jim Rohn",
        "Hebrews 12:2 and John Quincy Adams"
      ],
      correct: 1,
      explain: "Slide 15 pairs Proverbs 8:12 ('find out knowledge of witty inventions') with Steve Jobs' famous distinction."
    },
    {
      note: "Characteristic #3: Innovation",
      type: "mcq",
      q: "How is 'Innovation' specifically defined on Slide 15?",
      options: [
        "Copying competitors' exact products blindly",
        "The capacity to bring SOMETHING NEW from old and improve on the existing",
        "Rejecting every traditional principle regardless of value",
        "Purchasing expensive software every month"
      ],
      correct: 1,
      explain: "Innovation is 'The capacity to bring SOMETHING NEW from old and improve on the existing.'"
    },
    {
      note: "Characteristic #4: Strategic Thinking",
      type: "dnd",
      q: "Complete the two strategic equations from Slide 18:",
      pairs: [
        { "left": "Vision without STRATEGY", "right": "Dream" },
        { "left": "Strategy without VISION", "right": "Aimless planning" }
      ],
      explain: "Slide 18 warns: Vision without strategy is just a dream; strategy without vision is aimless planning."
    },
    {
      note: "Characteristic #4: Strategic Thinking",
      type: "mcq",
      q: "What warning does Proverbs 21:5 (NIV) give under Strategic Thinking on Slide 17?",
      options: [
        "Haste leads to quick wealth",
        "The plans of the diligent lead to profit as surely as haste leads to poverty",
        "Counting the cost wastes valuable time",
        "Strategic plans prevent divine miracles"
      ],
      correct: 1,
      explain: "Slide 17 emphasizes counting the cost (Luke 14:28–29) and diligent planning over hasty action (Proverbs 21:5)."
    },
    {
      note: "Characteristic #5: Communication",
      type: "dnd",
      q: "Match the three critical elements of 'The Habakkuk Principle' (Habakkuk 2:2, Slide 20) with their meanings:",
      pairs: [
        { "left": "Write it DOWN", "right": "Document vision clearly, not just verbalized" },
        { "left": "Make it PLAIN", "right": "Ensure clarity; avoid complex or confusing language" },
        { "left": "Ensure MOBILITY", "right": "'That he may run who reads it' — inspire immediate action" }
      ],
      explain: "The Habakkuk Principle (Hab 2:2): Write it down, Make it plain, Ensure mobility."
    },
    {
      note: "Characteristic #5: Communication",
      type: "mcq",
      q: "Which of the following is NOT one of the '5 Keys to Effective Communication' listed on Slide 21?",
      options: [
        "Clear & Consistent",
        "Multi-Channel & Two-Way",
        "Contextually Adapted",
        "Cryptic & Exclusive to Senior Staff"
      ],
      correct: 3,
      explain: "The 5 keys are: Clear, Consistent, Multi-Channel, Two-Way (listening as well as speaking), and Contextually Adapted."
    },
    {
      note: "Characteristic #6: Empowerment",
      type: "mcq",
      q: "How did King David exemplify Empowerment in 1 Samuel 22:1–2 (Slide 22)?",
      options: [
        "He rejected anyone with personal debts",
        "He transformed distressed, indebted, and discontented men into mighty warriors",
        "He fought all battles entirely alone",
        "He only recruited wealthy nobles"
      ],
      correct: 1,
      explain: "Slide 22: 'Visionary leaders don't leave people the same way they found them' — David transformed distressed men into mighty warriors."
    },
    {
      note: "Characteristic #6: Empowerment",
      type: "mcq",
      q: "Who stated: 'A good objective of leadership is to help those who are doing poorly to do well and to help those who are doing well to do even better'?",
      options: [
        "John Quincy Adams",
        "Jim Rohn",
        "Peter F. Drucker",
        "James Allen"
      ],
      correct: 1,
      explain: "Slide 23 quotes Jim Rohn alongside John Quincy Adams ('inspire others to dream more, learn more, do more and become more')."
    },
    {
      note: "Characteristic #6: Empowerment",
      type: "dnd",
      q: "Match each of the '5 Key Elements of Empowerment' (Slide 24) with its core action:",
      pairs: [
        { "left": "Delegation", "right": "Entrusting meaningful responsibilities" },
        { "left": "Authority Transfer", "right": "Giving power to make decisions, not just tasks" },
        { "left": "Resource Provision", "right": "Ensuring tools, training, and support" },
        { "left": "Trust Building", "right": "Creating safety for initiative and learning" }
      ],
      explain: "The 5 elements are Delegation, Authority Transfer, Resource Provision, Development Focus, and Trust Building."
    },
    {
      note: "Characteristic #7: Adaptability",
      type: "fill",
      q: "Under Characteristic #7 (Adaptability, 1 Cor 9:20–22), a visionary leader is 'Goal-driven but method-___.'",
      accepted: ["Flexible", "flexible"],
      display: "Flexible",
      explain: "Slide 25: 'Key Truth: Goal-driven but method-flexible.'"
    },
    {
      note: "Characteristic #7: Adaptability",
      type: "mcq",
      q: "What characterizes Paul's 'strategic adaptability' in 1 Corinthians 9:20–22 (Slide 26)?",
      options: [
        "Changing his core gospel message whenever audiences objected",
        "Adjusting tactics to relate to Jews, Gentiles, and the weak WITHOUT ever compromising his core message or values",
        "Refusing to engage with non-Jewish cultures",
        "Abandoning his mission whenever opposition arose"
      ],
      correct: 1,
      explain: "Slide 26: 'Adjusting tactics without abandoning strategy; Modifying methods without compromising mission.'"
    },
    {
      note: "Characteristic #8: Long-Term Focus",
      type: "mcq",
      q: "How did Jesus demonstrate perfect Long-Term Focus according to Hebrews 12:2 (Slide 28)?",
      options: [
        "He avoided all suffering to protect short-term popularity",
        "He saw beyond the cross to the resurrection, endured temporary suffering for eternal gain, and kept the joy set before Him in view",
        "He abandoned His mission when opposed by Pharisees",
        "He focused exclusively on political overthrow of Rome"
      ],
      correct: 1,
      explain: "Slide 28: 'Principle: Keep the end goal constantly in view.'"
    },
    {
      note: "Benefits of Long-Term Focus",
      type: "mcq",
      q: "Which of the following is a listed benefit of Long-Term Focus on Slide 29?",
      options: [
        "Reactive panic during temporary downturns",
        "Strategic Decision-Making, Resilience in Adversity, Wise Resource Allocation, Team Stability, and Legacy Creation",
        "Elimination of all team communication",
        "Focus strictly on daily short-term thrills"
      ],
      correct: 1,
      explain: "Slide 29 lists all five: Strategic Decision-Making, Resilience in Adversity, Resource Allocation, Team Stability, and Legacy Creation."
    },
    {
      note: "Biblical Examples",
      type: "dnd",
      q: "Match each biblical visionary leader with his title and core achievement (Slides 30–36):",
      pairs: [
        { "left": "Abraham — Pioneer of Faith", "right": "Organized 318 men; left homeland without knowing destination; trans-generational legacy" },
        { "left": "Joseph — Strategic Administrator", "right": "Managed Egypt's economy; 7-year famine preparation plan; cross-cultural leader" },
        { "left": "Moses — Transformational Liberator", "right": "40-year unwavering journey; learned from Jethro; multi-tiered leadership" }
      ],
      explain: "Abraham (Pioneer), Joseph (Strategic Administrator), and Moses (Transformational Liberator)."
    },
    {
      note: "Biblical Examples: Abraham",
      type: "fill",
      q: "Showing strategic capability and empowerment, Abraham organized ___ men born in his house to rescue Lot (Genesis 14:14–16).",
      accepted: ["318", "three hundred eighteen"],
      display: "318",
      explain: "Slide 32 notes Abraham organized 318 men—making warriors out of household servants."
    },
    {
      note: "Biblical Examples: Moses",
      type: "mcq",
      q: "Which characteristic of Moses on Slide 36 highlights his humility and openness to outside counsel?",
      options: [
        "He ignored every advisor for 40 years",
        "He learned from his father-in-law Jethro and created a multi-tiered leadership structure",
        "He refused to delegate any disputes",
        "He abandoned the Israelites at the Red Sea"
      ],
      correct: 1,
      explain: "Slide 36 highlights that Moses 'Learned from father-in-law Jethro' and empowered a multi-tiered structure."
    },
    {
      note: "Shared Traits",
      type: "mcq",
      q: "Which trait was shared by Abraham, Joseph, and Moses before stepping into full leadership (Slide 37)?",
      options: [
        "Instant promotion without trials",
        "Character Formation — significant development before full leadership, plus a balance of faith and diligent action",
        "Inherited political dynasties",
        "Solo execution without developing others"
      ],
      correct: 1,
      explain: "Slide 37 lists 8 shared traits: Divine Calling, Obedient Response, Character Formation, Strategic Capability, Long-Term Impact, Empowerment Focus, Faithfulness Under Pressure, Balance of Faith & Action."
    },
    {
      note: "Cultivating Personal Vision",
      type: "mcq",
      q: "In the 'Five Essential Steps' to cultivate personal vision (Slide 38), what does 'Environmental Scanning' mean?",
      options: [
        "Checking weather forecasts daily",
        "Understanding the context and needs of your sphere of influence",
        "Only looking at your own internal feelings",
        "Ignoring external market and community realities"
      ],
      correct: 1,
      explain: "Slide 38 defines Environmental Scanning as understanding the context and needs of your sphere."
    },
    {
      note: "Building a Culture of Vision",
      type: "mcq",
      q: "Who authored the famous quote on Slide 40: 'Culture eats strategy for breakfast!'?",
      options: [
        "Ralph Waldo Emerson",
        "Peter F. Drucker",
        "Steve Jobs",
        "John Maxwell"
      ],
      correct: 1,
      explain: "Slide 40 cites Peter F. Drucker: 'Culture eats strategy for breakfast!' alongside 5 elements of building a culture of vision."
    },
    {
      note: "Sustaining Vision",
      type: "mcq",
      q: "Which is the FIRST Victory Strategy listed on Slide 41 for sustaining vision through challenges?",
      options: [
        "Abandon the mission temporarily",
        "Reconnect with God as source (Spiritual Renewal)",
        "Hide challenges from your team",
        "Replace your core vision every month"
      ],
      correct: 1,
      explain: "Slide 41 lists: Reconnect with God (Spiritual Renewal), Surround yourself with vision-sharers, Celebrate incremental progress, Keep long-term goal in view, and Adaptive Strategy."
    },
    {
      note: "The Pathfinder's Call",
      type: "fill",
      q: "Complete Ralph Waldo Emerson's Pathfinder quote (Slide 42): 'Do not follow where the path may lead. Go instead where there is no path and leave a ___.'",
      accepted: ["Trail", "trail"],
      display: "Trail",
      explain: "Be a Visionary Leader. Be a Pathfinder — go where there is no path and leave a trail."
    },
    {
      note: "Action Steps",
      type: "mcq",
      q: "Under 'Your Action Steps This Week' (Slide 44), how long should your initial written vision statement be?",
      options: [
        "A 50-page legal thesis",
        "1–2 clear sentences",
        "A single buzzword",
        "Never write it down; keep it secret"
      ],
      correct: 1,
      explain: "Slide 44 recommends writing a vision statement of '1-2 clear sentences'."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "A campus tech club president announces at every meeting: 'We want to be great and do big things!' After a semester, members drift away and nothing is built. Which principle from Lecture 3 explains this failure?",
      options: [
        "1 Corinthians 14:8 & Habakkuk 2:2 — An unclear, undocumented trumpet sound cannot mobilize action; vision must be written down and made plain",
        "Too much delegation",
        "Over-reliance on Peter Drucker's quote",
        "Excessive strategic planning"
      ],
      correct: 0,
      explain: "Without clear, plain documentation (Habakkuk 2:2) and clarity of direction (1 Cor 14:8), people drift and cannot align their efforts."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "Ada has a bold dream to eliminate food waste across university cafeterias, but has not analyzed costs, logistics, or timelines. Based on Slide 18, what is Ada's vision right now?",
      options: [
        "Aimless planning",
        "A Dream (Vision without Strategy = Dream)",
        "Magnetic leadership",
        "Complete strategic execution"
      ],
      correct: 1,
      explain: "Slide 18: 'Vision without STRATEGY = Dream.' She must count the cost and plan diligently."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "During a severe economic downturn, a Christian outreach team switches from large stadium events to targeted digital mentorship and small community hubs, while preserving their exact core mission. Which quality are they practicing?",
      options: [
        "Compromising their foundational values",
        "Characteristic #7: Strategic Adaptability — adjusting tactics/methods while maintaining the core vision and mission",
        "Short-term panic",
        "Fixed mindset"
      ],
      correct: 1,
      explain: "Like Apostle Paul (1 Cor 9:20–22), they are goal-driven yet method-flexible."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "A department director delegates a task to a junior officer but forbids the officer from making any small decisions without calling her first, and provides no training tools. Which elements of Empowerment (Slide 24) are missing?",
      options: [
        "Authority Transfer, Resource Provision, and Trust Building",
        "Foresight and Environmental Scanning",
        "Storytelling and Word Pictures",
        "Spiritual Renewal"
      ],
      correct: 0,
      explain: "True empowerment requires Authority Transfer (decision power, not just tasks), Resource Provision (tools/training), and Trust Building."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "While designing a new software product, an engineering lead tells her team: 'Never question our 2010 architecture; it worked fine back then.' Which visionary quality is she suppressing?",
      options: [
        "Long-Term Focus",
        "Characteristic #3: Innovation — questioning existing paradigms and never being content with the status quo",
        "Habakkuk Principle",
        "Obedient Response"
      ],
      correct: 1,
      explain: "Slide 16 states innovative leaders 'are never content with the status quo' and 'question existing paradigms'."
    },
    {
      note: "Communicating Vision",
      type: "dropdown",
      q: "To make a vision tangible and help audiences emotionally experience the future, leaders use stories and paint ___.",
      options: ["word pictures", "legal contracts", "financial spreadsheets", "complex jargon"],
      correct: "word pictures",
      explain: "Slide 39: 'Paint Word Pictures — Help people see and experience the future.'"
    },
    {
      note: "Communicating Vision",
      type: "mcq",
      q: "Why must a leader 'Repeat Consistently' across multiple channels when communicating vision (Slide 39)?",
      options: [
        "Because people rarely retain or act on a strategic vision after hearing it only once",
        "Because repetition eliminates the need to write it down",
        "To fill empty meeting agendas",
        "Because storytelling never works"
      ],
      correct: 0,
      explain: "Consistent repetition across channels reinforces clarity, commitment, and alignment."
    }
  ]
};

fs.writeFileSync('data/courses/DLD111/quiz3.json', JSON.stringify(quiz3, null, 2), 'utf8');
console.log('DLD111 quiz3.json generated with ' + quiz3.questions.length + ' questions.');

// ==========================================
// DLD111 QUIZ 4: Principles of Strategic Leadership (55 Questions)
// ==========================================
const quiz4 = {
  meta: {
    title: "DLD111 Lecture 4: Principles of Strategic Leadership Assessment",
    description: "Comprehensive assessment on Prof. Timothy Anake's 10 principles of strategic leadership, Strategic vs Operational thinking, SMART goals, KPIs, Change leadership, Ethics, Stakeholders, and Simon Sinek's closing insight.",
    timeMinutes: 30
  },
  questions: [
    {
      note: "Definition",
      type: "mcq",
      q: "How does Prof. Timothy Anake define 'Strategic Leadership' on Slide 3?",
      options: [
        "Enforcing daily attendance schedules in stable environments",
        "The ability to influence others to make decisions that enhance an organization's long-term success, while managing change, uncertainty, and limited resources",
        "Maximizing quarterly shareholder dividends regardless of moral cost",
        "Predicting future stock prices with mathematical certainty"
      ],
      correct: 1,
      explain: "Slide 3 defines Strategic Leadership as influencing decisions for long-term success while managing change, uncertainty, and limited resources."
    },
    {
      note: "Why Strategic Leadership Matters",
      type: "mcq",
      q: "According to Slide 4, what separates 'great leaders' from 'good managers'?",
      options: [
        "Operational efficiency alone",
        "Strategic thinking and the ability to balance TODAY and TOMORROW",
        "Higher salaries",
        "Avoiding disruption and change"
      ],
      correct: 1,
      explain: "Slide 4 states: 'Strategic thinking separates great leaders from good managers' and leaders must balance TODAY and TOMORROW."
    },
    {
      note: "The 10 Principles Overview",
      type: "mcq",
      q: "How many core principles of strategic leadership form the framework of Lecture 4?",
      options: ["5 Principles", "7 Principles", "10 Principles", "12 Principles"],
      correct: 2,
      explain: "Slide 5 presents 'The 10 Principles Overview'."
    },
    {
      note: "Principle #1: Vision & Direction",
      type: "fill",
      q: "Under Principle #1 (Vision & Direction), Slide 7 warns: 'Without Vision, organizations ___.'",
      accepted: ["Drift", "drift"],
      display: "Drift",
      explain: "Vision gives purpose, provides direction when paths are unclear, motivates during challenges, and aligns decision-making."
    },
    {
      note: "Principle #1: From Vision to Action",
      type: "mcq",
      q: "How do good strategic leaders translate a grand vision into actionable goals (Slide 8)?",
      options: [
        "Keep the vision abstract so staff can interpret it freely",
        "Break down the grand vision, create concrete objectives & milestones, make it understandable/executable, and connect daily work to bigger purpose",
        "Wait for market competitors to act first",
        "Focus only on executive meetings"
      ],
      correct: 1,
      explain: "Slide 8 outlines these 4 steps to move from vision to action."
    },
    {
      note: "Principle #2: Strategic vs Operational",
      type: "dnd",
      q: "Match each Operational Thinking attribute with its Strategic Thinking counterpart (Slide 10):",
      pairs: [
        { "left": "Operational: Focuses on today", "right": "Strategic: Focuses on tomorrow" },
        { "left": "Operational: How do we do it?", "right": "Strategic: What should we do?" },
        { "left": "Operational: Efficiency", "right": "Strategic: Effectiveness" },
        { "left": "Operational: Reactive", "right": "Strategic: Proactive" }
      ],
      explain: "Slide 10 contrasts Operational (Today, How, Efficiency, Reactive) with Strategic (Tomorrow, What, Effectiveness, Proactive)."
    },
    {
      note: "Principle #2: Tools",
      type: "mcq",
      q: "What is 'Scenario Analysis' as a tool for strategic thinking on Slide 11?",
      options: [
        "Predicting one exact future and ignoring all other possibilities",
        "Asking 'What if...?', developing multiple possible futures, and preparing responses for each ('Don't predict—prepare')",
        "Writing fictional novels for staff entertainment",
        "Auditing past accounting ledgers only"
      ],
      correct: 1,
      explain: "Slide 11 summarizes Scenario Analysis: 'What if...?' -> Develop multiple possible futures -> Prepare responses -> 'Don't predict—prepare'."
    },
    {
      note: "Principle #3: Alignment",
      type: "mcq",
      q: "Which of the following is a 'Common Problem' identified under The Alignment Challenge (Slide 13)?",
      options: [
        "Employees having too much clarity on their goals",
        "Great strategy paired with poor execution, people working hard on wrong things, resources spread too thin, and silos preventing coordination",
        "Saying 'no' to non-strategic activities",
        "Over-investment in strategic priorities"
      ],
      correct: 1,
      explain: "Slide 13 lists poor execution, working hard on wrong things, thin resources, and organizational silos as the core alignment challenges."
    },
    {
      note: "Principle #3: Alignment",
      type: "fill",
      q: "To allocate resources strategically under Principle #3 (Slide 14), leaders must invest time, money, and talent strategically and say '___' to non-strategic activities.",
      accepted: ["No", "no"],
      display: "No",
      explain: "Strategic discipline requires saying 'no' to distractions and non-strategic activities."
    },
    {
      note: "Principle #4: Ethics",
      type: "mcq",
      q: "Why do ethics matter strategically according to Slide 16?",
      options: [
        "Unethical shortcuts build lasting trust with customers",
        "Short-term unethical gains destroy long-term success (customers leave, talent quits, regulators investigate, trust evaporates), whereas ethical behavior builds sustainable competitive advantage",
        "Ethics only matter for non-profit charities",
        "Regulators ignore unethical corporate leaders"
      ],
      correct: 1,
      explain: "Slide 16: 'Short-term unethical gains destroy long-term success' and 'Ethical Behaviour builds sustainable competitive advantage.'"
    },
    {
      note: "Principle #4: Pillars of Ethics",
      type: "dnd",
      q: "Match each of the 4 Pillars of Ethical Leadership (Slide 17) with its definition:",
      pairs: [
        { "left": "Transparency", "right": "Open communication about decisions" },
        { "left": "Honesty", "right": "Truthfulness, even when uncomfortable" },
        { "left": "Fairness", "right": "Treating all stakeholders equitably" },
        { "left": "Accountability", "right": "Taking responsibility for outcomes" }
      ],
      explain: "Slide 17 defines Transparency, Honesty, Fairness, and Accountability."
    },
    {
      note: "Principle #5: Change Leadership",
      type: "mcq",
      q: "According to Slide 19, what are the four primary reasons people resist organizational change?",
      options: [
        "Higher pay, extra vacation, clear communication, and new offices",
        "Fear of the Unknown, Loss of Competence in current roles, Disruption of Relationships, and Skepticism about necessity",
        "Excessive training, abundant clarity, strong trust, and empathy",
        "Too much stakeholder consultation"
      ],
      correct: 1,
      explain: "Slide 19 identifies Fear of the Unknown, Loss of Competence, Disruption of Relationships, and Skepticism."
    },
    {
      note: "Principle #5: Change Leadership",
      type: "mcq",
      q: "When communicating through transitions (Slide 20), how should a strategic leader treat resistance and communication frequency?",
      options: [
        "Dismiss resisters quietly and reduce meetings",
        "Address resistance directly (don't dismiss it), explain WHY/WHAT/HOW/WHEN/WHO, and increase communication frequency dramatically",
        "Wait until the transition finishes before explaining why it happened",
        "Delegate all change announcements to anonymous memos"
      ],
      correct: 1,
      explain: "Slides 19 & 20: Address resistance directly, explain the 5 W's/H, and increase communication frequency dramatically."
    },
    {
      note: "Principle #6: Strategic Communication",
      type: "dnd",
      q: "Match each of the '3 Powerful Tools' that bring strategy to life (Slide 23) with its function:",
      pairs: [
        { "left": "Stories", "right": "Narratives illustrating principles in action" },
        { "left": "Data", "right": "Evidence showing why strategy matters" },
        { "left": "Examples", "right": "Concrete illustrations for daily work" }
      ],
      explain: "Slide 23 highlights Stories, Data, and Examples, reminding leaders: 'Listening is as important as speaking!'"
    },
    {
      note: "Principle #6: Strategic Communication",
      type: "mcq",
      q: "What three core principles govern Strategic Communication on Slide 22?",
      options: [
        "Use complex jargon, state it once, and use only email",
        "Keep it Simple, Be Consistent (repeat core messages), and Use Multiple Channels (town halls, emails, one-on-ones, videos)",
        "Keep details secret, speak ambiguously, and limit channels",
        "Rely strictly on formal legal contracts"
      ],
      correct: 1,
      explain: "Slide 22 outlines: Keep it Simple, Be Consistent, Use Multiple Channels."
    },
    {
      note: "Principle #7: Collaboration & Empowerment",
      type: "mcq",
      q: "How does Principle #7 characterize Collaboration & Empowerment on Slide 24?",
      options: [
        "Centralizing every decision at the top",
        "Leveraging Collective Intelligence — empowering teams and diverse perspectives",
        "Eliminating teamwork to foster individual rivalry",
        "Ignoring dissenting opinions"
      ],
      correct: 1,
      explain: "Slide 24: 'This is about Leveraging Collective Intelligence.'"
    },
    {
      note: "Principle #7: Why Empowerment Matters",
      type: "mcq",
      q: "According to Slide 25, what are the twin benefits of Delegation and Team Input?",
      options: [
        "Delegation slows down execution; team input creates chaos",
        "Delegation multiplies impact, develops future leaders, and frees you for strategic issues; team input reveals blind spots, challenges assumptions, and generates creative solutions",
        "Delegation removes accountability from the leader",
        "Team input guarantees unanimous agreement immediately"
      ],
      correct: 1,
      explain: "Slide 25 details how delegation multiplies impact and team diversity uncovers blind spots and creative solutions."
    },
    {
      note: "Principle #8: SMART Goals",
      type: "dnd",
      q: "Match each letter of the 'SMART Goals' acronym (Slide 27) with its exact definition:",
      pairs: [
        { "left": "Specific", "right": "Clearly defined outcomes" },
        { "left": "Measurable", "right": "Quantifiable indicators" },
        { "left": "Achievable", "right": "Challenging but realistic" },
        { "left": "Relevant", "right": "Aligned with strategic priorities" }
      ],
      explain: "S=Specific, M=Measurable, A=Achievable, R=Relevant, T=Time-bound (Clear deadlines)."
    },
    {
      note: "Principle #8: SMART Goals",
      type: "fill",
      q: "In the SMART Goals framework, the 'T' stands for ___-bound (having clear deadlines).",
      accepted: ["Time", "time"],
      display: "Time",
      explain: "Time-bound means setting clear deadlines."
    },
    {
      note: "Principle #8: KPIs & Learning Cycle",
      type: "mcq",
      q: "How are Key Performance Indicators (KPIs) described on Slide 28, and what is the danger of choosing too many metrics?",
      options: [
        "KPIs are bureaucratic paperwork; more metrics always equal better clarity",
        "KPIs are the vital signs of organizational health; too many metrics create confusion, while too few provide insufficient insight",
        "KPIs only measure employee attendance",
        "KPIs eliminate the need for review cycles"
      ],
      correct: 1,
      explain: "Slide 28: KPIs are organizational vital signs; select a focused set reflecting strategic progress, not just activity."
    },
    {
      note: "Principle #8: Learning Cycle",
      type: "dropdown",
      q: "In Slide 28's Learning Cycle, after 'Review → Learn → Adjust → ___', the cycle loops back to 'Review'.",
      options: ["Implement", "Abandon", "Celebrate", "Delegate"],
      correct: "Implement",
      explain: "The Learning Cycle is: Review → Learn → Adjust → Implement → Review."
    },
    {
      note: "Principle #9: Innovation",
      type: "mcq",
      q: "Beyond creating breakthrough products, what else does 'The Innovation Mindset' encompass on Slide 30?",
      options: [
        "Cutting salaries to save cash",
        "Better ways to serve customers, improved processes, and creative problem-solving",
        "Ignoring customer feedback",
        "Copying competitors' advertisements"
      ],
      correct: 1,
      explain: "Slide 30 emphasizes service improvements, process optimization, and creative problem-solving."
    },
    {
      note: "Principle #9: Calculated Risk-Taking",
      type: "mcq",
      q: "How does Slide 31 distinguish 'Calculated Risk-Taking' from 'reckless gambling'?",
      options: [
        "Calculated risk-taking forbids any experimentation",
        "Calculated risk-taking assesses risks intelligently, takes informed chances, limits downside exposure, and celebrates smart experiments even when they fail",
        "Reckless gambling limits downside exposure",
        "Calculated risk-taking punishes all failed experiments severely"
      ],
      correct: 1,
      explain: "Slide 31: 'Small Improvements compound into major Competitive Advantages.'"
    },
    {
      note: "Principle #10: Stakeholders",
      type: "dnd",
      q: "Match each Stakeholder group with their primary competing interest (Slides 33–34):",
      pairs: [
        { "left": "Employees", "right": "Job security" },
        { "left": "Shareholders / Investors", "right": "Financial returns" },
        { "left": "Customers", "right": "Low prices & value" },
        { "left": "Communities", "right": "Environmental protection" }
      ],
      explain: "Slide 34 illustrates how stakeholders want different things, requiring creative solutions that address multiple needs."
    },
    {
      note: "Principle #10: Stakeholders",
      type: "mcq",
      q: "Besides Employees, Customers, Investors, and Community, which two groups are listed on Slide 33 under 'Who Are Your Stakeholders?'",
      options: [
        "Competitors and Critics",
        "Suppliers (partners in value chain) and Regulators (government/regulatory bodies)",
        "Celebrities and Journalists",
        "Auditors and Tourists"
      ],
      correct: 1,
      explain: "Slide 33 lists 6 stakeholder groups: Employees, Customers, Investors, Community, Suppliers, and Regulators."
    },
    {
      note: "The Strategic Framework",
      type: "dnd",
      q: "Group the 10 Principles into the 3 phases of 'The Strategic Leadership Framework' (Slide 35):",
      pairs: [
        { "left": "Vision & Strategic Thinking", "right": "Foundation (Provide direction)" },
        { "left": "Alignment & Communication", "right": "Execution (Ensure understanding)" },
        { "left": "Collaboration & Empowerment", "right": "Execution (Create capability)" },
        { "left": "Measurement, Ethics, Change & Stakeholders", "right": "Sustainability (Improvement, value, adaptation)" }
      ],
      explain: "Slide 35 organizes the 10 principles into Foundation, Execution, and Sustainability."
    },
    {
      note: "Bringing It All Together",
      type: "mcq",
      q: "According to Slide 36, Strategic Leadership is:",
      options: [
        "Purely an intuitive art with zero analytical rigor",
        "Both Art and Science — requiring analytical thinking AND emotional intelligence, balancing long-term vision AND short-term execution, demanding bold decisions AND careful listening",
        "Strictly reserved for CEOs over age 50",
        "Mastered purely by reading slides once"
      ],
      correct: 1,
      explain: "Slide 36 stresses Art + Science, analytical + EQ, long-term + short-term, bold decisions + careful listening; mastery comes through practice."
    },
    {
      note: "Conclusion",
      type: "mcq",
      q: "Who authored the closing quote on Slide 39: 'Leadership is not about being in charge. It is about taking care of those in your charge'?",
      options: [
        "John Kotter",
        "Simon Sinek",
        "Satya Nadella",
        "Peter Drucker"
      ],
      correct: 1,
      explain: "Slide 39 features Simon Sinek's quote on leadership as care and stewardship."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "An e-commerce company holds an emergency meeting because website traffic dropped 30% today. One manager focuses solely on clearing today's server logs; the director asks 'What emerging consumer trends over the next 3 years will replace our current app?' Who is demonstrating Strategic Thinking?",
      options: [
        "The manager fixing today's log",
        "The director asking 'What should we do?' with a tomorrow-focused, proactive outlook",
        "Neither; both are ignoring efficiency",
        "Only the IT support intern"
      ],
      correct: 1,
      explain: "Strategic thinking focuses on tomorrow, asks 'What should we do?', pursues effectiveness, and is proactive (Slide 10)."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "A hospital announces a sudden switch to electronic health records starting Monday without explaining why, what changes, or providing training. Nurses resist fiercely. Using Principle #5 (Slides 19–20), why did resistance spike?",
      options: [
        "Nurses hate technology inherently",
        "Leadership failed to address Fear of the Unknown and Loss of Competence, and failed to communicate WHY/WHAT/HOW/WHEN/WHO frequently",
        "Electronic records are less efficient than paper",
        "The hospital used too many communication channels"
      ],
      correct: 1,
      explain: "Change resistance stems from fear of the unknown and loss of competence; leaders must communicate the 5 W's/H frequently."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "A manufacturing CEO secretly dumps toxic wastewater into a river to cut quarterly expenses and boost shareholder dividends by 8%. Within a year, regulators fine the company, customers boycott, and top engineers resign. Which principle explains this collapse?",
      options: [
        "Principle #4 & #10: Short-term unethical gains destroy long-term success and violate stakeholder awareness",
        "Principle #8: Too few KPIs",
        "Principle #7: Over-delegation",
        "Principle #6: Multi-channel communication"
      ],
      correct: 0,
      explain: "Slides 16 & 34 show unethical shortcuts evaporate trust, trigger regulators, and harm community stakeholders."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "A student startup team sets a goal: 'We want to be really successful soon.' Why does this fail Principle #8 (Performance Measurement)?",
      options: [
        "It violates SMART criteria — it is neither Specific, Measurable, nor Time-bound",
        "It is too ambitious",
        "It includes too many KPIs",
        "It focuses on stakeholders"
      ],
      correct: 0,
      explain: "Effective goals must be Specific, Measurable, Achievable, Relevant, and Time-bound (Slide 27)."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "A marketing team keeps saying 'Yes' to every random campus sponsorship request, leaving no budget or staff hours for their core annual product launch. Which Strategic Principle are they violating?",
      options: [
        "Principle #3: Alignment of People & Resources — failing to say 'no' to non-strategic activities",
        "Principle #9: Celebrating experiments",
        "Principle #5: Resistance to change",
        "Principle #1: Reading quotes"
      ],
      correct: 0,
      explain: "Slide 14: Alignment requires allocating resources strategically and saying 'no' to non-strategic activities."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "An engineering team tries a novel prototype battery after careful risk analysis. It fails during lab testing, yet yielded valuable safety data. Following Principle #9 (Slide 31), how should the strategic leader respond?",
      options: [
        "Fire the lead engineer immediately to discourage future risk",
        "Celebrate the smart experiment, extract lessons learned, and refine the next iteration",
        "Hide the test results from investors permanently",
        "Ban all future R&D prototypes"
      ],
      correct: 1,
      explain: "Slide 31: 'Celebrate smart experiments, even when they fail' because small improvements compound into competitive advantages."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "A mid-level university club member thinks, 'I can't apply strategic leadership because I'm not the President yet.' What does Slide 37 remind this student?",
      options: [
        "Wait until you hold an executive office",
        "Strategic leadership isn't reserved for the top — you can lead from wherever you are",
        "Only faculty professors can think strategically",
        "You must first inherit a title"
      ],
      correct: 1,
      explain: "Slide 37: 'Remember: Strategic leadership isn't reserved for the top. You can lead from wherever you are.'"
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "A dashboard tracks 95 different daily metrics for a 10-person team, leaving everyone confused about what actually matters. Which KPI best practice (Slide 28) is violated?",
      options: [
        "Too few metrics provide insufficient insight",
        "Select a focused set of indicators that reflect strategic progress, not activity—too many metrics create confusion",
        "SMART goals should never be quantified",
        "Avoid the Learning Cycle"
      ],
      correct: 1,
      explain: "Slide 28 warns that too many metrics create confusion and KPIs must track strategic progress, not mere busy activity."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "To satisfy shareholders demanding higher returns, customers wanting fair prices, and communities wanting clean air, an automaker invests in solar-powered automated factories that cut long-term energy costs and zero out emissions. This exemplifies:",
      options: [
        "Reckless gambling",
        "Principle #10: Balancing competing stakeholder interests via creative solutions",
        "Organizational silos",
        "Operational reactivity"
      ],
      correct: 1,
      explain: "Slide 34: 'Strategic leaders seek CREATIVE SOLUTIONS that address multiple stakeholder needs.'"
    },
    {
      note: "Principle #2: Big Picture Questions",
      type: "fill",
      q: "Under Big Picture Questions (Slide 11), strategic leaders ask: 'How do market trends affect us? What are competitors doing? And what will ___ need tomorrow?'",
      accepted: ["Customers", "customers", "Clients", "clients"],
      display: "Customers",
      explain: "Anticipating tomorrow's customer needs prevents strategic obsolescence."
    },
    {
      note: "Synthesis",
      type: "fill",
      q: "According to Slide 36, 'These 10 principles provide the Foundation. But ___ comes through practice.'",
      accepted: ["Mastery", "mastery"],
      display: "Mastery",
      explain: "Knowledge of principles is the foundation, while continuous practice produces mastery."
    },
    {
      note: "Principle #6: Listening",
      type: "mcq",
      q: "What crucial reminder concludes Slide 23 ('Bringing Strategy to Life') regarding communication?",
      options: [
        "Speak louder than anyone in the room",
        "Listening is as important as speaking!",
        "Never revise a strategy once written",
        "Data alone makes stories unnecessary"
      ],
      correct: 1,
      explain: "Slide 23 concludes: 'Remember: Listening is as important as speaking!' (Two-way communication)."
    }
  ]
};

fs.writeFileSync('data/courses/DLD111/quiz4.json', JSON.stringify(quiz4, null, 2), 'utf8');
console.log('DLD111 quiz4.json generated with ' + quiz4.questions.length + ' questions.');
