const fs = require('fs');

// ==========================================
// DLD111 QUIZ 5: From Management to Leadership (55 Questions)
// ==========================================
const quiz5 = {
  meta: {
    title: "DLD111 Lecture 5: From Management to Leadership Assessment",
    description: "Comprehensive assessment on Dr. Adedayo Odukoya's lecture differentiating management vs leadership, Kotter's maxim, Oyedepo/Nadella/Kagame/Okonjo-Iweala case studies, mindset shifts, and situational application.",
    timeMinutes: 30
  },
  questions: [
    {
      note: "What Is Management?",
      type: "mcq",
      q: "How does Dr. Adedayo Odukoya define 'Management' on Slide 5?",
      options: [
        "Creating revolutionary visions out of nothing",
        "Systematic approaches to coordinate people and resources efficiently",
        "Inspiring followers through emotional storytelling",
        "Eliminating all policies and compliance rules"
      ],
      correct: 1,
      explain: "Slide 5 defines Management as 'Systematic approaches to coordinate people and resources efficiently.'"
    },
    {
      note: "Management Functions",
      type: "mcq",
      q: "Which four functions represent the 'Key Functions' of Management on Slide 5?",
      options: [
        "Dreaming, Inspiring, Challenging, Delegating",
        "Planning, Organizing, Controlling, and Coordinating",
        "Storytelling, Mentoring, Visioning, Risk-taking",
        "Hiring, Firing, Advertising, Investing"
      ],
      correct: 1,
      explain: "Slide 5 lists Planning, Organizing, Controlling, and Coordinating."
    },
    {
      note: "Characteristics of Management",
      type: "mcq",
      q: "Which of the following accurately describes the core characteristics of Management on Slide 6?",
      options: [
        "Focus on change, influence, 'WHY?', and long-term orientation",
        "Focus on processes/systems/efficiency, authority from position, stability/predictability, concern with 'HOW', short-to-medium term orientation",
        "Rejection of schedules and performance metrics",
        "Informal influence without organizational structure"
      ],
      correct: 1,
      explain: "Slide 6 summarizes Management as processes/efficiency, positional authority, stability, 'HOW', and short-to-medium term."
    },
    {
      note: "Anecdote: The Efficient Manager",
      type: "mcq",
      q: "In the 'Lagos Bank Branch Manager' anecdote (Slide 8), why did the branch suffer 40% staff turnover in two years despite clean audits and met targets?",
      options: [
        "The branch failed all compliance rules",
        "Employees felt like 'cogs in a machine' — efficiently managed, but not led",
        "The bank closed down its Lagos operations",
        "Salaries were delayed by six months"
      ],
      correct: 1,
      explain: "Slide 8 illustrates that one can be a good manager (hitting targets and clean audits) yet a poor leader if staff feel dehumanized and uninspired."
    },
    {
      note: "What Is Leadership?",
      type: "fill",
      q: "Slide 10 defines Leadership as 'The capacity to Influence, ___, and Guide others toward a Compelling Vision.'",
      accepted: ["Inspire", "inspire"],
      display: "Inspire",
      explain: "The 4 key elements of leadership on Slide 10 are Vision, Influence, Inspiration, and Trust."
    },
    {
      note: "Core Leadership Functions",
      type: "dnd",
      q: "Match each of the 4 Core Leadership Functions (Slide 11) with its description:",
      pairs: [
        { "left": "Setting Direction", "right": "Developing vision and strategy" },
        { "left": "Aligning People", "right": "Building coalitions of believers" },
        { "left": "Motivating & Inspiring", "right": "Energizing people through obstacles" },
        { "left": "Developing Others", "right": "Growing capabilities" }
      ],
      explain: "Slide 11 distinguishes Setting Direction, Aligning People, Motivating & Inspiring, and Developing Others."
    },
    {
      note: "Case Study: Dr. David Oyedepo",
      type: "mcq",
      q: "What 'Key Insight' is drawn from Dr. David Oyedepo's journey starting in 1981 with no building or congregation (Slide 12)?",
      options: [
        "Strict adherence to legacy administrative templates",
        "Not managing what exists — creating what did not exist",
        "Waiting until massive capital is donated before casting a vision",
        "Focusing strictly on local neighborhoods"
      ],
      correct: 1,
      explain: "Slide 12 highlights Winners' Chapel across 6 continents, Faith Tabernacle (50,000+ seats), and CU/Landmark: 'Not managing what exists — creating what did not exist.'"
    },
    {
      note: "Case Study: Satya Nadella",
      type: "mcq",
      q: "In 2014, Microsoft was technically sound but culturally stagnant. What strategic leadership shift did Satya Nadella champion (Slide 13)?",
      options: [
        "From cloud computing back to floppy disks",
        "From 'How do we protect Windows?' to 'How do we empower every person to achieve more?'",
        "From empowering employees to stricter micro-management",
        "Cutting all research and development budgets"
      ],
      correct: 1,
      explain: "Nadella shifted Microsoft's purpose from protecting a legacy product to empowering people, growing valuation from $300B to $3+ trillion."
    },
    {
      note: "Case Study: Satya Nadella",
      type: "fill",
      q: "Under Satya Nadella's leadership mindset shift, Microsoft's market valuation grew from $300 billion to over $___ trillion.",
      accepted: ["3", "3+", "three", "Three"],
      display: "3",
      explain: "Slide 13 records: 'Result: $300 billion → $3+ trillion valuation.'"
    },
    {
      note: "John Kotter's Key Quote",
      type: "mcq",
      q: "How does Harvard Business School professor John Kotter concisely differentiate Management and Leadership (Slide 14)?",
      options: [
        "'Management is for small firms; Leadership is for governments.'",
        "'Management is about coping with complexity; Leadership is about coping with change.'",
        "'Management is emotional; Leadership is strictly mechanical.'",
        "'Management creates vision; Leadership files budgets.'"
      ],
      correct: 1,
      explain: "John Kotter: 'Management is about coping with complexity; Leadership is about coping with change.'"
    },
    {
      note: "Comparative Framework",
      type: "dnd",
      q: "Match each Management attribute with its contrasting Leadership attribute (Slide 16):",
      pairs: [
        { "left": "Systems & processes", "right": "People & relationships" },
        { "left": "Stability & Short-term", "right": "Change & Long-term" },
        { "left": "Position authority & 'How?'", "right": "Influence & trust & 'Why?'" },
        { "left": "Minimize risk", "right": "Embrace calculated risk" }
      ],
      explain: "Slide 16 contrasts Management (systems, stability, short-term, position, 'How?', minimize risk) with Leadership (people, change, long-term, influence/trust, 'Why?', calculated risk)."
    },
    {
      note: "Organizations Need BOTH",
      type: "dnd",
      q: "Complete the two failure modes shown on Slide 17 ('The Truth — Organizations need BOTH'):",
      pairs: [
        { "left": "Leadership without Management", "right": "Inspiring Vision, Chaotic execution" },
        { "left": "Management without Leadership", "right": "Efficient Today, Irrelevant Tomorrow" }
      ],
      explain: "Slide 17 warns that leadership without management yields chaos, while management without leadership yields irrelevance."
    },
    {
      note: "African Example: Paul Kagame",
      type: "mcq",
      q: "How did Paul Kagame's post-1994 Rwanda demonstrate the necessity of BOTH Leadership AND Management (Slide 18)?",
      options: [
        "By abandoning accountability systems in favor of speeches alone",
        "Combining Leadership (vision of 'One Rwanda' reconciliation) with Management (performance contracts, digitized services, accountability systems)",
        "By relying strictly on foreign management consultants without local vision",
        "By minimizing all technological modernization"
      ],
      correct: 1,
      explain: "Slide 18 shows Rwanda's recovery required inspiring reconciliation vision (Leadership) paired with performance contracts and digitized accountability (Management)."
    },
    {
      note: "Forces Reshaping Organizations",
      type: "dnd",
      q: "Match each of the 4 Global Forces reshaping organizations (Slide 21) with its description:",
      pairs: [
        { "left": "Globalization", "right": "Interconnected markets require vision beyond borders" },
        { "left": "Technological Change", "right": "Disruption demands adaptation" },
        { "left": "Diverse Workforce", "right": "People expect meaning, not just paychecks" },
        { "left": "Knowledge Economy", "right": "Ideas matter more than physical assets" }
      ],
      explain: "Slide 21 highlights Globalization, Technological Change, Diverse Workforce, and the Knowledge Economy."
    },
    {
      note: "Nigerian Examples of Change",
      type: "mcq",
      q: "Which Nigerian organizations are cited on Slide 22 to illustrate leadership responding to Globalization and Technology?",
      options: [
        "Railways and postal telegraphs",
        "Zenith, Access, and UBA (globalization across Africa/Europe) and Flutterwave, Paystack, Interswitch (fintech leadership)",
        "Traditional open-air markets only",
        "Foreign colonial trading companies"
      ],
      correct: 1,
      explain: "Slide 22 cites Zenith, Access, UBA for regional/global expansion and Flutterwave, Paystack, Interswitch for fintech innovation."
    },
    {
      note: "Consequences of Over-Managing",
      type: "fill",
      q: "According to Gallup research cited on Slide 23, ___% of employees globally are disengaged due to over-managing and under-leading.",
      accepted: ["77", "77%", "seventy-seven"],
      display: "77",
      explain: "Slide 23 notes: Low Engagement (77% globally disengaged), Resistance to Change, High Turnover, and Poor Innovation."
    },
    {
      note: "Consequences of Over-Managing",
      type: "mcq",
      q: "When an organization over-manages, what kind of culture replaces true commitment (Slide 23)?",
      options: [
        "An empowerment culture",
        "A compliance culture (causing resistance to change and killing bold ideas through fear of failure)",
        "A high-innovation startup culture",
        "An ownership culture"
      ],
      correct: 1,
      explain: "Slide 23 highlights 'Compliance culture, not commitment' and 'Fear of failure kills bold ideas'."
    },
    {
      note: "The Mindset Shift",
      type: "dnd",
      q: "Transform each 'Manager Mindset' statement into its corresponding 'Leader Mindset' (Slide 26):",
      pairs: [
        { "left": "'I need to control'", "right": "'I need to empower'" },
        { "left": "'I give instructions'", "right": "'I ask questions'" },
        { "left": "'I manage tasks'", "right": "'I develop people'" },
        { "left": "'I know the answers'", "right": "'I help find answers'" }
      ],
      explain: "Slide 26 contrasts control vs empower, instructions vs questions, tasks vs people, and knowing vs helping find answers."
    },
    {
      note: "Why the Shift Is Hard",
      type: "mcq",
      q: "Why do many managers struggle to transition into leaders according to Slide 27?",
      options: [
        "Because leadership pays less than management",
        "Management provides a sense of control and predictability, whereas leadership is messier (influence is less predictable)—yet control is an illusion in a changing world",
        "Because management requires emotional intelligence while leadership does not",
        "Because leadership forbids any planning"
      ],
      correct: 1,
      explain: "Slide 27 explains that control feels safer, even though it is an illusion in a dynamic world."
    },
    {
      note: "Essential Leadership Skills",
      type: "mcq",
      q: "Which five skills are listed under 'Essential Leadership Skills' on Slide 28?",
      options: [
        "Bookkeeping, Typing, Auditing, Filing, and Scheduling",
        "Emotional Intelligence, Communication & Active Listening, Ethical Decision-Making, Coaching & Mentoring, and Visioning & Strategic Thinking",
        "Micro-management, Strict Surveillance, Punitive Discipline, Legalism, and Control",
        "Coding, Graphic Design, Sales Calls, Logistics, and Tax Law"
      ],
      correct: 1,
      explain: "Slide 28 lists those five core leadership competencies."
    },
    {
      note: "Coaching & Mentoring",
      type: "mcq",
      q: "What three pillars make up Dr. David Oyedepo's Leadership Development System highlighted on Slide 29?",
      options: [
        "Annual bonuses, strict silence, and delayed responsibility",
        "Word of Faith Bible Institute (WOFBI), systematic mentorship pairing, and early responsibility for young leaders",
        "External corporate headhunting only",
        "Solo decision-making by senior pastors"
      ],
      correct: 1,
      explain: "Slide 29 states the principle: 'Leaders are multiplied, not just added.'"
    },
    {
      note: "Coaching & Mentoring",
      type: "fill",
      q: "Complete the multiplication principle on Slide 29: 'Leaders are ___, not just added.'",
      accepted: ["Multiplied", "multiplied"],
      display: "Multiplied",
      explain: "Through WOFBI, systematic mentorship, and early responsibility, leaders are multiplied."
    },
    {
      note: "When to Manage vs Lead",
      type: "dnd",
      q: "Assign each organizational situation to whether Management or Leadership is primarily needed (Slide 32):",
      pairs: [
        { "left": "Crisis requiring Immediate Action & Precision/Compliance", "right": "Management Needed" },
        { "left": "Training new employees & Consistency required", "right": "Management Needed (Operational)" },
        { "left": "Navigating Change & Building Culture", "right": "Leadership Needed" },
        { "left": "Motivating through Difficulty & Fostering Innovation", "right": "Leadership Needed (Inspirational)" }
      ],
      explain: "Slide 32 clarifies when management controls/consistency are needed versus when leadership vision/motivation are needed."
    },
    {
      note: "Leadership Without Authority",
      type: "mcq",
      q: "How did Dr. Ngozi Okonjo-Iweala exemplify 'Leadership Without Authority' on Slide 34?",
      options: [
        "She inherited her global leadership post through royal lineage",
        "She built influence through expertise and relationships over decades, becoming the first African and first woman to lead the WTO through credibility, not just credentials",
        "She relied purely on rigid bureaucratic enforcement",
        "She led without developing any domain expertise"
      ],
      correct: 1,
      explain: "Slide 34: 'Path came from leadership credibility, not just credentials. Key Insight: Leadership does not require formal authority.'"
    },
    {
      note: "Key Takeaways",
      type: "mcq",
      q: "According to Slide 35 ('Five Things to Remember'), what is the relationship between starting as a manager and evolving into a leader?",
      options: [
        "Effective leaders never learn management",
        "Effective leaders START as good managers — but must evolve",
        "Managers should never try to become leaders",
        "Leadership requires rejecting all operational skills"
      ],
      correct: 1,
      explain: "Slide 35: 'Effective Leaders START as good managers — but must evolve,' and 'Leadership can be practiced from ANY position.'"
    },
    {
      note: "Key Takeaway",
      type: "fill",
      q: "Complete Slide 36's defining takeaway: 'Leadership is a ___, not a position.'",
      accepted: ["Behaviour", "behaviour", "Behavior", "behavior"],
      display: "Behaviour",
      explain: "You can begin practicing leadership TODAY regardless of your title."
    },
    {
      note: "Final Action Step",
      type: "mcq",
      q: "What three-step execution plan closes Slide 37 ('Conclusion - Action Step')?",
      options: [
        "Think about it, forget it, wait for graduation",
        "Write it down, Share it with someone, Then DO IT — because leadership is learned through PRACTICE",
        "Keep it secret, avoid feedback, talk about it",
        "Wait for a formal promotion first"
      ],
      correct: 1,
      explain: "Slide 37: Write it down, Share it with someone, Then DO IT. 'Leadership is learned through PRACTICE.'"
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "Your team of 12 has missed deadlines for 3 months, quality has declined, two members resigned, and remaining staff are disengaged (Slide 33 scenario). Which balanced sequence best addresses this crisis?",
      options: [
        "Fire three more people immediately and shout about targets",
        "Give an inspiring speech without fixing broken schedules or deadlines",
        "Apply immediate Management actions (audit workflows, clarify standards/deadlines) while launching Leadership actions (listen 1-on-1, restore trust, reconnect to purpose, empower ownership)",
        "Ignore the missed deadlines for another quarter"
      ],
      correct: 2,
      explain: "Organizations need BOTH: management stabilizes quality and urgent compliance, while leadership heals disengagement and restores shared purpose."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "A hospital pharmacy faces an urgent contamination recall requiring exact adherence to safety protocols within 2 hours. Which mode is primarily needed right now?",
      options: [
        "Pure brainstorming about 10-year pharmacy vision",
        "Management — immediate action, precision, and strict compliance (Slide 32)",
        "Encouraging staff to invent new experimental recall rules on the fly",
        "Allowing everyone to ignore schedules"
      ],
      correct: 1,
      explain: "Slide 32 specifies Management is needed for crises requiring Immediate Action and tasks requiring Precision/Compliance."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "A software engineering team lead insists on writing every line of critical code herself and telling juniors every exact keystroke, saying 'I know the answers.' How should she shift toward a Leader Mindset (Slide 26)?",
      options: [
        "Lock juniors out of the code repository",
        "Shift from 'I know the answers / I give instructions' to 'I ask questions / I help find answers / I develop people'",
        "Stop reviewing code completely",
        "Demand more overtime without mentoring"
      ],
      correct: 1,
      explain: "Slide 26 maps the Leader Mindset: empower, ask questions, develop people, and help them find answers."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "A fast-growing fintech startup has a visionary CEO who gives thrilling speeches every week, yet misses tax filings, forgets employee payroll, and has zero budgeting systems. What does Slide 17 predict?",
      options: [
        "Efficient Today, Irrelevant Tomorrow",
        "Inspiring Vision, Chaotic execution (Leadership without Management)",
        "Guaranteed global monopoly",
        "Excessive stability"
      ],
      correct: 1,
      explain: "Slide 17 warns: 'Leadership without Management = Inspiring Vision, Chaotic execution.'"
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "A traditional publishing firm runs ultra-efficient printing presses and never misses a daily schedule, yet completely ignores digital e-books and online learning. What does Slide 17 predict?",
      options: [
        "Inspiring Vision, Chaotic execution",
        "Efficient Today, Irrelevant Tomorrow (Management without Leadership)",
        "Long-term market dominance",
        "High employee engagement"
      ],
      correct: 1,
      explain: "Slide 17 warns: 'Management without Leadership = Efficient Today, Irrelevant Tomorrow.'"
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "A talented young software developer refuses to speak up or solve a cross-team bottleneck because 'I'm just an intern, not a team lead.' Which insight from Lecture 5 corrects her?",
      options: [
        "Only formal directors can influence outcomes",
        "Like Ngozi Okonjo-Iweala, leadership does not require formal authority—credibility, competence, and initiative create influence from any position",
        "She must wait 10 years for an official title",
        "Interns should never show initiative"
      ],
      correct: 1,
      explain: "Slides 34–36 emphasize that leadership is a behavior practiced from any position, not a formal title."
    },
    {
      note: "Applied Scenarios",
      type: "mcq",
      q: "A university department head enforces strict dress codes and attendance logs, and every rule is obeyed—yet no student or lecturer feels motivated to publish research or propose new ideas. This illustrates the Slide 24 discussion question about:",
      options: [
        "What happens when rules are followed but people are disengaged (compliance without commitment, killing innovation)",
        "Leadership without management",
        "Excessive coaching and mentoring",
        "Globalization disruption"
      ],
      correct: 0,
      explain: "Slides 23–24 highlight that over-managing yields compliance without commitment and stifles innovation."
    },
    {
      note: "Comparative Framework",
      type: "dropdown",
      q: "While Management asks the question 'How?', Leadership primarily asks the question '___?'",
      options: ["Why", "When", "Who pays", "How fast"],
      correct: "Why",
      explain: "Slide 16: Management asks 'How?' (execution/process); Leadership asks 'Why?' (purpose/direction)."
    },
    {
      note: "Self-Reflection",
      type: "mcq",
      q: "On Slide 30 ('Self-Reflection'), which five competencies are students asked to rate themselves (1–5) on?",
      options: [
        "Speed, Strength, Wealth, Popularity, Luck",
        "Communication, Empathy, Initiative, Influence, and Strategic Thinking",
        "Accounting, Compliance, Auditing, Typing, Filing",
        "Authority, Rank, Control, Obedience, Silence"
      ],
      correct: 1,
      explain: "Slide 30 asks students to rate themselves 1–5 on Communication, Empathy, Initiative, Influence, and Strategic Thinking."
    },
    {
      note: "Changing Context",
      type: "mcq",
      q: "Why does the 'Diverse Workforce' force on Slide 21 push organizations away from pure management toward leadership?",
      options: [
        "Because modern employees work for free",
        "Because people today expect purpose and meaning, not just paychecks",
        "Because modern workers refuse to use technology",
        "Because paychecks are obsolete"
      ],
      correct: 1,
      explain: "Slide 21: 'Diverse Workforce — People expect meaning, not just paychecks,' and Knowledge Economy values ideas over physical assets."
    },
    {
      note: "Opening Reflection",
      type: "mcq",
      q: "What contrast is set up by the two 'Opening Questions' on Slide 3?",
      options: [
        "Technical competence that fails to inspire vs. influence that extends far beyond formal authority",
        "Wealthy entrepreneurs vs. impoverished academics",
        "Old managers vs. young managers",
        "Engineering vs. humanities"
      ],
      correct: 0,
      explain: "Slide 3 distinguishes mere technical competence from genuine inspiring influence beyond formal authority."
    },
    {
      note: "Key Takeaways",
      type: "fill",
      q: "According to Slide 35, 'Management and Leadership are ___ but different.'",
      accepted: ["Complementary", "complementary"],
      display: "Complementary",
      explain: "Organizations need both effective management systems and inspiring leadership vision."
    },
    {
      note: "Typical Managerial Functions",
      type: "mcq",
      q: "Which set of daily activities corresponds specifically to 'Typical Managerial Functions' on Slide 7?",
      options: [
        "Casting a 20-year cultural vision and empowering mentors",
        "Setting schedules & budgets, monitoring performance metrics, enforcing policies/procedures, solving operational problems, and ensuring compliance",
        "Inspiring radical innovation through storytelling",
        "Challenging industry paradigms"
      ],
      correct: 1,
      explain: "Slide 7 lists schedules/budgets, metrics, policies, operational problem-solving, and compliance."
    }
  ]
};

fs.writeFileSync('data/courses/DLD111/quiz5.json', JSON.stringify(quiz5, null, 2), 'utf8');
console.log('DLD111 quiz5.json generated with ' + quiz5.questions.length + ' questions.');
