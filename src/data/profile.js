/**
 * ============================================================================
 *  SINGLE EDITABLE PROFILE DATA FILE — ROHIT BORADE PORTFOLIO
 * ============================================================================
 *  Replace the clearly marked placeholder values below once Rohit's resume
 *  PDF (or details) are ready, then set:
 *    - `isTemplatePreview: false`  (hides the bottom-right reminder pill)
 *    - `resumeAvailable: true`     (enables direct PDF download after you add
 *                                   public/Rohit_Borade_Resume.pdf)
 * ============================================================================
 */

export const profile = {
  isTemplatePreview: true,
  resumeAvailable: false,

  // Personal Identity
  name: 'Rohit Borade',
  firstName: 'Rohit',
  initials: 'RB',
  role: 'RPA Developer',
  company: 'AutomationEdge',
  tagline: 'RPA Developer @ AutomationEdge',
  location: 'Pune, India (Update Location)',
  availability: 'Open to RPA & Intelligent Automation Opportunities',
  email: 'rohit.borade@example.com', // TODO: Replace with real email
  phone: '+91 XXXXX XXXXX', // TODO: Replace with real phone (or leave '' to hide)
  avatarUrl: '/myImage.jpeg',
  resumeUrl: '/Rohit_Borade_Resume.pdf',

  socials: {
    linkedin: 'https://linkedin.com/in/your-profile', // TODO: Replace
    github: 'https://github.com/your-username', // TODO: Replace
    email: 'mailto:rohit.borade@example.com', // TODO: Replace
  },

  heroBio:
    'I architect, develop, and orchestrate resilient end-to-end RPA workflows in AutomationEdge — combining Java, Spring Boot APIs, databases, enterprise ERPs, and legacy UIs to convert repetitive operations into observable, zero-touch pipelines.',

  // Interactive Hero Pipeline Blueprints (Switchable inside Process Studio Card)
  heroWorkflows: [
    {
      id: 'invoice',
      label: 'AP Invoice',
      title: 'process_studio // invoice_to_erp.psw',
      nodes: [
        {
          id: 'trigger',
          name: 'Email & Webhook Trigger',
          tool: 'AutomationEdge Mail / REST',
          detail: 'Monitors shared inbox & webhook payloads, queueing incoming invoices.',
          durationMs: 600,
          log: 'Ingested 48 invoices from AP mailbox & webhook queue.',
          icon: 'Mail',
        },
        {
          id: 'extract',
          name: 'OCR & Field Extraction',
          tool: 'Document AI / Regex',
          detail: 'Extracts PDF tables, line items, GST/tax amounts, and vendor codes.',
          durationMs: 780,
          log: 'Parsed structured JSON fields (avg. confidence 98.4%).',
          icon: 'FileSearch',
        },
        {
          id: 'validate',
          name: 'Business Rules Engine',
          tool: 'Process Studio JS / SQL',
          detail: 'Validates PO numbers, flags duplicates, and routes exceptions cleanly.',
          durationMs: 650,
          log: '46 records passed rules; 2 queued for human-in-the-loop.',
          icon: 'ShieldCheck',
        },
        {
          id: 'execute',
          name: 'ERP / SAP Entry Bot',
          tool: 'API-First / Web GUI',
          detail: 'Posts approved vouchers with idempotency keys & exponential retries.',
          durationMs: 820,
          log: 'Posted 46 vouchers via REST API with 0 failures.',
          icon: 'Workflow',
        },
        {
          id: 'notify',
          name: 'Audit Trail & SLA Report',
          tool: 'Control Center / SMTP',
          detail: 'Persists execution telemetry and emails daily reconciliation digest.',
          durationMs: 520,
          log: 'Published SLA summary report to Finance Operations.',
          icon: 'BellRing',
        },
      ],
    },
    {
      id: 'itsm',
      label: 'ITSM Triage',
      title: 'process_studio // alert_self_heal.psw',
      nodes: [
        {
          id: 'alert',
          name: 'Monitoring Alert Webhook',
          tool: 'REST Listener / ITSM',
          detail: 'Receives P1/P2 infrastructure alerts and enriches CMDB host metadata.',
          durationMs: 550,
          log: 'Captured alert INC-4821 for payment-worker-02.',
          icon: 'Zap',
        },
        {
          id: 'classify',
          name: 'Severity & Dedup Gate',
          tool: 'JavaScript / SQL Lookup',
          detail: 'Suppresses flapping alerts and matches approved remediation runbook.',
          durationMs: 620,
          log: 'Matched Runbook RB-14 (safe service recycle eligible).',
          icon: 'ShieldCheck',
        },
        {
          id: 'diag',
          name: 'Automated Health Check',
          tool: 'PowerShell / SSH Step',
          detail: 'Checks CPU, disk saturation, and dependency endpoint latency.',
          durationMs: 740,
          log: 'Confirmed stalled worker thread; disk & DB healthy.',
          icon: 'Terminal',
        },
        {
          id: 'heal',
          name: 'Runbook Remediation',
          tool: 'AE Agent Execution',
          detail: 'Restarts target service gracefully and verifies HTTP 200 recovery.',
          durationMs: 800,
          log: 'Service recovered in 4.1s — health check HTTP 200 OK.',
          icon: 'Workflow',
        },
        {
          id: 'update',
          name: 'Ticket & On-Call Sync',
          tool: 'ServiceNow API / SMTP',
          detail: 'Attaches diagnostic logs, resolves ticket, and notifies channel.',
          durationMs: 500,
          log: 'Resolved INC-4821 with full execution audit log.',
          icon: 'BellRing',
        },
      ],
    },
    {
      id: 'onboarding',
      label: 'HR Access',
      title: 'process_studio // employee_day1.psw',
      nodes: [
        {
          id: 'hr-event',
          name: 'HRIS Onboarding Event',
          tool: 'Webhook / ITSM Queue',
          detail: 'Pulls approved new-hire profile, department, and start-date payload.',
          durationMs: 580,
          log: 'Picked up 6 approved onboarding requests for Monday batch.',
          icon: 'Mail',
        },
        {
          id: 'policy',
          name: 'Role & Access Matrix',
          tool: 'SQL Policy Table / JS',
          detail: 'Resolves least-privilege groups, software licenses, and manager checks.',
          durationMs: 640,
          log: 'Mapped RBAC entitlements for 6 profiles across 4 teams.',
          icon: 'ShieldCheck',
        },
        {
          id: 'ad',
          name: 'AD & SSO Provisioning',
          tool: 'LDAP / Identity API',
          detail: 'Creates directory accounts, assigns MFA policies, and enables SSO.',
          durationMs: 760,
          log: 'Provisioned 6 directory accounts & SSO group memberships.',
          icon: 'UserCheck',
        },
        {
          id: 'apps',
          name: 'License & Mailbox Setup',
          tool: 'Graph API / SaaS Connectors',
          detail: 'Assigns email mailbox, collaboration channels, and core SaaS seats.',
          durationMs: 780,
          log: 'Allocated mailboxes & workspace licenses with 0 conflicts.',
          icon: 'Workflow',
        },
        {
          id: 'welcome',
          name: 'Manager Digest & Close',
          tool: 'Control Center / SMTP',
          detail: 'Dispatches Day-1 checklist to hiring manager and closes HR ticket.',
          durationMs: 520,
          log: 'Dispatched welcome packets & closed 6 onboarding tickets.',
          icon: 'BellRing',
        },
      ],
    },
  ],

  // Ecosystem Marquee Strip
  ecosystem: [
    'AutomationEdge Process Studio',
    'AE Server & Control Center',
    'REST & SOAP APIs',
    'Java & Spring Boot',
    'OCR & Document AI',
    'SQL & Data Reconciliation',
    'Python & JavaScript',
    'Selenium & Web GUI',
    'Active Directory & SSO',
    'ITSM & ServiceNow',
    'SAP / ERP Workflows',
    'Exception & Retry Queues',
    'Audit Logs & Governance',
  ],

  // Impact Metrics (TODO: Replace with Rohit's real numbers from his resume)
  metrics: [
    {
      value: 25,
      decimals: 0,
      suffix: '+',
      label: 'Bots & Workflows',
      note: 'Sample metric — update from resume',
      icon: 'Bot',
    },
    {
      value: 1500,
      decimals: 0,
      suffix: '+',
      label: 'Hours Saved / Year',
      note: 'Sample metric — update from resume',
      icon: 'Clock',
    },
    {
      value: 99.2,
      decimals: 1,
      suffix: '%',
      label: 'Bot Success Rate',
      note: 'Sample metric — update from resume',
      icon: 'ShieldCheck',
    },
    {
      value: 12,
      decimals: 0,
      suffix: '+',
      label: 'API & App Integrations',
      note: 'Sample metric — update from resume',
      icon: 'PlugZap',
    },
  ],

  // About Section
  aboutParagraphs: [
    'I am an AutomationEdge RPA Developer focused on transforming slow, error-prone business processes into resilient, observable digital workflows. From initial process discovery and PDD/SDD documentation to Process Studio development, exception handling, and production hypercare, I own the full automation lifecycle.',
    'Beyond screen scraping, I prefer API-first and database-backed automations that scale cleanly under heavy enterprise loads — pairing AutomationEdge with Java, Spring Boot microservices, REST/SOAP APIs, SQL databases, Python/JavaScript scripting, and structured logging so every bot is easy to monitor and maintain.',
  ],

  aboutHighlights: [
    {
      icon: 'Cpu',
      title: 'AutomationEdge Specialist',
      desc: 'Process Studio workflows, Control Center scheduling, and agent orchestration.',
    },
    {
      icon: 'PlugZap',
      title: 'Java, Spring Boot & APIs',
      desc: 'Custom Spring Boot REST services, webhook handlers, JSON/XML transforms, and SQL batch ops.',
    },
    {
      icon: 'ShieldCheck',
      title: 'Resilient Error Handling',
      desc: 'Retry queues, dead-letter alerts, idempotent bots, and full audit trails.',
    },
    {
      icon: 'Gauge',
      title: 'Measurable ROI Focus',
      desc: 'Tracking AHT reduction, accuracy gains, and SLA compliance post go-live.',
    },
  ],

  quickFacts: [
    { label: 'Role', value: 'RPA Developer' },
    { label: 'Primary Platform', value: 'AutomationEdge' },
    { label: 'Backend Stack', value: 'Java & Spring Boot' },
    { label: 'Experience', value: '[Update Years]' },
    { label: 'Location', value: 'Pune, India [Update]' },
    { label: 'Work Mode', value: 'On-site / Hybrid / Remote [Update]' },
  ],

  // End-to-End RPA Delivery Lifecycle
  lifecycle: [
    {
      step: '01',
      title: 'Discover & Map',
      desc: 'Audit manual workflows, quantify ROI, identify exceptions, and draft clear PDD/SDD specifications.',
      artifact: 'Output: PDD · ROI Estimate',
      icon: 'Compass',
    },
    {
      step: '02',
      title: 'Architect & Build',
      desc: 'Design modular Process Studio workflows favoring API/DB integrations over brittle UI selectors.',
      artifact: 'Output: .psw Workflows · Config',
      icon: 'Workflow',
    },
    {
      step: '03',
      title: 'Harden & Test',
      desc: 'Add retry queues, credential vaulting, idempotency checks, and run thorough UAT edge-case suites.',
      artifact: 'Output: SDD · UAT Sign-off',
      icon: 'ShieldCheck',
    },
    {
      step: '04',
      title: 'Deploy & Orchestrate',
      desc: 'Schedule unattended bots on AutomationEdge Server with role-based access and agent load balancing.',
      artifact: 'Output: Live Agent Schedules',
      icon: 'Rocket',
    },
    {
      step: '05',
      title: 'Monitor & Optimize',
      desc: 'Track SLA metrics, alert on anomalies proactively, and continuously cut runtime & maintenance effort.',
      artifact: 'Output: SLA Reports · Hypercare',
      icon: 'Activity',
    },
  ],

  // Skills Matrix (Filterable by Category)
  skillCategories: ['All', 'AutomationEdge', 'Backend & APIs', 'Databases & Tools'],
  skills: [
    {
      name: 'AutomationEdge Process Studio',
      category: 'AutomationEdge',
      level: 95,
      desc: 'Workflows, sub-processes, loops, error hops, and reusable plugin templates.',
    },
    {
      name: 'AE Server & Control Center',
      category: 'AutomationEdge',
      level: 90,
      desc: 'Bot scheduling, agent management, queues, credentials vault, and monitoring.',
    },
    {
      name: 'Web & Desktop GUI Automation',
      category: 'AutomationEdge',
      level: 92,
      desc: 'Dynamic XPath/CSS selectors, Selenium steps, Citrix/legacy app handling.',
    },
    {
      name: 'Excel, PDF & Email Automation',
      category: 'AutomationEdge',
      level: 93,
      desc: 'Workbook processing, Regex/OCR parsing, IMAP/SMTP & Outlook routing.',
    },
    {
      name: 'Java',
      category: 'Backend & APIs',
      level: 88,
      desc: 'Core Java, OOP, collections, exception handling, JDBC, and custom automation helpers.',
    },
    {
      name: 'Spring Boot',
      category: 'Backend & APIs',
      level: 85,
      desc: 'RESTful APIs, webhook services, Spring Data JPA, validation, and backend integrations.',
    },
    {
      name: 'REST / SOAP API Integration',
      category: 'Backend & APIs',
      level: 90,
      desc: 'Auth flows (OAuth2/API Keys), JSON/XML parsing, pagination, and webhooks.',
    },
    {
      name: 'JavaScript / Node.js',
      category: 'Backend & APIs',
      level: 85,
      desc: 'Modified JavaScript steps, data transformation, custom validation logic.',
    },
    {
      name: 'Python Automation',
      category: 'Backend & APIs',
      level: 82,
      desc: 'Helper scripts for document parsing, pandas transforms, and file ops.',
    },
    {
      name: 'SQL & Relational DBs',
      category: 'Databases & Tools',
      level: 88,
      desc: 'Complex queries, stored procedures, reconciliation tables, MySQL/MSSQL/Oracle.',
    },
    {
      name: 'Git, Postman & Agile',
      category: 'Databases & Tools',
      level: 86,
      desc: 'API testing, version control, PDD/SDD specs, UAT support, and sprint delivery.',
    },
  ],

  // Experience Timeline (TODO: Replace with Rohit's actual job history from resume)
  experience: [
    {
      role: 'RPA Developer (AutomationEdge)',
      company: 'AutomationEdge — [Update Team / Client]',
      period: '[Month Year] – Present',
      location: '[City, India]',
      bullets: [
        'TODO: Replace with Rohit’s real key responsibility or automation impact from his resume.',
        'Designed and deployed production Process Studio workflows integrating REST APIs, SQL databases, and enterprise web portals.',
        'Implemented structured exception handling, retry logic, and automated email/dashboard alerting to maintain high SLA compliance.',
        'Partnered with business analysts to author PDD/SDD specs, conduct UAT, and support post-production hypercare.',
      ],
      tags: ['AutomationEdge', 'Process Studio', 'Java', 'Spring Boot', 'REST APIs', 'SQL'],
    },
    {
      role: '[Previous Role / Internship]',
      company: '[Company Name — Update from Resume]',
      period: '[Month Year] – [Month Year]',
      location: '[City, India]',
      bullets: [
        'TODO: Add Rohit’s previous role, internship, or academic project experience from his resume.',
        'Built helper scripts and data-processing pipelines to streamline recurring reporting and validation tasks.',
      ],
      tags: ['Python', 'SQL', 'Git', 'Documentation'],
    },
  ],

  // Featured Automation Case Studies (TODO: Replace with Rohit's actual projects)
  projectCategories: ['All', 'Finance & ERP', 'IT Operations', 'HR & Service Desk'],
  projects: [
    {
      id: 'invoice-processing',
      title: 'Automated Invoice Processing Bot',
      category: 'Finance & ERP',
      icon: 'FileSpreadsheet',
      summary:
        'Sample template case study — End-to-end AP automation extracting invoice PDFs, validating POs against SQL/ERP records, and posting approved entries.',
      impact: 'Sample: ~80% faster cycle time',
      problem:
        'Finance teams manually reviewed hundreds of vendor invoice PDFs daily, leading to keying errors, delayed approvals, and missed early-payment discounts.',
      solution:
        'Built a modular AutomationEdge workflow combining mailbox polling, OCR/Regex field extraction, PO reconciliation via SQL queries, exception queues for mismatches, and API-based ERP posting.',
      workflowSteps: ['Inbox Poll', 'PDF / OCR Parse', 'PO Validation', 'ERP API Post', 'Audit Report'],
      tools: ['AutomationEdge', 'OCR / Regex', 'SQL', 'REST API', 'SMTP Alerts'],
      highlights: [
        'Replace with Rohit’s real project title, tools, and verified metrics.',
        'Idempotency checks prevent duplicate invoice posting on retries.',
        'Generates daily reconciliation summary for operations managers.',
      ],
    },
    {
      id: 'user-provisioning',
      title: 'Employee Onboarding & Access Bot',
      category: 'HR & Service Desk',
      icon: 'UserCheck',
      summary:
        'Sample template case study — Orchestrates ticket triggers to provision accounts, assign role-based permissions, and send welcome credentials.',
      impact: 'Sample: Zero-touch Day-1 setup',
      problem:
        'New-hire provisioning spanned multiple HR, IT, and directory portals with inconsistent turnaround times across departments.',
      solution:
        'Automated ITSM ticket intake, Active Directory / SSO group mapping, mailbox setup, and SLA notification updates inside AutomationEdge Process Studio.',
      workflowSteps: ['ITSM Trigger', 'Role Mapping', 'AD / SSO Create', 'License Assign', 'Ticket Close'],
      tools: ['AutomationEdge', 'ITSM API', 'Active Directory', 'JavaScript', 'Control Center'],
      highlights: [
        'Replace with Rohit’s real onboarding / ITSM project details.',
        'Dynamic approval checks before elevated privilege assignment.',
        'Full audit log persisted for security & compliance reviews.',
      ],
    },
    {
      id: 'it-alert-triage',
      title: 'Incident Triage & Self-Healing Bot',
      category: 'IT Operations',
      icon: 'Terminal',
      summary:
        'Sample template case study — Monitors incoming alerts, runs diagnostic health checks, restarts safe services, and escalates actionable tickets.',
      impact: 'Sample: Faster MTTR on L1 alerts',
      problem:
        'L1 support engineers spent shift hours executing repetitive diagnostic checks and service restarts for recurring infrastructure alerts.',
      solution:
        'Created an event-driven bot triggered via webhook that validates alert severity, executes runbook diagnostics, updates ticket state, and notifies on-call channels when human review is needed.',
      workflowSteps: ['Alert Webhook', 'Severity Gate', 'Runbook Check', 'Auto-Remediate', 'Slack / Email'],
      tools: ['AutomationEdge', 'Webhooks', 'PowerShell / Python', 'ServiceNow', 'JSON'],
      highlights: [
        'Replace with Rohit’s real IT Ops / monitoring workflow details.',
        'Safeguard thresholds prevent cascading restarts.',
        'Structured JSON logs feed post-incident dashboards.',
      ],
    },
    {
      id: 'bank-reconciliation',
      title: 'Daily Reconciliation & MIS Reporter',
      category: 'Finance & ERP',
      icon: 'Database',
      summary:
        'Sample template case study — Consolidates multi-source CSV/Excel extracts, reconciles ledger discrepancies, and distributes executive summaries.',
      impact: 'Sample: Daily SLA met by 8:30 AM',
      problem:
        'Analysts merged exports from multiple systems each morning, spending hours locating mismatched entries and formatting stakeholder spreadsheets.',
      solution:
        'Scheduled an unattended AutomationEdge workflow to pull SFTP/API extracts, normalize formats via JavaScript/SQL, reconcile totals, and email discrepancy reports.',
      workflowSteps: ['SFTP Pull', 'Normalize Data', 'SQL Reconcile', 'Excel Format', 'MIS Dispatch'],
      tools: ['AutomationEdge', 'SFTP', 'Excel Steps', 'SQL', 'Scheduler'],
      highlights: [
        'Replace with Rohit’s real reporting / reconciliation case study.',
        'Automated validation stops dispatch if source extracts are incomplete.',
        'Cut manual spreadsheet wrangling down to exception review only.',
      ],
    },
  ],

  // Certifications (TODO: Replace with Rohit's real certifications)
  certifications: [
    {
      title: 'AutomationEdge Certified RPA Developer',
      issuer: 'AutomationEdge',
      year: '[Year — Update from Resume]',
      credential: 'Credential ID: [Add ID if available]',
    },
    {
      title: '[Additional Certification / Course]',
      issuer: '[Issuer — Update from Resume]',
      year: '[Year — Update]',
      credential: 'SQL / Python / Cloud / RPA',
    },
  ],

  // Education (TODO: Replace with Rohit's real education details)
  education: [
    {
      degree: '[Degree — e.g., B.E. / B.Tech / MCA in Computer Science]',
      institution: '[University / College Name — Update from Resume]',
      period: '[Start Year] – [End Year]',
      score: '[CGPA / Percentage — Optional]',
    },
  ],
};
