// The one list every page reads from. To add a piece of work, add an entry here; order doesn't matter.
//
// Dates: LessWrong posts use the post's own date, arXiv papers the first version's.
// Affiliations are taken from each paper's title page. Leave them out when unsure.

import type { AreaId } from './site'

export type Kind = 'Paper' | 'Blog post'

export interface Author {
  name: string
  /** 1-based indices into the publication's `affiliations`. */
  at?: number[]
  /** Contribution mark from the title page: * first, † second, ‡ third. */
  mark?: '*' | '†' | '‡'
}

export interface Publication {
  id: string
  title: string
  /** ISO date. Give only year and month ("2026-05") when the day isn't known. */
  date: string
  kind: Kind
  venue: string
  area: AreaId
  /** One of the four shown under its area on the home page. */
  spotlight?: boolean
  /** Plain names, or objects when affiliations are known. */
  authors: (string | Author)[]
  affiliations?: string[]
  /** How many authors to show before folding the rest away. */
  showAuthors?: number
  href: string
  links?: { label: string; href: string }[]
  note?: string
  parts?: { title: string; href: string }[]
  arxiv?: string
  /** Slug of a post on this site about this piece. */
  post?: string
  /** Not public yet: only shown in previews. */
  draft?: boolean
}

const lw = (path: string) => `https://www.lesswrong.com/posts/${path}`

