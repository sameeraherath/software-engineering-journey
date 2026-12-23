// All the roadmap data in one place, copied from the README files.
// If you change a README, update it here too.

export type Project = {
  name: string;
  goal: string;
  doneWhen: string[];
};

export type Stage = {
  id: string; // also the folder name in the repo
  num: string; // "01"
  title: string; // "JavaScript"
  camp: string; // name of the camp on the map
  altitude: number; // metres, just for fun
  tagline: string;
  topics: string[];
  projects: Project[];
  apply?: string; // "When to apply" signpost
  optional?: boolean;
};

// Where things live on GitHub (for the "Open README" links)
export const REPO_URL = 'https://github.com/sameeraherath/software-engineering-journey';
export const readmeUrl = (stage: Stage) => `${REPO_URL}/tree/main/${stage.id}`;

const pushed = 'Pushed to GitHub';

export const STAGES: Stage[] = [
  {
    id: '01-javascript',
    num: '01',
    title: 'JavaScript',
    camp: 'Forest Base Camp',
    altitude: 0,
    tagline: 'Learn the language well before moving on.',
    topics: [
      'Basics',
      'Control flow and debugging',
      'Functions',
      'Data structures',
      'OOP',
      'Error handling',
      'Async',
      'Tooling',
      'Diagnostics',
      'TypeScript',
    ],
    projects: [
      {
        name: 'number-guessing-game',
        goal: 'A command-line game where the player guesses a random number.',
        doneWhen: [pushed],
      },
      {
        name: 'expense-tracker-cli',
        goal: 'A command-line app to track your spending.',
        doneWhen: [pushed],
      },
      {
        name: 'inventory-system',
        goal: 'A command-line inventory manager for a small shop.',
        doneWhen: [pushed],
      },
      {
        name: 'weather-app',
        goal: 'Show the weather for a city using a public weather API.',
        doneWhen: [pushed],
      },
      {
        name: 'refactor an earlier project',
        goal: 'Pick one earlier project and make it professional.',
        doneWhen: [pushed],
      },
      {
        name: 'weather-app in TypeScript',
        goal: 'Convert your weather-app to TypeScript.',
        doneWhen: [pushed],
      },
    ],
  },
  {
    id: '02-software-engineering',
    num: '02',
    title: 'Software Engineering',
    camp: 'Pine Ridge',
    altitude: 900,
    tagline: 'Write code that other people can read, change and trust.',
    topics: [
      'Clean code (naming, small functions, no duplication)',
      'SOLID principles',
      'Design patterns (Factory, Strategy, Observer, Singleton, Repository)',
      'Testing (unit tests, test doubles, TDD basics)',
      'Basic algorithms (sorting, searching, recursion, Big O)',
    ],
    projects: [
      {
        name: 'library-management-system',
        goal: 'A small, well-designed library app you would be proud to show in an interview.',
        doneWhen: [
          'All tests pass with one command (npm test)',
          'The repo README explains the design and the patterns used',
          'Code is linted and formatted',
          pushed,
        ],
      },
    ],
  },
  {
    id: '03-backend',
    num: '03',
    title: 'Backend',
    camp: 'Stone Bridge',
    altitude: 2000,
    tagline: 'Build real APIs with a real database.',
    topics: [
      'HTTP (methods, status codes, headers)',
      'REST API design',
      'Node.js and a web framework (Express or Fastify)',
      'PostgreSQL (tables, SQL, joins, indexes, migrations)',
      'Authentication (password hashing, JWT or sessions)',
      'Caching (HTTP caching, Redis basics)',
    ],
    projects: [
      {
        name: 'task-manager-api',
        goal: 'A REST API for a task manager. The start of the app that grows until stage 7.',
        doneWhen: [
          'All endpoints work and are listed in the repo README',
          'Tests cover auth and task endpoints',
          'A new developer can run it using only the README',
          pushed,
        ],
      },
    ],
  },
  {
    id: '04-frontend',
    num: '04',
    title: 'Frontend',
    camp: 'Lookout Point',
    altitude: 3100,
    tagline: 'Build user interfaces that talk to your API.',
    topics: [
      'HTML (semantic tags, accessibility basics)',
      'CSS (box model, flexbox, grid, responsive design)',
      'React basics (components, props, state, effects)',
      'Forms (controlled inputs, validation)',
      'Calling APIs (fetch, loading and error states)',
    ],
    projects: [
      {
        name: 'task-manager-web',
        goal: 'A React frontend for task-manager-api.',
        doneWhen: [
          'It works end to end with task-manager-api',
          'The repo README has screenshots and setup steps',
          pushed,
        ],
      },
    ],
    apply: 'Apply: Software Engineer',
  },
  {
    id: '05-devops',
    num: '05',
    title: 'DevOps',
    camp: 'Windy Pass',
    altitude: 4300,
    tagline: 'Run, package and ship your app automatically.',
    topics: [
      'Linux (files, permissions, processes, services)',
      'Networking (IP, DNS, ports, TCP, HTTP, TLS)',
      'Bash scripting',
      'Docker (images, containers, volumes, Docker Compose)',
      'GitHub Actions (CI pipelines)',
    ],
    projects: [
      {
        name: 'task-manager-devops',
        goal: 'Make task-manager easy to run and automatically tested.',
        doneWhen: ['docker compose up starts the whole app', 'The CI pipeline is green', pushed],
      },
    ],
  },
  {
    id: '06-aws',
    num: '06',
    title: 'AWS',
    camp: 'Cloud Camp',
    altitude: 5800,
    tagline: 'Run your app in the cloud, safely and cheaply.',
    topics: [
      'IAM (users, roles, policies, least privilege, MFA)',
      'Billing alerts and budgets',
      'EC2',
      'S3',
      'RDS',
      'VPC (subnets, route tables, security groups)',
      'Lambda',
      'CloudWatch (logs, metrics, alarms)',
      'Terraform (resources, variables, state, modules)',
    ],
    projects: [
      {
        name: 'task-manager-aws-infra',
        goal: 'Deploy task-manager to AWS using Terraform.',
        doneWhen: [
          'terraform apply builds everything and terraform destroy removes it',
          'The app works on AWS',
          'The repo README has an architecture diagram and cost notes',
          pushed,
        ],
      },
    ],
    apply: 'Apply: DevOps / Cloud',
  },
  {
    id: '07-cloud-native-sre',
    num: '07',
    title: 'Cloud Native & SRE',
    camp: 'The Summit',
    altitude: 8000,
    tagline: 'Run your app on Kubernetes and keep it reliable.',
    topics: [
      'Kubernetes (pods, deployments, services, ingress, config, secrets)',
      'Helm',
      'Microservices basics',
      'Prometheus',
      'Grafana',
      'SLIs, SLOs and error budgets',
      'Alerting',
      'Incident response',
      'Postmortems',
      'Load testing (k6 or similar)',
    ],
    projects: [
      {
        name: 'task-manager-k8s',
        goal: 'Run task-manager on Kubernetes with monitoring.',
        doneWhen: [
          'The app runs on a cluster with one Helm command',
          'Dashboard and alerts work',
          pushed,
        ],
      },
      {
        name: 'break it, detect it, fix it',
        goal: 'Practise a real incident on task-manager.',
        doneWhen: [
          'An alert fired for the problem',
          'The postmortem is written and pushed',
          'At least one action from the postmortem is done',
        ],
      },
    ],
    apply: 'Apply: SRE (+ experience)',
  },
  {
    id: '08-ai-engineering',
    num: '08',
    title: 'AI Engineering',
    camp: 'Spirit Peak',
    altitude: 6600,
    tagline: 'Optional side peak: build apps that use large language models.',
    topics: [
      'Python basics',
      'LLM APIs',
      'Prompting',
      'Embeddings',
      'RAG (retrieval-augmented generation)',
      'Agents and tool use',
      'Evaluation',
    ],
    projects: [
      {
        name: 'ai-document-assistant',
        goal: 'Ask questions about your own documents and get answers with sources.',
        doneWhen: [
          'It answers questions with sources',
          'The evaluation results are in the README',
          pushed,
        ],
      },
    ],
    optional: true,
  },
];

// Every tick box gets a stable id, like "03-backend:t:2" or "03-backend:p:0:1"
export const topicId = (stage: Stage, i: number) => `${stage.id}:t:${i}`;
export const projectItemId = (stage: Stage, p: number, i: number) => `${stage.id}:p:${p}:${i}`;

export const allItemIds = (stage: Stage): string[] => [
  ...stage.topics.map((_, i) => topicId(stage, i)),
  ...stage.projects.flatMap((proj, p) => proj.doneWhen.map((_, i) => projectItemId(stage, p, i))),
];
