// ─── LANGUAGE TEMPLATES ───────────────────────────────────────────────────
export const LANG_TEMPLATES = {
  Python: {
    twoSum: `def twoSum(nums: list[int], target: int) -> list[int]:
    # Write your solution here
    pass`,
    reverseString: `def reverseString(s: list[str]) -> None:
    # Modify s in-place
    pass`,
    validParentheses: `def isValid(s: str) -> bool:
    # Write your solution here
    pass`,
    linkedListCycle: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def hasCycle(head: ListNode) -> bool:
    # Write your solution here
    pass`,
    default: `def solution():
    # Write your solution here
    pass`
  },
  JavaScript: {
    twoSum: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    // Write your solution here
};`,
    reverseString: `/**
 * @param {character[]} s
 * @return {void}
 */
var reverseString = function(s) {
    // Modify s in-place
};`,
    validParentheses: `/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function(s) {
    // Write your solution here
};`,
    default: `/**
 * @param {*} input
 * @return {*}
 */
var solution = function(input) {
    // Write your solution here
};`
  },
  Java: {
    twoSum: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Write your solution here
        return new int[]{};
    }
}`,
    default: `class Solution {
    public void solution() {
        // Write your solution here
    }
}`
  },
  'C++': {
    twoSum: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        // Write your solution here
        return {};
    }
};`,
    default: `class Solution {
public:
    void solution() {
        // Write your solution here
    }
};`
  },
  Go: {
    twoSum: `func twoSum(nums []int, target int) []int {
    // Write your solution here
    return nil
}`,
    default: `func solution() {
    // Write your solution here
}`
  },
  Rust: {
    twoSum: `impl Solution {
    pub fn two_sum(nums: Vec<i32>, target: i32) -> Vec<i32> {
        // Write your solution here
        vec![]
    }
}`,
    default: `fn solution() {
    // Write your solution here
}`
  }
}

export const LANGUAGES = Object.keys(LANG_TEMPLATES)

export function getLangTemplate(lang, question) {
  const t = LANG_TEMPLATES[lang]
  if (!t) return '// Write your solution here'
  const q = question.toLowerCase()
  if (q.includes('two sum')) return t.twoSum || t.default
  if (q.includes('reverse') && q.includes('string')) return t.reverseString || t.default
  if (q.includes('valid parentheses') || q.includes('brackets')) return t.validParentheses || t.default
  if (q.includes('cycle') && q.includes('linked')) return t.linkedListCycle || t.default
  return t.default
}

