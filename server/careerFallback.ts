export interface FallbackStudentProfile {
  name: string;
  education: string;
  yearOfStudy: string;
  skills: string[];
  interests: string[];
  targetRole: string;
  hoursPerWeek: number;
}

export interface FallbackCareerRecommendation {
  id: string;
  title: string;
  tagline: string;
  description: string;
  matchReason: string;
  essentialSkills: string[];
  growthOutlook: string;
  typicalRoles: string[];
  alignmentLevel: 'Strong Fit' | 'Aligned' | 'Growth Path';
}

export interface FallbackSkillGapAnalysis {
  summary: string;
  possessed: Array<{ skill: string; note: string }>;
  needsImprovement: Array<{
    skill: string;
    currentLevel: string;
    targetLevel: string;
    note: string;
  }>;
  missing: Array<{
    skill: string;
    priority: 'Core' | 'Recommended';
    note: string;
  }>;
}

export interface FallbackRoadmapWeek {
  weekNumber: number;
  phase: string;
  topic: string;
  estimatedHours: number;
  recommendedActivity: string;
  practicalTask: string;
  expectedOutcome: string;
  targetSkills: string[];
}

interface CareerTemplate {
  id: string;
  title: string;
  tagline: string;
  description: string;
  essentialSkills: string[];
  adjacentSkills: string[];
  interestTags: string[];
  keywords: string[];
  growthOutlook: string;
  typicalRoles: string[];
  capstoneTheme: string;
}

