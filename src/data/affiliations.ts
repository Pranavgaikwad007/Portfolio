export type AffiliationRelationship =
  | 'Issued by'
  | 'Organized by'
  | 'In association with'
  | 'Academic institution'
  | 'Event platform'
  | 'Technology partner'
  | 'Program partner'
  | 'Recognition';

export interface OrganizationAffiliation {
  organizationId: string;
  relationship: AffiliationRelationship;
}

/**
 * Exact certificate-verified role distinctions for all 28 unique records.
 * Keeps event platforms (e.g., Unstop, Hack2skill), organizers, issuers,
 * academic institutions, and partners strictly separate.
 */
export const certificateAffiliations: Record<string, OrganizationAffiliation[]> = {
  // --- Achievements (15) ---
  'codersinpune-hackathon-2026': [
    { organizationId: 'hackwithpune', relationship: 'Organized by' },
    { organizationId: 'wecodecoders', relationship: 'In association with' },
  ],
  'astra-logo-competition-winner-2025': [
    { organizationId: 'astra', relationship: 'Organized by' },
    { organizationId: 'mitaoe', relationship: 'Academic institution' },
  ],
  'cisco-aicte-ai-virtual-internship-2026': [
    { organizationId: 'cisco-netacad', relationship: 'Issued by' },
    { organizationId: 'aicte', relationship: 'Program partner' },
    { organizationId: 'moe', relationship: 'Program partner' },
    { organizationId: 'skill-india', relationship: 'Program partner' },
    { organizationId: 'edcreate', relationship: 'Program partner' },
    { organizationId: 'task', relationship: 'Program partner' },
    { organizationId: 'ict-academy', relationship: 'Program partner' },
    { organizationId: 'amity', relationship: 'Program partner' },
    { organizationId: 'mitaoe', relationship: 'Academic institution' },
  ],
  'hackmatrix-excellence-2026': [
    { organizationId: 'pccoe', relationship: 'Organized by' },
    { organizationId: 'aimsa', relationship: 'In association with' },
  ],
  'isro-bharatiya-antariksh-hackathon-2026': [
    { organizationId: 'isro', relationship: 'Organized by' },
    { organizationId: 'hack2skill', relationship: 'Event platform' },
  ],
  'codezen-india-2026': [
    { organizationId: 'wecodecoders', relationship: 'Organized by' },
    { organizationId: 'unstop', relationship: 'Event platform' },
  ],
  'codered-2026': [
    { organizationId: 'bmsit', relationship: 'Organized by' },
    { organizationId: 'unstop', relationship: 'Event platform' },
  ],
  'code-to-cart-2026': [
    { organizationId: 'kartai', relationship: 'Organized by' },
    { organizationId: 'codexcelerate', relationship: 'In association with' },
  ],
  'vit-code-apex-3-2026': [
    { organizationId: 'vit-pune', relationship: 'Organized by' },
    { organizationId: 'unstop', relationship: 'Event platform' },
  ],
  'vibe-a-thon-tenet-2026': [
    { organizationId: 'aissms-ioit', relationship: 'Organized by' },
    { organizationId: 'ioit-acm', relationship: 'In association with' },
    { organizationId: 'unstop', relationship: 'Event platform' },
  ],
  'genai-open-agent-hackathon-2026': [
    { organizationId: 'genai-works', relationship: 'Organized by' },
  ],
  'brand-battle-2026': [
    { organizationId: 'ecell-mitaoe', relationship: 'Organized by' },
    { organizationId: 'iic-mitaoe', relationship: 'In association with' },
    { organizationId: 'mitaoe', relationship: 'Academic institution' },
  ],
  'orcathon-2026': [
    { organizationId: 'devharbour', relationship: 'Organized by' },
    { organizationId: 'unstop', relationship: 'Event platform' },
  ],
  'innovate-4-impact-ai4sdg-2026': [
    { organizationId: 'bvducoe', relationship: 'Organized by' },
    { organizationId: 'ieee-wie', relationship: 'In association with' },
  ],
  'datathon-2026': [
    { organizationId: 'mitaoe', relationship: 'Organized by' },
    { organizationId: 'girlscript-mitaoe', relationship: 'In association with' },
  ],

  // --- Certifications (13) ---
  'cii-applied-ml-ai-2026': [
    { organizationId: 'cii', relationship: 'Issued by' },
    { organizationId: 'hp-centre-ai', relationship: 'Program partner' },
    { organizationId: 'india-ai', relationship: 'Program partner' },
    { organizationId: 'meity', relationship: 'Program partner' },
    { organizationId: 'ncvet', relationship: 'Recognition' },
  ],
  'nasscom-digital-101-gold-2026': [
    { organizationId: 'nasscom', relationship: 'Issued by' },
    { organizationId: 'futureskills-prime', relationship: 'Event platform' },
    { organizationId: 'meity', relationship: 'Program partner' },
  ],
  'cisco-intro-modern-ai-2026': [
    { organizationId: 'cisco-netacad', relationship: 'Issued by' },
    { organizationId: 'mitaoe', relationship: 'Academic institution' },
  ],
  'cisco-apply-ai-customer-reviews-2026': [
    { organizationId: 'cisco-netacad', relationship: 'Issued by' },
    { organizationId: 'mitaoe', relationship: 'Academic institution' },
  ],
  'cisco-data-analytics-essentials-2026': [
    { organizationId: 'cisco-netacad', relationship: 'Issued by' },
    { organizationId: 'mitaoe', relationship: 'Academic institution' },
  ],
  'cisco-python-essentials-2-2026': [
    { organizationId: 'cisco-netacad', relationship: 'Issued by' },
    { organizationId: 'python-institute', relationship: 'Technology partner' },
    { organizationId: 'mitaoe', relationship: 'Academic institution' },
  ],
  'cisco-python-essentials-1-2026': [
    { organizationId: 'cisco-netacad', relationship: 'Issued by' },
    { organizationId: 'python-institute', relationship: 'Technology partner' },
    { organizationId: 'mitaoe', relationship: 'Academic institution' },
  ],
  'anthropic-claude-101-2026': [{ organizationId: 'anthropic', relationship: 'Issued by' }],
  'anthropic-ai-fluency-foundations-2026': [
    { organizationId: 'anthropic', relationship: 'Issued by' },
    { organizationId: 'ucc', relationship: 'Program partner' },
    { organizationId: 'ringling', relationship: 'Program partner' },
    { organizationId: 'hea', relationship: 'Program partner' },
    { organizationId: 'national-forum-tl', relationship: 'Program partner' },
  ],
  'anthropic-ai-fluency-students-2026': [
    { organizationId: 'anthropic', relationship: 'Issued by' },
    { organizationId: 'ucc', relationship: 'Program partner' },
    { organizationId: 'ringling', relationship: 'Program partner' },
    { organizationId: 'hea', relationship: 'Program partner' },
    { organizationId: 'national-forum-tl', relationship: 'Program partner' },
  ],
  'anthropic-ai-fluency-nonprofits-2026': [
    { organizationId: 'anthropic', relationship: 'Issued by' },
    { organizationId: 'givingtuesday', relationship: 'Program partner' },
  ],
  'ibm-learn-javascript-2026': [
    { organizationId: 'ibm-skillsbuild', relationship: 'Issued by' },
    { organizationId: 'codecademy', relationship: 'Technology partner' },
  ],
  'ibm-career-management-essentials-2026': [
    { organizationId: 'ibm-skillsbuild', relationship: 'Issued by' },
    { organizationId: 'credly', relationship: 'Event platform' },
  ],
};