// ─── QUESTIONS DATABASE ───────────────────────────────────────────────────
export const QUESTIONS_DB = {
  'Software Engineer': {
    Entry: [
      'What is the difference between an array and a linked list? When would you use each?',
      'Explain what Big O notation means and give an example of O(n log n) complexity.',
      'What is a RESTful API? Describe the difference between GET, POST, PUT, and DELETE.',
      'How does Git version control work? Explain what a merge conflict is and how you resolve it.',
      'Describe the difference between synchronous and asynchronous code. Give a real-world analogy.',
    ],
    Mid: [
      'Design a rate limiter for a REST API. What data structures and algorithms would you use?',
      'Explain the SOLID principles with a concrete example from your experience.',
      'How would you debug a memory leak in a Node.js application? Walk through your process.',
      'Describe your approach to code review. What are the top 3 things you look for?',
      'What trade-offs do you consider when choosing between SQL and NoSQL databases?',
    ],
    Senior: [
      'Design a system that handles 1 million concurrent WebSocket connections.',
      'How would you architect a microservices migration from a monolith? What sequence would you follow?',
      'Describe a critical architectural decision you made. What were the trade-offs and the outcome?',
      'How do you ensure reliability in distributed systems? Discuss CAP theorem with examples.',
      'What strategies do you use to lead a team through a complex, ambiguous technical project?',
    ],
  },
  'LeetCode Coding Challenge': {
    Easy: [
      { title: 'Two Sum', prompt: 'Given an array of integers nums and a target, return indices of the two numbers that add up to target. Example: nums=[2,7,11,15], target=9 → [0,1].', constraints: 'Time: O(n) | Space: O(n)', templateKey: 'twoSum' },
      { title: 'Reverse String', prompt: 'Write a function that reverses a string in-place. Do not allocate extra space for another array. Input: ["h","e","l","l","o"] → ["o","l","l","e","h"].', constraints: 'Time: O(n) | Space: O(1)', templateKey: 'reverseString' },
      { title: 'Valid Parentheses', prompt: 'Given a string s containing only "()[]{}", determine if the input string is valid. Opening brackets must be closed in the correct order.', constraints: 'Time: O(n) | Space: O(n)', templateKey: 'validParentheses' },
      { title: 'Linked List Cycle', prompt: 'Given the head of a linked list, determine if the linked list has a cycle in it. Return true if there is a cycle.', constraints: 'Time: O(n) | Space: O(1)', templateKey: 'linkedListCycle' },
      { title: 'Maximum Subarray', prompt: 'Given an integer array nums, find the subarray with the largest sum, and return its sum. Example: [-2,1,-3,4,-1,2,1,-5,4] → 6.', constraints: 'Time: O(n) | Space: O(1)', templateKey: 'default' },
    ],
    Medium: [
      { title: 'Longest Substring Without Repeating Characters', prompt: 'Given a string s, find the length of the longest substring without repeating characters. Example: "abcabcbb" → 3.', constraints: 'Time: O(n) | Space: O(min(m,n))', templateKey: 'default' },
      { title: 'Merge Intervals', prompt: 'Given an array of intervals [[1,3],[2,6],[8,10],[15,18]], merge all overlapping intervals. Return [[1,6],[8,10],[15,18]].', constraints: 'Time: O(n log n) | Space: O(n)', templateKey: 'default' },
      { title: 'LRU Cache', prompt: 'Design a data structure that follows the Least Recently Used (LRU) cache constraint. Implement get and put with O(1) time complexity.', constraints: 'Time: O(1) each | Space: O(capacity)', templateKey: 'default' },
      { title: 'Binary Tree Level Order Traversal', prompt: 'Given the root of a binary tree, return the level order traversal of its nodes values (i.e., from left to right, level by level).', constraints: 'Time: O(n) | Space: O(n)', templateKey: 'default' },
      { title: 'Number of Islands', prompt: 'Given an m x n 2D binary grid of "1"s (land) and "0"s (water), return the number of islands.', constraints: 'Time: O(m*n) | Space: O(m*n)', templateKey: 'default' },
    ],
    Hard: [
      { title: 'Trapping Rain Water', prompt: 'Given n non-negative integers representing an elevation map with width 1, compute how much water it can trap after raining. height=[0,1,0,2,1,0,1,3,2,1,2,1] → 6.', constraints: 'Time: O(n) | Space: O(1)', templateKey: 'default' },
      { title: 'Median of Two Sorted Arrays', prompt: 'Given two sorted arrays nums1 and nums2 of size m and n, return the median of the two sorted arrays. Runtime complexity must be O(log(m+n)).', constraints: 'Time: O(log(m+n)) | Space: O(1)', templateKey: 'default' },
      { title: 'Serialize and Deserialize Binary Tree', prompt: 'Design an algorithm to serialize and deserialize a binary tree. There is no restriction on how your serialization/deserialization algorithm should work.', constraints: 'Time: O(n) | Space: O(n)', templateKey: 'default' },
      { title: 'Word Ladder', prompt: 'Given beginWord, endWord and wordList, return the shortest transformation sequence length from beginWord to endWord. Each step, one letter must be changed and must be in wordList.', constraints: 'Time: O(M²×N) | Space: O(M²×N)', templateKey: 'default' },
    ],
  },
  'Aptitude & Reasoning': {
    Quantitative: [
      'Train A leaves City X at 60 km/h. Train B leaves City Y (300 km away) at 90 km/h toward X at the same time. When and where do they meet? Set up the equation and solve.',
      'A merchant buys goods for ₹1,200 and marks them up 25%. He then gives a 10% discount. What is his profit or loss percentage? At what discount would he break even?',
      'In a class of 80 students, 60% passed Maths and 70% passed Science. 10 students failed both. How many students passed both subjects? Draw the Venn diagram logic.',
      'A completes a task in 12 days, B in 18 days. How long working together? Now add C who works twice as fast as A — what is the new combined completion time?',
      '₹10,000 is invested at 8% p.a. Compare total interest after 3 years under simple vs compound interest (annually compounded). What is the difference?',
    ],
    LogicalReasoning: [
      'Five friends A, B, C, D, E sit in a row. B is not adjacent to D. A sits at one end. C sits in the middle. E is to the right of C. List all valid seating arrangements.',
      'All cats are animals. Some animals are dogs. Some dogs are black. Evaluate: (1) Some cats are black. (2) Some animals are black. Which conclusions follow logically?',
      "A man says \"Her mother's husband's sister is my aunt\" while pointing to a woman. What is the relationship between the man and the woman? Trace the family tree.",
      'If FRIEND is coded as HUMJTK, how is CANDLE coded? Identify the pattern — is each letter shifted by position or by a fixed offset? Show your working.',
      'Complete the series: 2, 6, 12, 20, 30, __ and then: 3, 8, 15, 24, 35, __. Identify the underlying pattern formula and verify it for all terms.',
    ],
    VerbalReasoning: [
      '"All students who studied daily passed the exam. Raj passed the exam." Does it follow that Raj studied daily? Name the logical fallacy.',
      "Choose the best word: \"The scientist's theory was so _____ that even her critics admitted its elegance.\" Options: flawed / convoluted / profound / trivial. Justify.",
      'If a passage states "economic growth always correlates with increased CO₂ emissions" — is this an absolute, qualified, or conditional claim? What evidence would weaken it?',
      'MICROSCOPE : MAGNIFY :: FILTER : _____. Options: (a) Purify (b) Amplify (c) Distort (d) Measure. Explain the functional relationship.',
    ],
  },
  'Data Scientist': {
    Entry: [
      'What is the difference between supervised and unsupervised learning? Give a concrete example of each.',
      'Explain overfitting and how to prevent it using regularization, dropout, or early stopping.',
      'What is the purpose of train/validation/test splits? Why is using just train/test insufficient?',
      'Describe how a decision tree works. What are the splitting criteria — Gini impurity vs entropy?',
      'What is the difference between precision and recall? When would you optimize each over the other?',
    ],
    Mid: [
      'How would you handle a highly imbalanced dataset (e.g., 99% class 0, 1% class 1)?',
      'Explain gradient boosting. How does XGBoost differ from a standard decision tree ensemble?',
      'Describe a feature engineering technique you applied. What was the measured impact on model performance?',
      'How do you select hyperparameters? Compare grid search, random search, and Bayesian optimization.',
      'A model performs well in training but fails in production. What systematic investigation do you perform?',
    ],
    Senior: [
      'Design an ML system for real-time fraud detection at scale. Cover feature engineering, model choice, and serving.',
      'How do you ensure fairness and prevent bias in your models? What fairness metrics do you track?',
      'Describe your MLOps experience — CI/CD for models, feature stores, and monitoring distribution drift.',
      'How would you build a recommendation system for an e-commerce platform from scratch?',
      'How do you communicate complex model results and their uncertainty to non-technical stakeholders?',
    ],
  },
  'Product Manager': {
    Entry: [
      'How would you prioritize feature requests from stakeholders with conflicting needs?',
      'What metrics would you track for a new mobile app launch? Distinguish vanity from actionable metrics.',
      'Describe the product lifecycle from ideation to launch. Where do most products fail?',
      'How do you gather and validate user requirements? What discovery methods do you prefer?',
      'Walk me through how you would write a Product Requirements Document (PRD).',
    ],
    Mid: [
      'A key feature has 30% adoption after 3 months. Walk through your diagnosis and response.',
      'How do you balance short-term user needs with long-term product strategy?',
      'Describe a time you killed a feature or product. How did you make and communicate that decision?',
      'How do you collaborate with engineering when timelines are tight and scope must be cut?',
      'Walk me through how you would design and analyze an A/B test for a checkout flow.',
    ],
    Senior: [
      'How do you build and communicate a 3-year product vision to the board and to engineers simultaneously?',
      'Describe how you have navigated competing priorities across multiple product lines.',
      'How do you build a product culture within an engineering-heavy company?',
      'Tell me about a product bet you made that failed. What did you learn and what would you change?',
      'How do you assess market timing for entering a new product category?',
    ],
  },
  Marketing: {
    Entry: [
      'What is the difference between inbound and outbound marketing? Give examples of each.',
      'How do you measure the success of a social media campaign beyond likes and followers?',
      'Explain what a buyer persona is and describe the process you use to create one.',
      'What is SEO and why does it matter for content strategy? Explain on-page vs off-page SEO.',
      'Describe a marketing campaign that inspired you. What made it effective?',
    ],
    Mid: [
      'How would you build a go-to-market strategy for a B2B SaaS product?',
      'Walk me through how you attribute revenue across multiple marketing channels.',
      'How do you approach email marketing segmentation? What segments have driven the most impact?',
      'Describe a campaign that underperformed. What did you diagnose and what did you change?',
      'How do you balance brand building with performance marketing when budgets are constrained?',
    ],
    Senior: [
      'How do you align marketing OKRs with company revenue goals at the executive level?',
      'Describe how you built and scaled a demand generation engine from zero.',
      'How do you manage a marketing team through a brand repositioning?',
      'What frameworks do you use for competitive positioning and messaging hierarchy?',
      'How do you measure long-term brand equity when the signals are lagging indicators?',
    ],
  },
  Finance: {
    Entry: [
      'What is the difference between cash flow and profit? Why can a profitable company go bankrupt?',
      'Explain the three main financial statements and how they are interconnected.',
      'What is NPV and how is it calculated? When would a project with positive NPV be rejected?',
      'Describe the difference between fixed and variable costs and how this affects break-even analysis.',
      'What does a balance sheet tell you that an income statement does not?',
    ],
    Mid: [
      'Walk me through a DCF valuation step by step. What is the most sensitive input and why?',
      'How would you build a 3-statement financial model from scratch? What is the logic sequence?',
      'Explain working capital management and why it matters for a high-growth business.',
      'What are the key risks in an LBO transaction? How does leverage affect returns?',
      'How do you assess credit quality for a potential borrower? What ratios matter most?',
    ],
    Senior: [
      'How do you evaluate a cross-border M&A opportunity? What unique risks do you consider?',
      'Describe your experience managing FX risk in a global portfolio.',
      'How do you communicate capital allocation decisions to the board?',
      'Walk me through a complex deal or transaction you led. What was the hardest part?',
      'How do you build a finance team that supports rapid company growth without excessive overhead?',
    ],
  },
  'HR Manager': {
    Entry: [
      'What is the purpose of an onboarding program? What separates good from great onboarding?',
      'How do you handle a conflict between two employees? Describe your step-by-step approach.',
      'What does an effective performance review process look like? What does a bad one look like?',
      'Explain the difference between exempt and non-exempt employees under labor law.',
      'How do you source candidates for a hard-to-fill role when the pipeline is dry?',
    ],
    Mid: [
      'How would you design a compensation benchmarking process? What data sources do you use?',
      'Describe how you improved employee retention. What metrics did you use to diagnose the problem?',
      'How do you handle a sensitive HR investigation while maintaining confidentiality and fairness?',
      'What metrics do you use to measure HR effectiveness? Which is most important and why?',
      'How do you build a DEI strategy that has genuine impact rather than just optics?',
    ],
    Senior: [
      'How do you align people strategy with business strategy at the executive level?',
      'Describe how you led an organizational redesign and managed the human side of the change.',
      'How do you build a leadership development pipeline that actually produces measurable results?',
      'Walk me through a difficult workforce planning decision. What were the trade-offs?',
      'How do you maintain culture during rapid scaling or post-M&A integration?',
    ],
  },
  'DevOps Engineer': {
    Entry: [
      'What is the difference between continuous integration and continuous delivery/deployment?',
      'Explain what Docker is and why containerization matters. How does it differ from a VM?',
      'What is Infrastructure as Code? Compare Terraform vs Ansible for a simple use case.',
      'Describe how DNS resolution works end-to-end from browser request to IP address.',
      'What is the purpose of a load balancer? Compare L4 vs L7 load balancing.',
    ],
    Mid: [
      'Design a CI/CD pipeline for a microservices application on Kubernetes. What stages do you include?',
      'How would you implement blue-green deployments? How do you handle database schema changes?',
      'Describe how you monitor and alert on production systems. What is your on-call philosophy?',
      'What is the difference between Kubernetes Deployments, StatefulSets, and DaemonSets?',
      'How do you manage secrets in a cloud-native environment? Compare Vault, AWS Secrets Manager, and K8s secrets.',
    ],
    Senior: [
      'How do you architect a multi-region, highly available infrastructure with low RTO and RPO?',
      'Describe your experience leading a cloud migration. What was the hardest technical challenge?',
      'How do you implement SRE practices — SLOs, SLIs, error budgets, and toil reduction?',
      'How do you manage platform engineering for 50+ development teams with diverse tooling needs?',
      'Describe a major incident you led. Walk through the timeline, decisions, and blameless postmortem.',
    ],
  },
  'UI/UX Designer': {
    Entry: [
      'What is the difference between UX and UI design? Can you be great at one without the other?',
      'Describe your design process from brief to final deliverable. Where do most designers skip steps?',
      'What is a user persona and how do you create one? How do you avoid making it purely fictional?',
      'Explain what accessibility means in design. Give two concrete examples of WCAG compliance.',
      'What design tools do you use and why did you choose them over alternatives?',
    ],
    Mid: [
      'How do you incorporate user research into an iterative design process under tight deadlines?',
      'Walk me through a time your design was challenged by engineering constraints. How did you resolve it?',
      'How do you design a consistent experience across desktop and mobile from a single design system?',
      'Describe a usability test you ran. What did you find and how did it change your design?',
      'How do you measure whether a design has been successful after it launches?',
    ],
    Senior: [
      'How do you build and scale a design system across multiple product teams with different velocities?',
      'Describe how you establish a UX vision and roadmap for a product. How do you get buy-in?',
      'How do you lead design critique and build a psychologically safe design culture?',
      'Tell me about a time you influenced product strategy through design research.',
      'How do you manage stakeholder relationships when design feedback conflicts across teams?',
    ],
  },
}

