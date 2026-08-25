export const taxonomyData = {
  Center: {
    title: "Bloom's Taxonomy",
    subtitle: "A framework for classifying educational learning objectives into levels of complexity and specificity.",
    color: "#2563eb",
    verbs: ["Remember", "Understand", "Apply", "Analyze", "Evaluate", "Create"],
    sample: "Select an outer level node orbit to analyze system capability alignments and actions dynamically.",
  },
  Remember: {
    title: "Remember",
    subtitle: "Retrieve relevant knowledge from long-term memory",
    color: "#2563eb",
    verbs: ["Define", "List", "State", "Recall"],
    sample: '"Define the basic principles of object-oriented programming."',
  },
  Understand: {
    title: "Understand",
    subtitle: "Construct meaning from instructional messages and materials",
    color: "#3b82f6",
    verbs: ["Explain", "Classify", "Summarize", "Compare"],
    sample: '"Explain how encapsulation improves code maintainability."',
  },
  Apply: {
    title: "Apply",
    subtitle: "Use information in new situations",
    color: "#2563eb",
    verbs: ["Implement", "Execute", "Use", "Demonstrate"],
    sample: '"Apply the key principles of machine learning and provide real-world applications."',
  },
  Analyze: {
    title: "Analyze",
    subtitle: "Break material into constituent parts and determine relationships",
    color: "#3b82f6",
    verbs: ["Compare", "Contrast", "Deconstruct", "Outline"],
    sample: '"Compare and contrast composition versus inheritance in a given codebase."',
  },
  Evaluate: {
    title: "Evaluate",
    subtitle: "Make judgments based on criteria and standards",
    color: "#2563eb",
    verbs: ["Critique", "Judge", "Verify", "Defend"],
    sample: '"Critique the design of a class hierarchy and justify architectural improvements."',
  },
  Create: {
    title: "Create",
    subtitle: "Put elements together to form a coherent or functional whole",
    color: "#3b82f6",
    verbs: ["Design", "Construct", "Plan", "Produce"],
    sample: '"Design an OOP-based system architecture for a high-availability management application."',
  },
};

export const bloomLevels = ["Center", "Remember", "Understand", "Apply", "Analyze", "Evaluate", "Create"];

// Question bank for the AI Generator demo. `answer` is either a placeholder
// string or an array of MCQ option strings.
export const questionBank = [
  {
    type: "Short Question",
    bloom: "Understand",
    clo: "CLO-2",
    cloFull: "CLO-2: Apply OOP concepts",
    diff: "Medium",
    marks: 5,
    qNum: 2,
    text: "Explain the difference between abstract class and interface in Java.",
    answer: "[Answer in 3-5 lines]",
  },
  {
    type: "Long Question",
    bloom: "Create",
    clo: "CLO-3",
    cloFull: "CLO-3: Apply OOP concepts",
    diff: "Hard",
    marks: 10,
    qNum: 3,
    text: "Design and implement a library management system using object-oriented principles. Include class diagrams and code fragments.",
    answer: "[Answer with detailed explanation and diagrams]",
  },
  {
    type: "MCQ Question",
    bloom: "Remember",
    clo: "CLO-1",
    cloFull: "CLO-1: Apply OOP concepts",
    diff: "Easy",
    marks: 2,
    qNum: 1,
    text: "Which of the following is NOT a principle of Object-Oriented Programming?",
    answer: ["A. Encapsulation", "B. Inheritance", "C. Compilation", "D. Polymorphism"],
  },
];

export const heroQuestions = [
  "Explain the concept of object-oriented programming...",
  "Compare and contrast composition versus inheritance...",
  "Design a class hierarchy for a library management system...",
];