const CAREER_CATALOG: CareerTemplate[] = [
  {
    id: 'fullstack-software-engineer',
    title: 'Full-Stack Software Engineer',
    tagline: 'End-to-end product engineering across client interfaces and APIs',
    description:
      'Architect and ship reliable web applications from interactive user interfaces down to APIs, relational data models, and deployment pipelines.',
    essentialSkills: [
      'TypeScript',
      'React',
      'Node.js',
      'SQL',
      'REST APIs',
      'Git',
      'Testing',
      'System Design',
    ],
    adjacentSkills: ['JavaScript', 'HTML/CSS', 'Python', 'Docker', 'Tailwind CSS', 'PostgreSQL', 'Express'],
    interestTags: ['Full-Stack Systems', 'Product Engineering', 'Web Applications', 'Developer Tools'],
    keywords: ['software', 'full stack', 'fullstack', 'web', 'backend', 'frontend', 'developer', 'engineer'],
    growthOutlook: 'High demand across startups and product engineering teams',
    typicalRoles: ['Full-Stack Engineer', 'Product Software Engineer', 'Web Application Developer'],
    capstoneTheme: 'a production-ready multi-user web platform with authenticated APIs and automated tests',
  },
  {
    id: 'ai-product-engineer',
    title: 'AI Product & LLM Engineer',
    tagline: 'Applied intelligence woven into dependable user-facing software',
    description:
      'Build practical AI-powered applications combining structured prompting, retrieval pipelines, evaluation harnesses, and responsive web interfaces.',
    essentialSkills: [
      'Python',
      'TypeScript',
      'LLM Integration',
      'Prompt Engineering',
      'REST APIs',
      'Vector Search',
      'Evaluation',
      'React',
    ],
    adjacentSkills: ['JavaScript', 'Node.js', 'SQL', 'FastAPI', 'Machine Learning', 'Data Structures'],
    interestTags: ['Artificial Intelligence & ML', 'Product Engineering', 'Developer Tools', 'Full-Stack Systems'],
    keywords: ['ai', 'llm', 'genai', 'generative', 'product engineer', 'machine learning', 'assistant'],
    growthOutlook: 'Fastest-expanding engineering specialization in product teams',
    typicalRoles: ['AI Engineer', 'Applied AI Developer', 'LLM Application Engineer'],
    capstoneTheme: 'an evaluated AI workflow application with grounded citations and structured output pipelines',
  },
  {
    id: 'machine-learning-engineer',
    title: 'Machine Learning Engineer',
    tagline: 'Training, tuning, and serving predictive models in production',
    description:
      'Bridge statistical modeling and software reliability by designing data pipelines, training ML models, and deploying scalable inference services.',
    essentialSkills: [
      'Python',
      'PyTorch',
      'Scikit-Learn',
      'Linear Algebra & Statistics',
      'SQL',
      'Data Preprocessing',
      'MLOps',
      'Docker',
    ],
    adjacentSkills: ['TensorFlow', 'Pandas', 'NumPy', 'FastAPI', 'Git', 'Cloud Computing'],
    interestTags: ['Artificial Intelligence & ML', 'Data & Analytics', 'Research & Algorithms'],
    keywords: ['ml', 'machine learning', 'deep learning', 'neural', 'pytorch', 'ai', 'model'],
    growthOutlook: 'Strong growth in applied research, vision, and recommendation systems',
    typicalRoles: ['ML Engineer', 'Applied Scientist', 'Computer Vision Engineer'],
    capstoneTheme: 'an end-to-end trained model pipeline with experiment tracking and containerized inference API',
  },
  {
    id: 'data-scientist-analytics',
    title: 'Data Scientist & Analytics Engineer',
    tagline: 'Turning ambiguous datasets into causal insight and strategy',
    description:
      'Design experiments, build predictive models, and translate complex quantitative findings into clear narratives that guide product decisions.',
    essentialSkills: [
      'Python',
      'SQL',
      'Statistics & A/B Testing',
      'Pandas',
      'Data Visualization',
      'Scikit-Learn',
      'Feature Engineering',
      'Storytelling with Data',
    ],
    adjacentSkills: ['R', 'Tableau', 'Power BI', 'Excel', 'NumPy', 'Jupyter'],
    interestTags: ['Data & Analytics', 'Artificial Intelligence & ML', 'Product Strategy'],
    keywords: ['data', 'analyst', 'scientist', 'analytics', 'statistics', 'bi', 'visualization'],
    growthOutlook: 'Consistent demand across fintech, healthcare, and consumer products',
    typicalRoles: ['Data Scientist', 'Product Data Analyst', 'Quantitative Analyst'],
    capstoneTheme: 'an interactive analytical study combining SQL modeling, hypothesis testing, and forecasting',
  },
  {
    id: 'frontend-design-engineer',
    title: 'Frontend & Design Engineer',
    tagline: 'Where interaction craft meets resilient browser architecture',
    description:
      'Create accessible, fluid, and visually refined interfaces backed by strong state architecture, performance profiling, and component systems.',
    essentialSkills: [
      'TypeScript',
      'React',
      'HTML/CSS',
      'Accessibility (WCAG)',
      'Design Systems',
      'State Management',
      'Performance Optimization',
      'Testing',
    ],
    adjacentSkills: ['JavaScript', 'Tailwind CSS', 'Figma', 'Framer Motion', 'UI/UX Design', 'Git'],
    interestTags: ['Human-Computer Interaction', 'Product Engineering', 'Design & Creative Tech'],
    keywords: ['frontend', 'ui', 'ux', 'design', 'react', 'css', 'interaction', 'web'],
    growthOutlook: 'Steady demand for engineers who bridge design craft and code quality',
    typicalRoles: ['Frontend Engineer', 'Design Technologist', 'UI Engineer'],
    capstoneTheme: 'an accessible design system and interactive data-rich web workspace with motion polish',
  },
  {
    id: 'cloud-devops-engineer',
    title: 'Cloud & Platform Engineer',
    tagline: 'Automating resilient infrastructure, delivery, and observability',
    description:
      'Build the automated backbone modern software depends on—from container orchestration and infrastructure-as-code to CI/CD and telemetry.',
    essentialSkills: [
      'Linux',
      'Docker',
      'Kubernetes',
      'CI/CD Pipelines',
      'Cloud Platforms (AWS/GCP)',
      'Terraform',
      'Networking',
      'Observability',
    ],
    adjacentSkills: ['Python', 'Bash', 'Go', 'Git', 'Node.js', 'Security'],
    interestTags: ['Cloud Infrastructure', 'Developer Tools', 'Backend & Distributed Systems'],
    keywords: ['cloud', 'devops', 'sre', 'infrastructure', 'aws', 'gcp', 'kubernetes', 'platform'],
    growthOutlook: 'Critical demand as organizations scale distributed cloud workloads',
    typicalRoles: ['Cloud Engineer', 'DevOps Engineer', 'Site Reliability Engineer'],
    capstoneTheme: 'an infrastructure-as-code deployment pipeline with containerized services and automated monitoring',
  },
  {
    id: 'cybersecurity-engineer',
    title: 'Cybersecurity & AppSec Engineer',
    tagline: 'Securing systems, identities, and codebases against real threats',
    description:
      'Analyze vulnerabilities, harden cloud and web architectures, automate security checks, and protect sensitive user data at scale.',
    essentialSkills: [
      'Networking & TCP/IP',
      'Linux',
      'Web Security (OWASP)',
      'Threat Modeling',
      'Cryptography Basics',
      'Python',
      'IAM & Cloud Security',
      'Incident Analysis',
    ],
    adjacentSkills: ['Bash', 'JavaScript', 'Docker', 'SQL', 'Git', 'SIEM'],
    interestTags: ['Cybersecurity', 'Cloud Infrastructure', 'Backend & Distributed Systems'],
    keywords: ['security', 'cyber', 'appsec', 'infosec', 'penetration', 'soc', 'network'],
    growthOutlook: 'Sustained structural shortage of skilled application and cloud defenders',
    typicalRoles: ['Security Engineer', 'Application Security Analyst', 'SOC Engineer'],
    capstoneTheme: 'an automated vulnerability audit toolkit and hardened web service threat-model review',
  },
  {
    id: 'backend-distributed-engineer',
    title: 'Backend & Distributed Systems Engineer',
    tagline: 'High-throughput services, data integrity, and fault tolerance',
    description:
      'Design scalable APIs, asynchronous job queues, caching layers, and resilient database schemas built to serve millions of requests reliably.',
    essentialSkills: [
      'Go or Node.js/Java',
      'SQL & Indexing',
      'API Architecture',
      'Caching & Queues',
      'System Design',
      'Docker',
      'Automated Testing',
      'Observability',
    ],
    adjacentSkills: ['Python', 'TypeScript', 'PostgreSQL', 'Redis', 'Linux', 'Git', 'C++'],
    interestTags: ['Backend & Distributed Systems', 'Cloud Infrastructure', 'Full-Stack Systems'],
    keywords: ['backend', 'api', 'distributed', 'database', 'systems', 'server', 'go', 'java'],
    growthOutlook: 'Core backbone role across fintech, SaaS, and infrastructure companies',
    typicalRoles: ['Backend Engineer', 'API Platform Engineer', 'Systems Developer'],
    capstoneTheme: 'a rate-limited distributed task service with relational persistence and load benchmarks',
  },
  {
    id: 'data-engineer',
    title: 'Data Platform Engineer',
    tagline: 'Reliable pipelines turning raw event streams into trusted datasets',
    description:
      'Construct scalable ETL/ELT pipelines, data warehouses, and schema contracts that power analytics, reporting, and machine learning.',
    essentialSkills: [
      'SQL',
      'Python',
      'Data Modeling',
      'ETL / Orchestration',
      'Cloud Data Warehouses',
      'Docker',
      'Data Quality Testing',
      'Spark or DuckDB',
    ],
    adjacentSkills: ['Pandas', 'Git', 'Linux', 'Bash', 'REST APIs', 'Cloud Platforms (AWS/GCP)'],
    interestTags: ['Data & Analytics', 'Cloud Infrastructure', 'Backend & Distributed Systems'],
    keywords: ['data engineer', 'etl', 'pipeline', 'warehouse', 'spark', 'sql', 'airflow'],
    growthOutlook: 'Foundational need for any organization scaling analytics or AI initiatives',
    typicalRoles: ['Data Engineer', 'Analytics Infrastructure Engineer', 'ETL Developer'],
    capstoneTheme: 'an orchestrated batch-and-stream data pipeline with automated data quality checks',
  },
  {
    id: 'mobile-application-engineer',
    title: 'Mobile Application Engineer',
    tagline: 'Responsive, offline-capable software crafted for everyday devices',
    description:
      'Deliver smooth native or cross-platform mobile apps with thoughtful gesture ergonomics, local persistence, and crisp performance.',
    essentialSkills: [
      'React Native or Swift/Kotlin',
      'TypeScript',
      'Mobile UI Patterns',
      'Local Storage & Sync',
      'REST APIs',
      'State Management',
      'Testing & Debugging',
      'App Release Workflow',
    ],
    adjacentSkills: ['React', 'JavaScript', 'Figma', 'Git', 'Firebase', 'UI/UX Design'],
    interestTags: ['Mobile & Cross-Platform', 'Product Engineering', 'Human-Computer Interaction'],
    keywords: ['mobile', 'ios', 'android', 'react native', 'flutter', 'swift', 'kotlin', 'app'],
    growthOutlook: 'Steady demand across consumer apps, health-tech, and fintech products',
    typicalRoles: ['Mobile Engineer', 'iOS/Android Developer', 'Cross-Platform Engineer'],
    capstoneTheme: 'an offline-first mobile productivity application with synchronized cloud persistence',
  },
];