export const ROLES = [
  { key: 'Software Engineer',        icon: '💻', short: 'SWE',       tag: 'Technical Interview',   color: '#2563eb', type: 'interview' },
  { key: 'LeetCode Coding Challenge', icon: '🧩', short: 'LeetCode',  tag: 'Coding Platform',       color: '#ea580c', type: 'coding'    },
  { key: 'Aptitude & Reasoning',      icon: '🧮', short: 'Aptitude',  tag: 'Psychometric Test',     color: '#059669', type: 'aptitude'  },
  { key: 'Data Scientist',            icon: '📊', short: 'Data Sci',  tag: 'Technical Interview',   color: '#7c3aed', type: 'interview' },
  { key: 'Product Manager',           icon: '🎯', short: 'PM',        tag: 'Strategic Interview',   color: '#c2410c', type: 'interview' },
  { key: 'Marketing',                 icon: '📈', short: 'Marketing', tag: 'Behavioral Interview',  color: '#16a34a', type: 'interview' },
  { key: 'Finance',                   icon: '💰', short: 'Finance',   tag: 'Technical Interview',   color: '#ca8a04', type: 'interview' },
  { key: 'HR Manager',                icon: '👥', short: 'HR',        tag: 'People Interview',      color: '#db2777', type: 'interview' },
  { key: 'DevOps Engineer',           icon: '⚙️', short: 'DevOps',    tag: 'Infrastructure',        color: '#0d9488', type: 'interview' },
  { key: 'UI/UX Designer',            icon: '🎨', short: 'UI/UX',     tag: 'Portfolio Interview',   color: '#6d28d9', type: 'interview' },
]

export const DIFFICULTY_MAP = {
  'LeetCode Coding Challenge': ['Easy', 'Medium', 'Hard'],
  'Aptitude & Reasoning': ['Quantitative', 'LogicalReasoning', 'VerbalReasoning'],
  default: ['Entry', 'Mid', 'Senior'],
}

export const DIFF_LABELS = {
  Quantitative: 'Quantitative Math',
  LogicalReasoning: 'Logical Reasoning',
  VerbalReasoning: 'Verbal Reasoning',
  Easy: 'Easy', Medium: 'Medium', Hard: 'Hard',
  Entry: 'Entry Level', Mid: 'Mid Level', Senior: 'Senior Level',
}
