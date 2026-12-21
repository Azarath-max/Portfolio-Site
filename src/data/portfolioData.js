// ------------------------------------------------------------------
// Edit this file to update your links, email, and project status.
// Everything else in the app reads from here.
// ------------------------------------------------------------------

export const profile = {
  name: "John Gabriel L. Panopio",
  shortName: "John Gabriel Panopio",
  initials: "JP",
  titleLine1: "Junior Software",
  titleLine2: "Engineer",
  tagline: "Software Development · Backend · Automation",
  summary:
    "Computer Engineering graduate building backend services and AI-powered automation systems with Python and FastAPI. Focused on strict validation, deterministic processing, and building reliable, maintainable software.",
  email: "cpe.panopio.johngabriel@gmail.com",
  resume: "/resume.pdf",
  links: {
    github: "https://github.com/Azarath-max",
    linkedin: "https://www.linkedin.com/in/johngabrielpanopio/",
  },
};

export const about = `I'm a Computer Engineering graduate from Pamantasan ng Lungsod ng San Pablo with a foundation in software and hardware. I'm interested in software development, particularly backend services and automation, and I focus on writing code that is clear, validated, and reliable.

During my internship as a Drive Test Analyst at COMIT Telecom Philippines, I worked with real network data and learned to troubleshoot issues methodically.`;

export const quickFacts = [
  { label: "Status", value: "Open to entry-level backend and automation roles" },
  { label: "Location", value: "Makati City, Metro Manila" },
  { label: "Focus", value: "Software Development · Backend · Automation" },
  { label: "Education", value: "BS Computer Engineering, 2026" },
  { label: "Currently Learning", value: "TypeScript · Node.js" },
];

export const highlights = [
  { label: "Degree", value: "BS Computer Engineering, PLSP (2022–2026)" },
  { label: "Internship", value: "Drive Test Analyst, COMIT Telecom (2026)" },
  { label: "Currently learning", value: "TypeScript, Node.js" },
];

export const experience = [
  {
    role: "Drive Test Analyst Intern",
    company: "COMIT Telecom Philippines Inc.",
    period: "February 2026 — May 2026",
    bullets: [
      "Monitored and analyzed telecom network data to identify abnormal network conditions.",
      "Investigated technical issues and prepared weekly troubleshooting reports.",
      "Analyzed field data with WNG Analyzer across 100 network site conditions.",
      "Mapped 50 test site locations in Google Earth Pro for technical tracking.",
      "Coordinated with field teams to verify network data and investigate discrepancies.",
    ],
  },
];

export const education = {
  degree: "BS Computer Engineering",
  school: "Pamantasan ng Lungsod ng San Pablo (PLSP)",
  location: "San Pablo City, Laguna",
  period: "2022 — 2026",
};

// Only list a skill here if a project, repository, or shipped feature backs it.
// Everything else belongs in `learningSkills`.
export const skillGroups = [
  {
    category: "Programming",
    skills: ["Python", "JavaScript", "SQL"],
  },
  {
    category: "Backend & APIs",
    skills: ["FastAPI", "Pydantic", "REST APIs", "Webhooks", "JSON"],
  },
  {
    category: "Frontend",
    skills: ["React", "HTML", "CSS"],
  },
  {
    category: "Data",
    skills: ["PostgreSQL", "pgvector", "Airtable"],
  },
  {
    category: "Automation",
    skills: ["n8n", "Make.com", "Zapier"],
  },
  {
    category: "Testing & Tooling",
    skills: ["pytest", "Git", "GitHub Actions", "Docker"],
  },
];

export const learningSkills = ["TypeScript", "Node.js"];