function normalizeToken(value: string): string {
  return value.trim().toLowerCase();
}

function skillsOverlap(studentSkills: string[], candidateSkills: string[]): string[] {
  const normalizedStudent = studentSkills.map(normalizeToken);
  const matches: string[] = [];

  for (const candidate of candidateSkills) {
    const cNorm = normalizeToken(candidate);
    const hasMatch = normalizedStudent.some((s) => {
      if (s === cNorm) return true;
      if (cNorm.includes(s) && s.length >= 2) return true;
      if (s.includes(cNorm) && cNorm.length >= 2) return true;
      return false;
    });
    if (hasMatch) {
      matches.push(candidate);
    }
  }
  return matches;
}

export function buildFallbackRecommendations(
  profile: FallbackStudentProfile
): FallbackCareerRecommendation[] {
  const normalizedInterests = profile.interests.map(normalizeToken);
  const normalizedTarget = normalizeToken(profile.targetRole || '');
  const normalizedEdu = normalizeToken(profile.education || '');

  const scored = CAREER_CATALOG.map((career) => {
    let score = 0;

    const essentialMatches = skillsOverlap(profile.skills, career.essentialSkills);
    const adjacentMatches = skillsOverlap(profile.skills, career.adjacentSkills);
    score += essentialMatches.length * 14;
    score += adjacentMatches.length * 7;

    const interestMatches = career.interestTags.filter((tag) =>
      normalizedInterests.some(
        (i) => normalizeToken(tag).includes(i) || i.includes(normalizeToken(tag))
      )
    );
    score += interestMatches.length * 18;

    if (
      normalizedTarget &&
      normalizedTarget !== 'open to ai suggestions' &&
      normalizedTarget !== 'undecided'
    ) {
      const targetHit =
        career.title.toLowerCase().includes(normalizedTarget) ||
        career.keywords.some((kw) => normalizedTarget.includes(kw));
      if (targetHit) {
        score += 36;
      }
    }

    if (normalizedEdu) {
      if (
        (normalizedEdu.includes('data') || normalizedEdu.includes('stat') || normalizedEdu.includes('math')) &&
        (career.id.includes('data') || career.id.includes('machine-learning'))
      ) {
        score += 10;
      }
      if (
        (normalizedEdu.includes('design') || normalizedEdu.includes('hci') || normalizedEdu.includes('art')) &&
        career.id.includes('frontend')
      ) {
        score += 10;
      }
      if (
        (normalizedEdu.includes('cyber') || normalizedEdu.includes('network')) &&
        career.id.includes('cybersecurity')
      ) {
        score += 12;
      }
    }

    return {
      career,
      score,
      essentialMatches,
      adjacentMatches,
      interestMatches,
    };
  });

  scored.sort((a, b) => b.score - a.score);
  const topFour = scored.slice(0, 4);

  return topFour.map((item, idx) => {
    const { career, essentialMatches, adjacentMatches, interestMatches } = item;
    const combinedHits = [...new Set([...essentialMatches, ...adjacentMatches])];

    const reasonParts: string[] = [];
    if (combinedHits.length > 0) {
      reasonParts.push(
        `Your existing foundation in ${combinedHits.slice(0, 3).join(', ')} maps directly to core workflows in this role`
      );
    } else {
      reasonParts.push(
        `Your background in ${profile.education || 'technology'} gives you a clean starting point to build these core capabilities`
      );
    }

    if (interestMatches.length > 0) {
      reasonParts.push(
        `it aligns closely with your stated interest in ${interestMatches.slice(0, 2).join(' and ')}`
      );
    }

    if (
      profile.targetRole &&
      profile.targetRole.toLowerCase() !== 'open to ai suggestions' &&
      (career.title.toLowerCase().includes(profile.targetRole.toLowerCase()) ||
        career.keywords.some((kw) => profile.targetRole.toLowerCase().includes(kw)))
    ) {
      reasonParts.push(`it directly supports your target goal of ${profile.targetRole}`);
    }

    const paceNote =
      profile.hoursPerWeek >= 12
        ? `At ${profile.hoursPerWeek} hrs/week, you can complete an applied portfolio track within 12 weeks.`
        : `At ${profile.hoursPerWeek} hrs/week, a focused 12-week cadence makes steady progress realistic.`;

    const alignmentLevel: 'Strong Fit' | 'Aligned' | 'Growth Path' =
      idx === 0 || item.score >= 38
        ? 'Strong Fit'
        : item.score >= 20
        ? 'Aligned'
        : 'Growth Path';

    return {
      id: career.id,
      title: career.title,
      tagline: career.tagline,
      description: career.description,
      matchReason: `${reasonParts.join(', and ')}. ${paceNote}`,
      essentialSkills: career.essentialSkills,
      growthOutlook: career.growthOutlook,
      typicalRoles: career.typicalRoles,
      alignmentLevel,
    };
  });
}

