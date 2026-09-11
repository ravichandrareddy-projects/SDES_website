export interface Possibility {
  id: string;
  title: string;
  category: string;
  parentId?: string;
  summary: string;
  problem: string;
  whySdes: string;
  solution: string;
  howItWorks: string;
  connection: string;
  architecture: string;
  components: string[];
  advantages: string[];
  limitations: string[];
  realWorldExample: string;
  security: string;
  consent: string;
  maturity: 'LIVE' | 'PROTOTYPE' | 'NEAR_TERM' | 'FUTURE' | 'RESEARCH';
  platformRequirements: string[];
  relatedNodes: string[];
  references: { label: string; url: string }[];
}

export const possibilitiesData: Possibility[] = [
  // CORE
  {
    id: 'sdes-core',
    title: 'SDES Core Engine',
    category: 'Core',
    summary: 'The central orchestration layer for structured daily execution.',
    problem: 'People rely on motivation to execute tasks, but motivation is unreliable. Generic blockers lack structured session boundaries.',
    whySdes: 'SDES focuses on what environment is required to execute a plan, enforcing the conditions needed for success.',
    solution: 'A unified engine that binds identity, schedule, policy, and device enforcement into a single unyielding session.',
    howItWorks: 'INTENTION → PLAN → SCHEDULE → POLICY → EXECUTION ENVIRONMENT → EXECUTION → REVIEW',
    connection: 'Client → SDES server → Authorized Endpoints',
    architecture: 'Cloud Policy Engine + Cross-Platform Device Agents',
    components: ['Session Orchestrator', 'Policy Engine', 'Audit Log', 'Device Registry'],
    advantages: ['Removes reliance on motivation', 'Enforces strict environments', 'Cross-platform synchronization'],
    limitations: ['Requires aggressive device permissions', 'Cannot physically force user to work', 'Relies on supported OS APIs'],
    realWorldExample: 'A developer scheduling a 2-hour coding block; SDES automatically locks the OS to IDE and docs.',
    security: 'All sessions are cryptographically signed and auditable. Device agents enforce strict least-privilege.',
    consent: 'User explicitly opts-in to the enforcement policy. Once started, EGO mode prevents mid-session revocation.',
    maturity: 'LIVE',
    platformRequirements: ['Windows', 'Linux', 'macOS (Soon)', 'Browser Extension'],
    relatedNodes: ['personal-execution', 'enterprise', 'education', 'ai-orchestration'],
    references: [{ label: 'SDES Architecture', url: '/setup' }]
  },

  // DOMAIN: PERSONAL
  {
    id: 'personal-execution',
    title: 'Personal Execution',
    category: 'Domain',
    parentId: 'sdes-core',
    summary: 'Structured modes for individual deep work, study, and creative sessions.',
    problem: 'Self-directed work is the most vulnerable to distraction and procrastination.',
    whySdes: 'SDES replaces willpower with system-level enforcement for personal goals.',
    solution: 'Scheduled focus blocks with aggressive environment lockdowns.',
    howItWorks: 'User schedules block → SDES locks device to allowed apps/sites → Session ends → Environment restores.',
    connection: 'Local SDES Agent + Browser Extension',
    architecture: 'Local Policy Enforcement → OS API (Windows AppLocker / Linux cgroups)',
    components: ['Local Scheduler', 'App Blocker', 'Web Filter'],
    advantages: ['Zero-friction start', 'Guaranteed distraction-free time'],
    limitations: ['User must still do the work', 'Bypassable if user has second unenforced device'],
    realWorldExample: 'A writer locks their laptop to just Scrivener and a dictionary site for 90 minutes.',
    security: 'Local enforcement only. Policies remain on the user device.',
    consent: 'Self-authorized.',
    maturity: 'LIVE',
    platformRequirements: ['Desktop App'],
    relatedNodes: ['sdes-core', 'coding-mode'],
    references: []
  },
  {
    id: 'coding-mode',
    title: 'Coding & Development Mode',
    category: 'Personal Execution',
    parentId: 'personal-execution',
    summary: 'An environment locked to IDEs, documentation, and specific terminals.',
    problem: 'Developers often get distracted by social media, YouTube, or unrelated projects while coding.',
    whySdes: 'Provides a session where only the required toolchain and doc sites are accessible.',
    solution: 'Whitelist-based OS lockdown specific to programming workflows.',
    howItWorks: 'Session activates → Web filtered to github.com, stackoverflow.com, etc. → Apps filtered to VSCode, Terminal.',
    connection: 'Local SDES Agent + Browser Extension',
    architecture: 'OS App Control + Web Request Interception',
    components: ['Process Monitor', 'URL Filter'],
    advantages: ['Deep focus state', 'Eliminates context switching'],
    limitations: ['Can block necessary research if whitelist is too strict'],
    realWorldExample: 'Building a new feature without being derailed by Hacker News.',
    security: 'Standard local app security.',
    consent: 'Self-authorized via SDES UI.',
    maturity: 'LIVE',
    platformRequirements: ['Windows', 'Linux', 'macOS'],
    relatedNodes: ['personal-execution'],
    references: []
  },

  // DOMAIN: EDUCATION
  {
    id: 'education',
    title: 'Education & Assessment',
    category: 'Domain',
    parentId: 'sdes-core',
    summary: 'Controlled environments for learning, labs, and examinations.',
    problem: 'Digital learning environments are full of distractions and opportunities for academic dishonesty.',
    whySdes: 'SDES can orchestrate temporary, locked-down device states for specific class periods or exams.',
    solution: 'Instructor-defined policies applied to student devices for a scheduled duration.',
    howItWorks: 'Instructor schedules session → Student joins → Device enters locked state → Session ends → Normal state resumes.',
    connection: 'Instructor Console → SDES Cloud → Student Device Agent',
    architecture: 'Cloud Policy Engine → Device Enrollment → Browser/OS Policy → Audit',
    components: ['Session Orchestrator', 'Managed Browser Config'],
    advantages: ['Ensures focus during class', 'Provides secure exam environments'],
    limitations: ['Requires managed device or deep user consent', 'Network dependency for start/stop signals'],
    realWorldExample: 'A university math exam where laptops are locked to the testing portal and a calculator app.',
    security: 'Strict verification of policy origin. Audit logs of all blocked attempts.',
    consent: 'Student must explicitly opt-in to the university management profile or session.',
    maturity: 'RESEARCH',
    platformRequirements: ['Managed Browser', 'MDM Enrolled Device'],
    relatedNodes: ['sdes-core'],
    references: [{ label: 'Chrome Enterprise Managed Policies', url: 'https://support.google.com/chrome/a/answer/7532419' }]
  },

  // DOMAIN: ENTERPRISE
  {
    id: 'enterprise',
    title: 'Enterprise Workflow',
    category: 'Domain',
    parentId: 'sdes-core',
    summary: 'Secure, policy-driven workspaces for corporate environments.',
    problem: 'Data leakage and workflow disruption in remote or highly sensitive corporate roles.',
    whySdes: 'SDES provides temporary, context-aware least-privilege environments tied to specific tasks.',
    solution: 'Task-based sessions that grant access to specific internal tools and block external exfiltration vectors.',
    howItWorks: 'Employee starts task → SDES applies enterprise policy (VPN on, external drives blocked) → Task ends → Policy lifts.',
    connection: 'Corporate Identity Provider (IdP) → SDES Server → Enterprise Endpoints',
    architecture: 'Zero Trust Architecture (ZTA) integration',
    components: ['Identity Gateway', 'Endpoint Security Agent'],
    advantages: ['Limits blast radius of compromised sessions', 'Ensures compliance during sensitive operations'],
    limitations: ['Complex integration with existing IT infrastructure', 'Requires full organizational buy-in'],
    realWorldExample: 'An analyst processing sensitive financial data in a session where internet access (except the internal portal) is disabled.',
    security: 'Relies on robust IdP and enterprise endpoint management (e.g., Microsoft AppLocker).',
    consent: 'Governed by employment contract and corporate IT policy.',
    maturity: 'FUTURE',
    platformRequirements: ['Windows App Control for Business', 'macOS Endpoint Security'],
    relatedNodes: ['sdes-core'],
    references: [{ label: 'NIST Zero Trust Architecture', url: 'https://www.nist.gov/publications/zero-trust-architecture' }]
  },

  // DOMAIN: AI
  {
    id: 'ai-orchestration',
    title: 'AI Analysis & Recommendations',
    category: 'Domain',
    parentId: 'sdes-core',
    summary: 'Intelligent analysis of execution patterns to propose better schedules and policies.',
    problem: 'Users struggle to optimize their own schedules and often create unrealistic enforcement policies.',
    whySdes: 'SDES holds the complete execution audit log and can leverage AI to suggest structural improvements.',
    solution: 'AI Gateway analyzes session data and recommends policy adjustments or schedule shifts.',
    howItWorks: 'EVENTS → AI GATEWAY → ANALYSIS → RECOMMENDATION → HUMAN REVIEW → AUTHORIZED POLICY',
    connection: 'SDES Server → AI Gateway → Model Provider (OpenAI/Anthropic)',
    architecture: 'Provider-agnostic API layer with strict PII scrubbing.',
    components: ['Audit Log Analyzer', 'Recommendation Engine'],
    advantages: ['Data-driven schedule optimization', 'Detects burnout patterns early'],
    limitations: ['AI never becomes unrestricted authority', 'Output requires human validation', 'Privacy concerns around behavioral data'],
    realWorldExample: 'The system notices you consistently abort your 3PM deep work session and suggests shifting it to 10AM.',
    security: 'All data sent to AI is anonymized. AI cannot directly alter enforcement policies without human confirmation.',
    consent: 'Opt-in feature requiring explicit user permission to share metadata with AI providers.',
    maturity: 'NEAR_TERM',
    platformRequirements: ['SDES Cloud'],
    relatedNodes: ['sdes-core'],
    references: []
  }
];