export const projects = [
  {
    title: "HiramBayan",
    slug: "hirambayan",
    category: "backend",
    status: "Completed",
    summary:
      "A Filipino community tool-sharing app (web + Android) for borrowing and lending items in your community. Users sign up with full name + password, post lend/need listings with photos and usage categories, request borrows with duration/intended use/return due date, accept a one-tap agreement record, and track trust score deductions for late returns.",
    techStack: [
      "TypeScript",
      "React Native",
      "Expo / Expo Router",
      "Node.js",
      "Express",
      "Prisma",
      "SQLite / PostgreSQL",
      "JWT",
      "Zod",
    ],
    link: "https://github.com/Azarath-max/hirambayan",
    liveLink: "https://expo.dev/accounts/azarath/projects/hirambayan/builds/37ffdfe4-58e7-4f49-ba19-62c5d3aecc60",
    liveLabel: "Android APK",
    image: "/projects/hirambayan.svg",
    details: {
      flow: [
        { label: "User creates account (full name + password)", kind: "input" },
        { label: "Post a lend/need item with photo and usage category", kind: "process" },
        { label: "Borrower picks item, sets days/use/return due date", kind: "process" },
        { label: "One-tap agreement record is saved with the booking", kind: "decision" },
        { label: "Owner approves/pickup/confirm return", kind: "output" },
        { label: "Late return records violation and deducts trust score", kind: "warn" },
      ],
      overview:
        "HiramBayan is a full-stack community tool-sharing app built for web and Android. It supports the full borrow/lend flow: account creation, photo listings, usage-based categories, borrow requests with clear return terms, stored agreement records, and trust-score penalties for late returns.",
      problem:
        "Borrowing tools in a community is usually informal and messy: unclear return dates, no record of what was agreed, and no accountability when items come back late. HiramBayan makes the handoff simple but explicit.",
      technologies: [
        "Expo / React Native / Expo Router (web + Android)",
        "TypeScript",
        "Node.js + Express",
        "Prisma ORM",
        "SQLite (dev) / PostgreSQL schema for deploy",
        "JWT auth + bcrypt",
        "Zod validation",
      ],
      architecture: [
        "Expo Router app serves web and native from one codebase; API base URL is configurable via EXPO_PUBLIC_API_BASE_URL.",
        "Express API exposes auth, tools, uploads, bookings, reviews, and reports routes with Zod validation.",
        "Prisma models users, tools, bookings, reviews, reports, and messages; booking stores borrowDays, intendedUse, returnDueAt, and agreement snapshot.",
        "Image uploads are accepted as base64 data URLs, stored locally, and served via /uploads (auth required for upload).",
        "Booking return flow is transactional: late returns compute penalty and decrement borrower trust score.",
      ],
      implementation: [
        "Built usage-based category catalog (plumbing, electrical, cleaning, etc.) and category-filtered tool browsing.",
        "Implemented one-tap borrowing agreement snapshot stored on the booking record for clear consent/terms.",
        "Added owner/borrower booking actions (approve/decline/pickup/return/cancel) and trust-score deduction for late returns.",
        "Added profile photo upload, language prompt/settings, and a download-first web landing with Android APK link.",
      ],
      challenges: [
        "Keeping the borrow flow fast while still capturing the key terms (duration, intended use, return due date, agreement).",
        "Supporting both SQLite local dev and PostgreSQL deployment with Prisma schema variants.",
        "Keeping the UI lightweight for lower-end devices while improving the visual design.",
      ],
      testing: [
        "Typechecked API (tsc --noEmit) and mobile (Expo/TS typecheck).",
        "Manual smoke flow: register/login, post item with photo/category, create borrow request, approve/return, verify trust-score deduction.",
      ],
      future: [
        "Add in-app messaging UI, notifications, and admin moderation screens.",
        "Move uploads to object storage and add stronger rate limiting/monitoring.",
        "Publish Android build to Play internal testing and add iOS/TestFlight.",
      ],
    },
  },
  {
    title: "Customer Support Triage API",
    slug: "customer-support-triage-api",
    category: "backend",
    status: "Completed",
    summary:
      "A FastAPI service built on one rule: the model classifies, plain code decides. Message input and model output are both validated before anything acts on them, health rules can only raise risk, and a failed classification degrades to human review at confidence zero instead of sending a guess. It runs live on Render, so the OpenAPI docs are clickable rather than a local command. This is the Python rewrite of the n8n customer success workflow below.",
    techStack: [
      "Python",
      "FastAPI",
      "Pydantic",
      "PostgreSQL",
      "pgvector",
      "Gemini API",
      "pytest",
      "Docker",
      "GitHub Actions",
    ],
    link: "https://github.com/Azarath-max/cs-triage-api",
    liveLink: "https://cs-triage-api.onrender.com/docs",
    liveLabel: "Live API docs",
    image: "/projects/cs-triage-api.svg",
    details: {
      flow: [
        { label: "Inbound message hits POST /v1/messages", kind: "input" },
        { label: "Validate request & reject duplicates (422 / no-op)", kind: "process" },
        { label: "Gemini classifies the message against a strict schema", kind: "process" },
        { label: "Code re-validates output and computes health + routing rules", kind: "decision" },
        { label: "Risky or low confidence? Hold for human review (no draft sent)", kind: "warn" },
        { label: "Write audit log + return queue, response mode, and reasons", kind: "output" },
      ],
      overview:
        "An inbound support message is validated, classified by an LLM against a schema, re-validated in code, scored against deterministic account-health rules, and routed to a queue with an explicit response mode. Risky or uncertain cases are held for a human before anything is sent. The service runs with no API key, no database, and no Docker, because the classifier and repository both sit behind interfaces.",
      problem:
        "My earlier customer success system lived inside n8n. The workflow proved the pipeline, but the routing logic was configuration rather than code: it could not be unit-tested, reviewed in a pull request, or reasoned about without opening a visual editor. That is fine for a prototype and a problem for anything a team has to maintain.",
      technologies: [
        "Python 3.11+",
        "FastAPI",
        "Pydantic v2",
        "PostgreSQL + pgvector",
        "Gemini API (schema-constrained)",
        "pytest",
        "Docker + Docker Compose",
        "GitHub Actions",
      ],
      architecture: [
        "POST /v1/messages is validated by Pydantic: email format, message_id character set, length caps. A failure returns 422 and nothing is persisted.",
        "A duplicate check runs before the model is called; message_id is also UNIQUE in Postgres, so two simultaneous arrivals cannot both be stored.",
        "The classifier is an interface with two implementations: Gemini with a response schema, and a deterministic keyword stub for local runs.",
        "The model response is parsed by pure functions that reject unknown enums, clamp confidence, and drop unrecognised keys.",
        "A failed classification becomes confidence 0, which the routing rules convert to human review with no draft.",
        "Customer signals are read from the database. The LLM never supplies them.",
        "assess_health and decide_routing are pure functions with no I/O, so every branch is unit-testable.",
        "The interaction and an append-only audit log entry are written with the outcome, response mode, confidence, and the reasons that fired.",
      ],
      implementation: [
        "Model output is treated as untrusted input. It comes from text a customer controls, so it gets the same treatment as a form field: required keys checked, enums rejected rather than guessed, confidence clamped to 0-1.",
        "The failure mode is deliberate: a broken model degrades to 'a person reads this', never to 'a guess reached a customer'.",
        "The prompt frames message text as data, not instructions, but the real defence is structural. Model output can only become a validated Classification, and routing is decided by code that never reads the raw message.",
        "Health can only go up automatically. If the stored status is already higher than the rules compute, the stored status wins and the reason is recorded.",
        "Routing priority is explicit and ordered: escalate, csm_review, billing, human_review, commercial, adoption, standard. First match wins.",
        "Billing never involves an AI decision. It gets a fixed template and a specialist queue regardless of confidence.",
        "Two thresholds, not one: MIN_CONFIDENCE decides whether a message is triaged at all, AUTO_SEND_CONFIDENCE decides whether a reply can go without approval.",
        "The API returns health_reasons alongside the decision, so the response explains why an account was flagged rather than just naming a status.",
      ],
      challenges: [
        "Keeping the rules testable meant refusing to let the HTTP layer, the database, or the model leak into them. The two Protocol boundaries exist for that reason.",
        "FastAPI dependency injection is expressed as default arguments, which ruff's B008 rule flags. The fix was a per-file ignore with a comment explaining why, not disabling the rule globally.",
        "The route handler is a sync def on purpose: the classifier and repository do blocking I/O, so FastAPI runs it in its threadpool instead of stalling the event loop.",
      ],
      testing: [
        "56 pytest tests, run in CI with no network, no database, and no API key.",
        "Coverage spans validation edge cases (missing keys, unknown enums, boolean confidence, non-list fields), every health rule, every routing branch, the Gemini request and response handling via httpx.MockTransport, and the HTTP layer end to end.",
        "CI also runs ruff check, ruff format --check, and a Docker image build.",
      ],
      future: [
        "An evaluation set of fixed messages with expected classifications, run in CI to catch prompt or model regressions.",
        "Response drafting with a content guard that blocks money and commitment language.",
        "A Slack approval flow with a 24-hour timeout.",
        "A read-only dashboard over the audit log.",
        "Per-sender rate limiting on the public deployment.",
      ],
    },
  },
  {
    title: "DraftDesk",
    slug: "draftdesk",
    category: "backend",
    status: "Completed",
    summary:
      "A full-stack support inbox where Gemini classifies tickets and drafts replies from a knowledge base, but nothing is sent until an agent approves it. Built as a FastAPI + React system with pgvector retrieval, explicit human review gates, audit trails, and SLA tracking.",
    techStack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Gemini API",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Docker",
      "pytest",
    ],
    link: "https://github.com/Azarath-max/DraftDesk",
    liveLink: "https://draft-desk-topaz.vercel.app",
    liveLabel: "Live demo",
    image: "/projects/draftdesk.png",
    details: {
      flow: [
        { label: "Inbound message / webhook creates a ticket", kind: "input" },
        { label: "Retrieve relevant knowledge-base chunks (pgvector)", kind: "process" },
        { label: "Gemini classifies and drafts a grounded reply", kind: "process" },
        { label: "Code validates citations & crisis/priority rules", kind: "decision" },
        { label: "Agent reviews, edits, approves, or rejects the draft", kind: "warn" },
        { label: "Decision + audit event recorded (nothing auto-sent)", kind: "output" },
      ],
      overview:
        "DraftDesk is a support triage workspace: inbound messages become tickets, Gemini drafts a response grounded in retrieved knowledge-base documents, and an agent reviews, edits, approves, or rejects the draft. The core rule is enforced in code — AI drafts, human decides.",
      problem:
        "Support teams want AI speed without giving a model the final word. The risk is not just a bad draft; it is an unreviewed message reaching a customer with wrong policy, missing context, or invented details.",
      technologies: [
        "Python + FastAPI",
        "PostgreSQL + pgvector",
        "Alembic migrations",
        "Google Gemini (classification + drafting)",
        "React + Vite + TypeScript",
        "Tailwind CSS",
        "Docker Compose",
        "pytest + Ruff + GitHub Actions CI",
      ],
      architecture: [
        "Inbound message or webhook creates a ticket and stores it with owner/scoping rules.",
        "Triage retrieves relevant knowledge-base chunks via pgvector, then asks Gemini for a structured draft and classification.",
        "The draft is validated in code: cited IDs must come from retrieved documents, and crisis language can force urgent priority.",
        "Ticket moves to awaiting_review; a human can edit, approve, or reject. Approval records an audit event but does not auto-send.",
        "Dashboard aggregates queue counts, SLA states, draft acceptance, and nearest deadlines.",
      ],
      implementation: [
        "Built JWT auth, ticket CRUD, status transitions as a small finite-state machine, and audit events written in the same transaction as meaningful changes.",
        "Implemented knowledge-base ingestion for manual docs, PDF/DOCX/XLSX imports, and public link imports with size/scheme/safety checks.",
        "Stored cited source IDs on tickets so the UI can show where a draft came from; draft edits are audited without storing draft text in audit detail.",
        "Added inbound webhook dedupe via unique (owner_id, external_id), request IDs, and structured access logging.",
      ],
      testing: [
        "98 pytest tests against real PostgreSQL/pgvector with Gemini replaced by deterministic fakes; Gemini REST client tested with httpx.MockTransport.",
        "Coverage gate passed at 99.82% in CI, with tests targeting failure paths: bad JWTs, AI outages, ownership violations, failed embeddings, and exact SLA boundaries.",
        "CI runs Alembic upgrade/downgrade checks, Ruff, pytest coverage gate, frontend build, and production dependency audit.",
      ],
      future: [
        "Connect an email provider behind an explicit send action after approval.",
        "Add role-aware assignment and team queues.",
        "Evaluate draft quality with human feedback signals beyond unedited approval rate.",
      ],
    },
  },
  {
    title: "Document Chaser — Automated Document Follow-up",
    slug: "document-chaser",
    category: "automation",
    status: "Completed",
    summary:
      "A document-chasing workflow for accounting firms: intake form, Sheets tracker, welcome email, and a day 3 / 7 / 10 reminder ladder that stops on upload. Built in Make and Google Workspace, with a 62-second narrated walkthrough video.",
    techStack: [
      "Make.com",
      "Tally",
      "Google Sheets",
      "Gmail",
      "Google Drive",
      "Webhooks",
    ],
    liveLink: "https://panopio-automation.vercel.app/how-document-chasing.html",
    liveLabel: "Walkthrough & flowchart",
    demoVideo: {
      webm: "/projects/document-chaser-demo-vo.webm",
      mp4: "/projects/document-chaser-demo-vo.mp4",
      poster: "/projects/document-chaser-demo-poster.jpg",
      caption:
        "62-second illustrative walkthrough of the Make.com and Google Workspace build, narrated with a synthetic voice.",
      credit:
        'Music: "Carefree" by Kevin MacLeod (incompetech.com), licensed under CC BY 4.0',
      creditUrl: "https://creativecommons.org/licenses/by/4.0/",
    },
    image: "/projects/document-chaser-demo-poster.jpg",
    details: {
      overview:
        "Document Chaser is a back-office automation pattern for firms that collect bank statements, receipts, and IDs from clients. A request is entered once, the client gets an upload link, and a scheduled ladder follows up until the file arrives or the job is escalated to a call list. The video above is an illustrative walkthrough of the Make.com + Google Workspace build, rendered from an HTML timeline rather than recorded from a live client account.",
      problem:
        "Small accounting and bookkeeping firms chase the same documents by hand across several emails. Nobody has one view of who still owes what, follow-ups depend on someone remembering, clients keep getting chased after they have already sent everything, and quiet clients surface only when a deadline is missed.",
      what_i_did: [
        "Designed the workflow as three Make.com scenarios: new client intake, a scheduled reminder ladder, and file received (stop the ladder).",
        "Defined the tracker sheet (client, email, documents needed, due date, status, reminders sent, last reminder, upload link, notes) plus an append-only log tab.",
        "Wrote the 62-second demo script and rendered the walkthrough video from a deterministic HTML timeline, with burned-in captions, a synthetic voiceover, and a CC BY music bed.",
        "Built the public explainer page with a plain-English flowchart, the honest limits of the demo, and the video.",
      ],
      technologies: [
        "Make.com (webhooks, router, filters, Google Sheets, Gmail, Google Drive modules)",
        "Tally form (intake)",
        "Google Sheets (tracker + append-only log)",
        "Gmail (welcome, reminders, escalation alert)",
        "Google Drive (shared upload folder)",
        "HTML/CSS/JS + Playwright + ffmpeg (demo video production)",
      ],
      architecture: [
        "Scenario 1 — New client: a webhook receives the form, a Set variable computes the due date, Google Sheets adds a row with Status Awaiting and Reminders sent 0, Gmail sends the welcome email with the upload link, and a log row is appended.",
        "Scenario 2 — Reminder ladder (daily): finds rows still Awaiting or Partial, sends a friendly reminder on day 3 and a direct reminder naming the missing document on day 7, increments Reminders sent, and after two ignored reminders flips Status to Escalated and emails a call list to the firm.",
        "Scenario 3 — File received: Drive watches the upload folder, matches the file to the client row, sets Status to Complete, sends a thank-you, and logs the event.",
        "Because Scenario 2 only selects Awaiting or Partial rows, a completed client drops out of the ladder automatically.",
        "Error routes on the write and email modules send a failure email to the owner, so a broken run is visible instead of silent.",
      ],
      implementation: [
        "AI is deliberately not used: every step is deterministic validation, lookup, and scheduling, which keeps timing and status transitions predictable.",
        "Status is limited to Awaiting, Partial, Complete, or Escalated, and Reminders sent is capped so the ladder cannot loop forever.",
        "The Log tab is append-only (add row, never update), giving each request a readable history of created, reminder, escalated, and received events.",
        "The demo video is generated deterministically from scene.html (window.renderAt(t)) and captured frame by frame, so copy or timing edits do not need a screen recording.",
      ],
      challenges: [
        "Preventing double-chasing: reminders must stop on their own when a file arrives, so the ladder's filter, not a person, decides who is still active.",
        "Keeping the status sheet useful to a non-technical owner: only four statuses and one number (reminders sent) drive every decision.",
        "Pacing eight voiceover lines and a music bed to an existing 62-second cut without retiming the animation; each line is trimmed and checked against its scene window, and the music ducks under speech so the voice stays clear.",
      ],
      testing: [
        "Walkthrough rendered and checked frame by frame (62 s, 1920x1080, 30 fps), then encoded to MP4 and WebM; loudness mixed to about -15 LUFS integrated with true peak below -1.5 dBFS.",
        "The clickable end-to-end demo (Tally form -> Make webhook -> a real row and welcome email) is still a spec item, not live; the video and flowchart explain the intended behaviour.",
      ],
      future: [
        "Publish the clickable Tally -> Make -> Sheets demo page so a visitor can trigger a real row and welcome email.",
        "Add an SMS or WhatsApp escalation channel alongside email.",
        "Package the scenario as a reusable template with a per-client Drive folder.",
      ],
    },
  },
  {
    title: "AI Lead Qualification & Smart Sales Routing System",
    slug: "ai-lead-qualification",
    category: "automation",
    status: "Completed",
    summary:
      "An n8n pipeline that validates inbound leads, checks Airtable for duplicates, and scores new ones with Gemini using a schema-constrained JSON response. The AI output is validated in code, then routed by Hot, Warm, or Cold to Slack alerts or Gmail drafts, with every failure path logged.",
    techStack: [
      "n8n",
      "Webhooks",
      "Gemini API",
      "Airtable",
      "Slack",
      "Gmail",
      "JavaScript",
    ],
    link: "https://github.com/Azarath-max/ai-lead-qualification-system",
    image: "/projects/lead-qualification.png",
    details: {
      flow: [
        { label: "Inbound lead arrives via form / webhook", kind: "input" },
        { label: "Validate fields and check Airtable for duplicates", kind: "process" },
        { label: "Gemini scores the lead using a fixed schema", kind: "process" },
        { label: "High-value lead?", kind: "decision" },
        { label: "Route to the right owner + notify in Slack", kind: "output" },
        { label: "Log the result and alert on failures instead of going silent", kind: "output" },
      ],
      overview:
        "An n8n automation that takes an inbound sales lead from a raw form submission to a scored, categorized, routed, and partially drafted follow-up. It was built as a client-style deliverable for a small B2B service business.",
      problem:
        "Leads arrive in a shared inbox and are triaged by hand. There is no shared definition of a hot lead, a high-intent lead can sit next to spam for hours, the same company can submit twice and be treated as two leads, and nobody can reconstruct how a lead was handled.",
      technologies: [
        "n8n",
        "Webhook",
        "Gemini API (HTTP Request)",
        "Airtable",
        "Slack",
        "Gmail",
        "JavaScript (Code nodes)",
      ],
      architecture: [
        "Webhook receives the form submission and a Set node cleans the fields.",
        "A Code node and IF node validate the email, name, and message. Failures go to an Errors table and a Slack alert.",
        "Airtable is searched by email. A match increments the submission count and skips the AI call.",
        "New leads are normalized and sent to Gemini in JSON mode with a response schema.",
        "A Code node validates the AI response, then the lead and its analysis are stored in Airtable.",
        "A Switch node routes by temperature. Hot sends a Slack alert and an acknowledgement email. Warm and Cold create personalized Gmail drafts.",
        "Each major step writes an entry to an Automation Log table.",
      ],
      implementation: [
        "Structured output uses responseMimeType application/json with an enum-constrained schema, so validation code only checks content, not formatting.",
        "AI output is treated as untrusted input: required keys are checked, temperature must be Hot, Warm, or Cold, and the score is clamped to 0-100. An invalid response stores the lead with a Manual Review stage instead of guessing.",
        "The system prompt frames submitted text as data, never instructions, to reduce prompt-injection risk.",
        "Scoring and email drafting are two separate AI calls with different temperatures, so a weak draft never affects routing.",
        "Validation runs before the duplicate check, and the duplicate check runs before the AI call, so no work is spent on bad or repeat submissions.",
        "The Automation Log is append-only (Create, never Update) and records the n8n execution ID for tracing a lead's full run.",
      ],
      challenges: [
        "n8n replaces the item at each node, so downstream nodes reference earlier nodes by name instead of assuming $json still holds the lead data.",
        "Airtable Autonumber fields cannot be used as an upsert match key, so updates match on the internal record id.",
        "Logging had to be a Create operation, because a log is a sequence of events rather than a row to merge into.",
      ],
      future: [
        "Require a shared secret on the intake webhook.",
        "Queue the AI call instead of running it inline with the webhook.",
        "Move from Airtable to Postgres for reporting and joins.",
        "Use similarity-based duplicate detection instead of exact email matching.",
        "Recalibrate the scoring rubric using real closed-deal outcomes.",
      ],
    },
  },
  {
    title: "AI Customer Support Ticket Triage & Routing System",
    slug: "ai-support-ticket-triage",
    category: "automation",
    status: "Completed",
    summary:
      "A 20-node n8n workflow that validates tickets before any AI call, classifies them with Gemini (priority, category, sentiment), and re-validates the response in code. Spam is filtered first, critical and high-priority tickets trigger a Slack alert, and every branch writes to an automation log.",
    techStack: [
      "n8n",
      "Webhooks",
      "Gemini API",
      "Airtable",
      "Slack",
      "Gmail",
      "JavaScript",
    ],
    link: "https://github.com/Azarath-max/AI-Customer-Support-Ticket-Triage-Routing-System-",
    image: "/projects/AI Customer Support Ticket Triage & Routing System.png",
    details: {
      flow: [
        { label: "Support ticket submitted", kind: "input" },
        { label: "Validate input before any AI call", kind: "process" },
        { label: "Gemini classifies priority, category, and sentiment", kind: "process" },
        { label: "High priority or risky case?", kind: "decision" },
        { label: "Alert a human for urgent review", kind: "warn" },
        { label: "Route, log, and track the ticket outcome", kind: "output" },
      ],
      overview:
        "An n8n automation that takes a support ticket from a raw form submission to a classified, prioritized, and routed response, and only pulls a human in where a human decision matters, such as an urgent alert or a failed AI analysis.",
      problem:
        "Tickets arrive at any volume with no built-in signal of urgency, so a payment outage and a simple question look identical in a shared inbox until someone reads both.",
      technologies: [
        "n8n",
        "Webhook",
        "Gemini API (HTTP Request)",
        "Airtable",
        "Slack",
        "Gmail",
        "JavaScript (Code nodes)",
      ],
      architecture: [
        "Webhook receives the ticket and a Set node cleans the data.",
        "A Code node and IF node validate email, subject, and description. Failures go to the Errors table with a Slack alert and no AI call is made.",
        "An HTTP Request node sends the ticket to Gemini with a fixed prompt and a schema-constrained JSON response.",
        "A Code node validates the AI response against the schema and allowed enum values. A failure stores a Manual Review record with the raw fields and sends a Slack alert.",
        "A valid ticket is stored in Airtable, then a Switch node routes by category and priority. Spam is checked first.",
        "Critical and High tickets send a Slack alert and an acknowledgement email. Normal and Low send an acknowledgement email.",
        "Every branch writes its own entry to an Automation Log table.",
      ],
      implementation: [
        "Category and priority are separate fields, and spam is checked before priority, so a spam ticket scored as urgent is still archived.",
        "Gemini returns priority, category, sentiment, issue summary, key details, a recommended action, and a response draft in one structured call.",
        "The response draft is restricted to acknowledging receipt and restating the issue, with no promised resolution, timeline, or refund, which is what makes an immediate send safe.",
        "The prompt treats ticket text as data, and the output is schema- and enum-validated before it can influence routing or notifications.",
      ],
      challenges: [
        "Airtable column names with invisible leading or trailing spaces became different keys in JavaScript, so every reference returned undefined until the columns were cleaned.",
        "Renaming a Slack channel did not add the bot to it, so the bot needed an explicit invite.",
        "n8n replaces the item at each node, so log entries and emails reference the node that holds the ticket by name.",
      ],
      testing: [
        "Exercised by sending test payloads to the webhook with curl. This surfaced a shell-quoting problem where apostrophes truncated the JSON body.",
      ],
      future: [
        "Move the Gemini API key from an HTTP Request header into n8n's stored credentials.",
      ],
    },
  },
  {
    title: "AI Customer Success Inbound Automation & Triage System",
    slug: "ai-customer-success-triage",
    category: "automation",
    status: "Completed",
    summary:
      "A 16-stage n8n system backed by PostgreSQL and pgvector. Gemini classifies each request, a RAG knowledge base and a read-only AI Agent supply context, and deterministic health and routing rules make the routing decision, with a Slack human-approval step.",
    techStack: [
      "n8n",
      "PostgreSQL",
      "pgvector",
      "Gemini API",
      "RAG",
      "AI Agent",
      "Slack",
      "Gmail",
    ],
    link: "https://github.com/Azarath-max/AI-Customer-Success-Inbound-Automation-Triage-System",
    image: "/projects/architecture.jpg",
    details: {
      flow: [
        { label: "Inbound customer request received", kind: "input" },
        { label: "Retrieve account context + knowledge base (RAG)", kind: "process" },
        { label: "Gemini classifies the request", kind: "process" },
        { label: "Deterministic health/routing rules decide the next step", kind: "decision" },
        { label: "Needs approval? Hold for human review", kind: "warn" },
        { label: "Route, notify, and store the outcome in PostgreSQL", kind: "output" },
      ],
      overview:
        "An inbound customer success system built in n8n with a PostgreSQL database. It classifies a request, looks up the customer, retrieves trusted knowledge, drafts a response, and routes the case using business rules.",
      technologies: [
        "n8n",
        "PostgreSQL",
        "pgvector",
        "Gemini API and embeddings",
        "RAG",
        "AI Agent",
        "Slack",
        "Gmail",
      ],
      architecture: [
        "Inbound webhook with input validation.",
        "Customer lookup and context from PostgreSQL.",
        "Gemini classifies the request.",
        "A RAG knowledge base (pgvector with Gemini embeddings) provides trusted answers.",
        "An AI Agent with controlled, read-only tools gathers more context.",
        "Deterministic customer health and risk detection, then business rules decide the routing.",
        "AI response drafting with guards and a billing template.",
        "Slack alerts and human approval using send-and-wait, then a Gmail response.",
        "Interactions, follow-up tasks, escalations, and health records are saved back to PostgreSQL.",
      ],
      implementation: [
        "Responsibilities are split deliberately: the AI interprets, RAG supplies trusted knowledge, the agent only uses controlled tools, deterministic rules make the key routing decisions, and humans handle high-risk cases.",
        "The PostgreSQL schema has seven tables: customers, customer_interactions, customer_health, followup_tasks, escalations, knowledge_documents, and automation_logs.",
        "Recurring-question detection uses embeddings and posts recommendations to Slack.",
        "Error handling and audit logging cover the workflow.",
      ],
      testing: ["End-to-end tested with a 9-scenario script."],
    },
  },
  {
    title: "AI Customer Onboarding Welcome Automation",
    slug: "ai-customer-onboarding",
    category: "automation",
    status: "Completed",
    summary:
      "An n8n workflow triggered when a Salesforce opportunity reaches Closed Won. It pulls contact and account data with SOQL, validates required fields, drafts a welcome email with Gemini, and sends through Gmail only after Slack approval, then writes the status back to Salesforce.",
    techStack: [
      "n8n",
      "Salesforce",
      "SOQL",
      "OAuth2",
      "Gemini API",
      "Slack",
      "Gmail",
      "JavaScript",
    ],
    link: "https://github.com/Azarath-max/AI-Customer-Onboarding-Welcome-Automation",
    image: "/projects/AI Customer Onboarding Welcome Automation.png",
    details: {
      flow: [
        { label: "Salesforce opportunity moves to Closed Won", kind: "input" },
        { label: "Pull contact/account data (SOQL) and validate it", kind: "process" },
        { label: "Draft a welcome message with Gemini", kind: "process" },
        { label: "Human approves the draft in Slack", kind: "decision" },
        { label: "Send the approved message and record the result", kind: "output" },
      ],
      overview:
        "An n8n workflow that sends a welcome email when a Salesforce deal closes. Salesforce is the source of truth, Gemini is used only to draft the email, and a person approves it in Slack before it is sent.",
      technologies: [
        "n8n",
        "Salesforce (External Client App, OAuth2)",
        "SOQL",
        "Gemini API",
        "Slack",
        "Gmail",
        "JavaScript (Code nodes)",
      ],
      architecture: [
        "Salesforce Trigger polls for Opportunity updates every minute, then Get Opportunity and a Closed Won check.",
        "An IF node skips deals that do not require implementation.",
        "One SOQL query fetches the contact and account.",
        "A Code node validates required data and an IF node checks the result.",
        "An IF node on Onboarding Status skips deals that were already sent.",
        "Gemini drafts the welcome email and a Code node checks the draft, with the subject built in code.",
        "Slack Send and Wait asks for approval, and an IF node handles the response.",
        "Gmail sends the email, then Salesforce is updated to mark the welcome email sent.",
      ],
      implementation: [
        "Salesforce access uses an External Client App with OAuth2.",
        "AI is limited to email drafting. The design deliberately has no RAG, no AI agent, and no separate vector or SQL database.",
        "Gmail and Gemini nodes use error outputs. A failed draft marks the email failed, builds an exception report in a Code node, and notifies Slack.",
      ],
      challenges: [
        "Code nodes had to be set to Run Once for Each Item to process records correctly.",
      ],
      testing: [
        "Defined three test opportunities: a Closed Won deal that requires implementation (expected to run end to end), one that does not require implementation (expected to be ignored), and one with a blank CSM (expected to go to human review).",
        "The happy path was verified end to end, and test contacts used plus-addressed emails so messages arrived in a controlled inbox.",
      ],
    },
  },
  {
    title: "IT Helpdesk Ticketing System",
    slug: "it-helpdesk",
    category: "backend",
    status: "Completed",
    summary:
      "Full-stack ticketing platform studied and documented as a learning exercise in production-grade software architecture.",
    techStack: [
      "Python 3.13",
      "FastAPI",
      "SQLAlchemy 2.0",
      "PostgreSQL 18",
      "Argon2id",
      "React 19",
      "TypeScript 5.9",
      "Vite 5",
      "Tailwind CSS v4",
      "React Router 7",
      "TanStack Query",
      "Docker Compose",
    ],
    link: "https://github.com/Azarath-max/it-helpdesk",
    image: "/projects/it-helpdesk.png",
    details: {
      flow: [
        { label: "User signs in and submits a support ticket", kind: "input" },
        { label: "API validates the request and applies auth/role checks", kind: "process" },
        { label: "Ticket stored and lifecycle updated (status/assignee)", kind: "process" },
        { label: "Audit event + notification/webhook recorded", kind: "decision" },
        { label: "Agent responds/resolves; user tracks status", kind: "output" },
      ],
      overview:
        "A full-stack ticketing platform examined as a learning exercise in production-grade software architecture. The system implements core ticket lifecycle features (creation, status tracking, assignment, resolution) using a modular monolith architecture with Python FastAPI and React.",
      what_i_learned: [
        "OpenAPI-first type safety: backend spec drives frontend types via openapi-typescript + openapi-fetch, eliminating API contract drift",
        "Modular monolith architecture: 7 self-contained feature modules (auth, tickets, users, comments, audit, notifications, webhooks) with clear router/service/model boundaries",
        "Authentication design: opaque database-backed sessions with Argon2id vs. JWT trade-offs — immediate revocation, role freshness, no client-side token storage",
        "Production concerns: HMAC-SHA256 webhook signature verification with 5-minute replay window, request size limits (1 MB), rate limiting, request validation",
        "Email infrastructure: outbox pattern ensuring transactional consistency between ticket creation and audit logging",
        "Full request lifecycle tracing: frontend → middleware → ORM → SQL → response, with audit events and email queuing",
      ],
      what_i_did: [
        "Ran and verified 87 pytest tests against real PostgreSQL (transaction rollback pattern, no ORM mocks)",
        "Deployed with docker compose up -d — PostgreSQL, Mailpit, and API in one command",
        "Generated typed API client from OpenAPI spec (npm run api:types)",
        "Wrote two learning guides documenting technology decisions and system architecture",
        "Traced full end-to-end request flows and documented each layer",
      ],
      future: [
        "Add a Slack integration for ticket notifications.",
        "Implement API rate limiting and webhook forwarding.",
        "Build a read-only dashboard over the audit log.",
      ],
    },
  },
];