export function buildFallbackAnalysisAndRoadmap(
  profile: FallbackStudentProfile,
  careerInput: { id: string; title: string; essentialSkills: string[] }
): { skillGap: FallbackSkillGapAnalysis; roadmap: FallbackRoadmapWeek[] } {
  const catalogEntry =
    CAREER_CATALOG.find(
      (c) => c.id === careerInput.id || c.title.toLowerCase() === careerInput.title.toLowerCase()
    ) || CAREER_CATALOG[0];

  const targetSkills =
    careerInput.essentialSkills && careerInput.essentialSkills.length >= 4
      ? careerInput.essentialSkills
      : catalogEntry.essentialSkills;

  const studentSkillsNorm = profile.skills.map(normalizeToken);
  const isEarlyStudent = /1st|first|2nd|second|freshman|sophomore/i.test(profile.yearOfStudy || '');

  const possessed: FallbackSkillGapAnalysis['possessed'] = [];
  const needsImprovement: FallbackSkillGapAnalysis['needsImprovement'] = [];
  const missing: FallbackSkillGapAnalysis['missing'] = [];

  targetSkills.forEach((reqSkill, index) => {
    const reqNorm = normalizeToken(reqSkill);
    const exactOrClose = studentSkillsNorm.find(
      (s) => s === reqNorm || (s.length >= 3 && reqNorm.includes(s)) || (reqNorm.length >= 3 && s.includes(reqNorm))
    );

    if (exactOrClose) {
      if (isEarlyStudent && index >= 2) {
        needsImprovement.push({
          skill: reqSkill,
          currentLevel: 'Foundational',
          targetLevel: 'Production-ready',
          note: `You already know ${reqSkill} fundamentals; deepen it with real-world ${careerInput.title} patterns and testing.`,
        });
      } else {
        possessed.push({
          skill: reqSkill,
          note: `Covered in your current profile and directly transferable to ${careerInput.title} deliverables.`,
        });
      }
    } else {
      // Check if an adjacent skill gives partial credit
      const hasAdjacent =
        (reqNorm.includes('typescript') && studentSkillsNorm.includes('javascript')) ||
        (reqNorm.includes('react') && (studentSkillsNorm.includes('html') || studentSkillsNorm.includes('javascript') || studentSkillsNorm.includes('html/css'))) ||
        (reqNorm.includes('sql') && (studentSkillsNorm.includes('python') || studentSkillsNorm.includes('excel'))) ||
        (reqNorm.includes('pytorch') && (studentSkillsNorm.includes('python') || studentSkillsNorm.includes('tensorflow'))) ||
        (reqNorm.includes('node') && studentSkillsNorm.includes('javascript')) ||
        (reqNorm.includes('system design') && studentSkillsNorm.some((s) => s.includes('api') || s.includes('sql')));

      if (hasAdjacent) {
        needsImprovement.push({
          skill: reqSkill,
          currentLevel: 'Adjacent exposure',
          targetLevel: 'Applied proficiency',
          note: `Your related experience makes ${reqSkill} a fast bridge—focus on idiomatic tooling and architecture.`,
        });
      } else {
        missing.push({
          skill: reqSkill,
          priority: index < 5 ? 'Core' : 'Recommended',
          note: `Essential capability for ${careerInput.title} that is not yet represented in your skill profile.`,
        });
      }
    }
  });

  // Ensure all three categories feel balanced and accurate without fabricating skills
  const priorityLearnQueue = [
    ...missing.map((m) => m.skill),
    ...needsImprovement.map((n) => n.skill),
    ...targetSkills,
  ];
  const uniqueQueue = [...new Set(priorityLearnQueue)];
  const pickSkill = (i: number) => uniqueQueue[i % uniqueQueue.length] || targetSkills[0];

  const weeklyHours = Math.max(3, Math.min(40, Number(profile.hoursPerWeek) || 8));
  const capstoneDesc = catalogEntry?.capstoneTheme || `an applied ${careerInput.title} portfolio project`;

  const weekBlueprints: Array<{
    phase: string;
    topic: string;
    activity: string;
    task: string;
    outcome: string;
    skills: string[];
  }> = [
    {
      phase: 'Phase 1 · Foundations & Core Gaps',
      topic: `${pickSkill(0)} Architecture & Mental Models`,
      activity: `Study official documentation and dissect two reference architectures using ${pickSkill(0)}.`,
      task: `Write a focused setup repository demonstrating core ${pickSkill(0)} workflows with clean README notes.`,
      outcome: `Confident setup and fluent command of ${pickSkill(0)} primitives.`,
      skills: [pickSkill(0)],
    },
    {
      phase: 'Phase 1 · Foundations & Core Gaps',
      topic: `Applied ${pickSkill(1)} & Problem Solving`,
      activity: `Complete guided exercises focused on idiomatic patterns and edge cases in ${pickSkill(1)}.`,
      task: `Build a small standalone module applying ${pickSkill(1)} to a realistic ${careerInput.title} scenario.`,
      outcome: `Ability to write clean, modular solutions using ${pickSkill(1)}.`,
      skills: [pickSkill(1)],
    },
    {
      phase: 'Phase 1 · Foundations & Core Gaps',
      topic: `${pickSkill(2)} Deep Dive & Data Flow`,
      activity: `Trace how data, state, or requests move end-to-end when working with ${pickSkill(2)}.`,
      task: `Implement a working prototype connecting ${pickSkill(0)} and ${pickSkill(2)} with structured error handling.`,
      outcome: `Working multi-layer integration between core technical blocks.`,
      skills: [pickSkill(2), pickSkill(0)],
    },
    {
      phase: 'Phase 1 · Foundations & Core Gaps',
      topic: `Phase 1 Synthesis & Code Review`,
      activity: `Audit your Weeks 1–3 code for readability, naming clarity, and edge-case resilience.`,
      task: `Refactor your prototype and publish a concise technical write-up summarizing lessons learned.`,
      outcome: `Solidified foundations and a polished first milestone artifact.`,
      skills: [pickSkill(0), pickSkill(1), pickSkill(2)],
    },
    {
      phase: 'Phase 2 · Applied Systems & Integration',
      topic: `Mastering ${pickSkill(3)} in Practice`,
      activity: `Analyze production patterns and common failure modes in ${pickSkill(3)}.`,
      task: `Extend your project with ${pickSkill(3)} capabilities and verify behavior with reproducible checks.`,
      outcome: `Production-aware judgment when applying ${pickSkill(3)}.`,
      skills: [pickSkill(3)],
    },
    {
      phase: 'Phase 2 · Applied Systems & Integration',
      topic: `${pickSkill(4)} & Quality Assurance`,
      activity: `Study automated verification, observability, or evaluation workflows around ${pickSkill(4)}.`,
      task: `Add automated validation tests or evaluation metrics covering your core ${pickSkill(4)} logic.`,
      outcome: `Repeatable quality checks that catch regressions early.`,
      skills: [pickSkill(4)],
    },
    {
      phase: 'Phase 2 · Applied Systems & Integration',
      topic: `${pickSkill(5)} & Performance Trade-offs`,
      activity: `Profile latency, bottlenecks, or usability friction in workflows involving ${pickSkill(5)}.`,
      task: `Benchmark two alternative approaches using ${pickSkill(5)} and document the trade-off.`,
      outcome: `Data-backed reasoning about performance and architectural trade-offs.`,
      skills: [pickSkill(5)],
    },
    {
      phase: 'Phase 2 · Applied Systems & Integration',
      topic: `Capstone Scoping & System Blueprint`,
      activity: `Draft an architecture RFC for ${capstoneDesc}, tailored to ${profile.interests[0] || careerInput.title}.`,
      task: `Set up the capstone repository, data schemas, and milestone checklist ready for build weeks.`,
      outcome: `Clear blueprint and scoped plan for your signature portfolio piece.`,
      skills: [pickSkill(3), pickSkill(4), pickSkill(5)],
    },
    {
      phase: 'Phase 3 · Portfolio & Career Readiness',
      topic: `Capstone Build I — Core Engine`,
      activity: `Focus deeply on implementing the primary workflows of ${capstoneDesc}.`,
      task: `Ship the end-to-end core vertical slice of your capstone with persistent state and clean UX.`,
      outcome: `A functional core build you can demonstrate live.`,
      skills: targetSkills.slice(0, 3),
    },
    {
      phase: 'Phase 3 · Portfolio & Career Readiness',
      topic: `Capstone Build II — Reliability & Polish`,
      activity: `Review accessibility, edge cases, logging, and deployment ergonomics.`,
      task: `Add comprehensive error states, responsive polish, and deploy your capstone to a live URL.`,
      outcome: `Deployed, resilient project accessible to recruiters and peers.`,
      skills: targetSkills.slice(3, 6),
    },
    {
      phase: 'Phase 3 · Portfolio & Career Readiness',
      topic: `Technical Storytelling & Documentation`,
      activity: `Study standout engineering portfolios and architecture case studies for ${careerInput.title} roles.`,
      task: `Write a clear case study detailing the problem, trade-offs, and measurable results of your capstone.`,
      outcome: `Interview-ready narrative connecting your skills to real engineering outcomes.`,
      skills: [pickSkill(6)],
    },
    {
      phase: 'Phase 3 · Portfolio & Career Readiness',
      topic: `Mock Interviews & Next-Step Calibration`,
      activity: `Practice walking through your capstone architecture and answering ${careerInput.title} role questions.`,
      task: `Complete two timed technical walkthroughs and update your resume with your 12-week deliverables.`,
      outcome: `Confidence presenting your portfolio and readiness to apply for ${careerInput.title} opportunities.`,
      skills: [pickSkill(7)],
    },
  ];

  const roadmap: FallbackRoadmapWeek[] = weekBlueprints.map((bp, i) => ({
    weekNumber: i + 1,
    phase: bp.phase,
    topic: bp.topic,
    estimatedHours: weeklyHours,
    recommendedActivity: bp.activity,
    practicalTask: bp.task,
    expectedOutcome: bp.outcome,
    targetSkills: [...new Set(bp.skills)],
  }));

  const summary = `You already bring ${possessed.length} aligned skill${possessed.length === 1 ? '' : 's'} toward ${careerInput.title}, with ${needsImprovement.length} area${needsImprovement.length === 1 ? '' : 's'} to deepen and ${missing.length} new capability gap${missing.length === 1 ? '' : 's'} sequenced across your ${weeklyHours} hr/week 12-week plan.`;

  return {
    skillGap: {
      summary,
      possessed,
      needsImprovement,
      missing,
    },
    roadmap,
  };
}