/** Course descriptions grounded strictly in certificate titles & verified syllabus scope. */
export const certificationDescriptions: Record<string, string> = {
  'cii-applied-ml-ai-2026':
    'Cleared the NCVET-recognised foundational assessment on Applied Machine Learning and AI offered by CII in collaboration with HP Centre for AI and IndiaAI.',
  'nasscom-digital-101-gold-2026':
    'Cleared the 30-hour FutureSkills Prime / NASSCOM IT-ITeS SSC national assessment in the Gold Category (87.00% overall: M001 81.25%, M002 95.83%, M003 75.00%).',
  'cisco-intro-modern-ai-2026':
    'Completed Cisco Networking Academy foundational coursework introducing modern artificial intelligence concepts, machine learning basics, and computer vision applications.',
  'cisco-apply-ai-customer-reviews-2026':
    'Completed practical Cisco Networking Academy training focused on applying AI tools and prompting techniques to analyze customer reviews and sentiment.',
  'cisco-data-analytics-essentials-2026':
    'Completed Cisco Networking Academy coursework covering core data analytics concepts, data cleaning, exploration, and storytelling.',
  'cisco-python-essentials-2-2026':
    'Completed intermediate Python programming coursework covering object-oriented programming, modules, exceptions, and file I/O through Cisco NetAcad & Python Institute.',
  'cisco-python-essentials-1-2026':
    'Completed foundational Python programming coursework covering syntax, control flow, functions, and core data structures through Cisco NetAcad & Python Institute.',
  'anthropic-claude-101-2026':
    'Completed Anthropic Education training covering core Claude capabilities, effective prompting practices, and practical LLM workflows.',
  'anthropic-ai-fluency-foundations-2026':
    'Completed the AI Fluency Framework & Foundations course covering human-AI collaboration principles and responsible AI use.',
  'anthropic-ai-fluency-students-2026':
    'Completed the AI Fluency for Students program focused on AI literacy, critical evaluation of outputs, and academic workflows.',
  'anthropic-ai-fluency-nonprofits-2026':
    'Completed AI Fluency for Nonprofits in partnership with GivingTuesday, focusing on applied and responsible AI adoption.',
  'ibm-learn-javascript-2026':
    'Completed the 30-hour Learn JavaScript course hosted via Codecademy on IBM SkillsBuild covering ES6 syntax, functions, arrays, and objects.',
  'ibm-career-management-essentials-2026':
    'Earned the verified Credly digital credential for Career Management Essentials from IBM SkillsBuild covering communication and career planning.',
};

/** Accurate achievement sub-classification (keeps total Hackathons & Datathons = 12). */
export function getAchievementDisplayCategory(id: string, fallback: string): string {
  if (id === 'datathon-2026') return 'Datathon';
  return fallback;
}