export const publications: Publication[] = [
  {
    id: 'information-access',
    title: "How does information access affect LLM monitors' ability to detect sabotage?",
    date: '2026-01-28',
    kind: 'Paper',
    venue: 'ICML 2026',
    area: 'technical',
    spotlight: true,
    authors: [
      { name: 'Rauno Arike', at: [1, 2, 3], mark: '*' },
      { name: 'Raja Mehta Moreno', at: [4, 5], mark: '*' },
      { name: 'Rohan Subramani', at: [1, 2, 3, 4, 6], mark: '*' },
      { name: 'Shubhorup Biswas', at: [1] },
      { name: 'Francis Rhys Ward', at: [7] },
    ],
    affiliations: ['Aether Research', 'Vector Institute', 'Trajectory Labs', 'MATS', 'Imperial College London', 'University of Toronto', 'Independent'],
    href: 'https://arxiv.org/abs/2601.21112',
    links: [{ label: 'Code', href: 'https://github.com/Aether-AIS/cotrh-blue-team' }],
    arxiv: '2601.21112',
  },
  {
    id: 'think-fast',
    title: 'Think Fast: Estimating No-CoT Task-Completion Time Horizons of Frontier AI Models',
    date: '2026-06-05',
    kind: 'Paper',
    venue: 'arXiv',
    area: 'evidence',
    spotlight: true,
    authors: [
      { name: 'Dewi Gould', at: [1, 2], mark: '*' },
      { name: 'Francis Rhys Ward', at: [1, 2], mark: '*' },
      { name: 'Anders Cairns Woodruff', at: [1, 2], mark: '†' },
      { name: 'Rauno Arike', at: [3], mark: '†' },
      { name: 'Josh Hills', at: [2], mark: '†' },
      { name: 'Alex Serrano', at: [4, 5], mark: '†' },
      { name: 'Ida Caspary', at: [2, 6], mark: '†' },
      { name: 'Jason Ross Brown', at: [2, 7], mark: '†' },
      { name: 'Jo J. Jiao', at: [4, 8], mark: '‡' },
      { name: 'Patrick Leask', at: [2, 9], mark: '‡' },
      { name: 'Twm Stone', at: [4], mark: '‡' },
      { name: 'Ram Potham', at: [1, 2], mark: '‡' },
      { name: 'Ionut Gabriel Stan', at: [10], mark: '‡' },
      { name: 'Harry Mayne', at: [2, 11], mark: '‡' },
      { name: 'Simeon Hellsten', at: [12], mark: '‡' },
      { name: 'Shubhorup Biswas', at: [3], mark: '‡' },
      { name: 'Ariana Azarbal', at: [4], mark: '‡' },
      { name: 'William L. Anderson', at: [4], mark: '‡' },
      { name: 'Elle Najt', at: [13], mark: '‡' },
      { name: 'Ryan Greenblatt', at: [1] },
      { name: 'Julian Stastny', at: [1] },
    ],
    affiliations: [
      'Redwood Research', 'Astra Fellows Program', 'Aether Research', 'MATS Research', 'Polytechnic University of Catalonia',
      'Imperial College London', 'University of Cambridge', 'University of Chicago', 'Durham University', 'MIT',
      'University of Oxford', 'University of Glasgow', 'Constellation',
    ],
    showAuthors: 4,
    href: 'https://arxiv.org/abs/2606.07157',
    note: 'In collaboration with Redwood Research, the Astra Fellowship, and MATS',
    arxiv: '2606.07157',
  },
  {
    id: 'held-out-monitors',
    title: 'Held-out Monitors Sometimes Degrade, Even When Not Trained Against',
    date: '2026-07-29',
    kind: 'Blog post',
    venue: 'LessWrong',
    area: 'technical',
    spotlight: true,
    authors: ['Joey Yudelson'],
    href: lw('APkFfRp2AicL9RqvT/held-out-monitors-sometimes-degrade-even-when-not-trained'),
    links: [{ label: 'Code', href: 'https://github.com/JYudelson1/MonitorDecorrelation' }],
  },
  {
    id: 'hidden-reasoning-taxonomy',
    title: 'Hidden Reasoning in LLMs: A Taxonomy',
    date: '2025-08-25',
    kind: 'Blog post',
    venue: 'LessWrong',
    area: 'technical',
    authors: ['Rauno Arike', 'Rohan Subramani', 'Shubhorup Biswas'],
    href: lw('ZrgFfeWuckpwK5Lyi/hidden-reasoning-in-llms-a-taxonomy'),
  },
  {
    id: 'astra-recurrent',
    title: "How concerned should we be about Astra's recurrent architecture?",
    date: '2026-09-02',
    kind: 'Blog post',
    venue: 'LessWrong',
    area: 'evidence',
    spotlight: true,
    authors: ['Rauno Arike'],
    href: lw('PLisnSFir8y5AHkmP/how-concerned-should-we-be-about-astra-s-recurrent'),
  },
  {
    id: 'gpt-6-1-sol',
    title: 'GPT-6.1 Sol nearly matches the no-CoT performance of GPT-6 Astra',
    date: '2026-09-30',
    kind: 'Blog post',
    venue: 'LessWrong',
    area: 'evidence',
    spotlight: true,
    authors: ['Rauno Arike'],
    href: lw('LqSZZAriGqgsGDQe3/gpt-6-1-sol-nearly-matches-the-no-cot-performance-of-gpt-6'),
  },
  {
    id: 'train-against-monitors',
    title: 'Should We Train Against (CoT) Monitors?',
    date: '2026-04-23',
    kind: 'Blog post',
    venue: 'LessWrong',
    area: 'technical',
    authors: ['Rohan Subramani'],
    href: lw('g8by3avjatXnpvM4A/should-we-train-against-cot-monitors-1'),
  },
  {
    id: 'forbidden-technique',
    title: 'The Most Forbidden Technique is not always forbidden',
    date: '2026-07-18',
    kind: 'Blog post',
    venue: 'LessWrong',
    area: 'technical',
    spotlight: true,
    authors: ['Rauno Arike'],
    href: lw('tEFD2bgNWZ6XcurKA/the-most-forbidden-technique-is-not-always-forbidden-1'),
  },
  {
    id: 'neuralese-arguments',
    title: '13 Arguments About a Transition to Neuralese AIs',
    date: '2025-11-07',
    kind: 'Blog post',
    venue: 'LessWrong',
    area: 'technical',
    authors: ['Rauno Arike'],
    href: lw('zkccztuSjLshffrNr/13-arguments-about-a-transition-to-neuralese-ais'),
  },
  {
    id: 'rl-cot-legibility',
    title: 'Exploring Reinforcement Learning Effects on Chain-of-Thought Legibility',
    date: '2026-01-06',
    kind: 'Blog post',
    venue: 'LessWrong',
    area: 'technical',
    authors: ['Julian Huang', 'Rohan Subramani', 'Baram Sosis', 'Vedant Badoni', 'Holden Mui'],
    href: lw('9z6TuKEgZNsmqdfy6/exploring-reinforcement-learning-effects-on-chain-of-thought'),
    note: 'SPAR Fall 2025 project',
  },
  {
    id: 'small-predictor',
    title: 'Efficiently Detecting Hidden Reasoning with a Small Predictor Model',
    date: '2025-07-13',
    kind: 'Blog post',
    venue: 'LessWrong',
    area: 'technical',
    authors: ['Rohan Subramani', 'Vishnu Vardhan Sai Lanka', 'Yau-Meng Wong', 'Daria Ivanova'],
    href: lw('QdQnM4v8KbLZZdjH5/efficiently-detecting-hidden-reasoning-with-a-small'),
    links: [{ label: 'Code', href: 'https://github.com/y4umeng/local_validity' }],
    note: 'SPAR project',
  },
  {
    id: 'fixed-perplexity',
    title: 'At fixed perplexity, open weight models improve 52% (95% CI: 35% - 75%) as fast as the open weight frontier',
    date: '2026-11-30',
    kind: 'Blog post',
    venue: 'LessWrong',
    area: 'evidence',
    spotlight: true,
    authors: ['Vladimir Ivanov'],
    href: lw('M72yCCqN7B5zN7Bb3/at-fixed-perplexity-open-weight-models-improve-52-95-ci-35'),
    links: [{ label: 'Code', href: 'https://github.com/astOwOlfo/perplexity_and_benchmarks_public' }],
  },
  {
    id: 'character-training',
    title: 'A List of Research Directions in Character Training',
    date: '2026-03-19',
    kind: 'Blog post',
    venue: 'LessWrong',
    area: 'technical',
    authors: ['Rauno Arike'],
    href: lw('6EwuCH3vZ7qvPt82k/a-list-of-research-directions-in-character-training'),
  },
  {
    id: 'sandbagging',
    title: 'Model Organisms of Sandbagging in the Wild',
    date: '2026-08-06',
    kind: 'Blog post',
    venue: 'LessWrong',
    area: 'technical',
    spotlight: true,
    authors: ['Vladimir Ivanov'],
    href: lw('pEZ6ChmGLf3FF5z9y/model-organisms-of-sandbagging-in-the-wild'),
    links: [{ label: 'Code', href: 'https://github.com/astOwOlfo/aether_sandbagging' }],
  },
  {
    id: 'continual-learning-paper',
    title: 'Continual Learning in LLM Agents: Capabilities, Risks, and Research Directions',
    date: '2026-05',
    kind: 'Paper',
    venue: 'TAIS 2026',
    area: 'technical',
    authors: [
      { name: 'Rohan Subramani', at: [1, 2], mark: '*' },
      { name: 'Rauno Arike', at: [1], mark: '*' },
      { name: 'Owen Terry', at: [3] },
      { name: 'Achu Menon', at: [4] },
      { name: 'Zhijing Jin', at: [2] },
      { name: 'Francis Rhys Ward', at: [5] },
      { name: 'Seth Herd', at: [6] },
    ],
    affiliations: ['Aether Research', 'University of Toronto', 'Columbia University', 'UC San Diego', 'Constellation', 'Astera Institute'],
    href: 'https://static1.squarespace.com/static/68c0e2a71bf8b3372a371105/t/69fc5a58aa38606b69ae9b02/1778145880719/Continual_Learning_camera_ready.pdf',
  },
  {
    id: 'continual-learning-sequence',
    title: 'Implications of Continual Learning for LLM Agents',
    date: '2026-06-12',
    kind: 'Blog post',
    venue: 'LessWrong',
    area: 'technical',
    authors: [
      { name: 'Rohan Subramani', mark: '*' },
      { name: 'Rauno Arike', mark: '*' },
      'Owen Terry', 'Achu Menon', 'Zhijing Jin', 'Francis Rhys Ward', 'Seth Herd',
    ],
    href: 'https://www.lesswrong.com/s/oc5Auteiibo56kNXw',
    parts: [
      { title: 'Introduction', href: lw('qChDifwpY8znER7cW/implications-of-continual-learning-for-llm-agents') },
      { title: "What's Continual Learning, and Why Might We Expect To See It In Advanced LLM Agents?", href: lw('5mCJzimtNZc9o4e26/what-s-continual-learning-and-why-might-we-expect-to-see-it') },
      { title: 'How Might Continual Learning Affect Safety and Alignment?', href: lw('j2zBqt7AksoEoHXNp/how-might-continual-learning-affect-safety-and-alignment') },
      { title: 'Angles of Attack for Continual Learning Safety', href: lw('FKggLpnfbpbYvnjfG/angles-of-attack-for-continual-learning-safety') },
      { title: 'Perspectives on Continual Learning: Survey Results and Forecasts', href: lw('qZrbhoaEALFTmyidr/perspectives-on-continual-learning-survey-results-and') },
    ],
  },
].sort((a, b) => b.date.localeCompare(a.date)) as Publication[]
