
const todo = (s) => `[Add: ${s}]`

const blank = {
  why: todo('why you built this'),
  implementation: [todo('the parts you built and how')],
  challenges: [todo('a challenge you hit and how you solved it')],
  architecture: todo('how data moves between the parts'),
}

export const projects = [
  {
    slug: 'finora',
    title: 'Finora',
    tagline: 'AI-powered financial analytics platform',

    overview:
      'Finora is a full-stack personal finance web app for tracking income and expenses, setting category budgets and asking an AI assistant about spending. It uses a TF-IDF and Naive Bayes model to predict transaction categories and is designed around Indian usage, including ₹ and UPI.',

    problem:
      'People pay through UPI, cards, cash and bank transfers, so their spending is scattered. Manual tracking takes effort, and most people give up on it. As a result, they do not know where their money went, notice overspending too late and get little guidance from raw transaction lists.',

    why:
      'Small UPI payments are easy to make and easy to forget. I wanted one place to record them, see spending patterns and get plain-language advice. It was also an opportunity to combine full-stack development with machine learning and a language model in one working product.',

    objectives: [
      'Record income and expenses quickly, with payment method, date and tags.',
      'Reduce manual work by suggesting categories from transaction descriptions.',
      'Show income, expenses, balance and savings rate at a glance.',
      'Set monthly category limits with alert thresholds.',
      'Answer questions about personal spending through an AI assistant.',
      'Keep each user’s data protected behind secure sign-in.',
    ],

    features: [
      'JWT-based account creation and authentication',
      'Financial dashboard with income, expenses and balance',
      'Savings progress and expense breakdown charts',
      'Income vs expense visualizations',
      'Recent transactions and payment method breakdown',
      'Add, view, edit and delete transactions',
      'Search, filter, sort and PDF export',
      'Automatic expense categorization using TF-IDF and Naive Bayes',
      'Monthly category budgets and progress tracking',
      'Budget alert markers at 80% by default',
      'Finora AI spending analysis and budget advice using Grok AI',
      'Savings tips and monthly summaries',
      'Scan & Pay using camera-based UPI QR scanning',
      'QR image upload for scanning',
      'UPI app handoff to complete payments',
    ],

    architecture: `React + Tailwind CSS (Browser)
        |
        | REST API + JWT on protected requests
        |
Node.js + Express.js
        |
        |-- Authentication and user management
        |-- Transactions and budget APIs
        |-- AI assistant routes
        |
        |-- MongoDB
        |     |-- Users
        |     |-- Transactions
        |     |-- Budgets
        |
        |-- Category prediction model
        |     |-- TF-IDF
        |     |-- Multinomial Naive Bayes
        |
        |-- Grok AI API
        |     |-- Financial assistant
        |
        |-- UPI QR scanning
              |-- QR code detection
              |-- UPI app handoff`,

    workflow: [
      'The user registers or signs in, and the server issues a JWT.',
      'The user enters a transaction; the model suggests a category from its description.',
      'The server validates the record and saves it to MongoDB against that user.',
      'The dashboard and budgets are calculated from the saved records.',
      'For an AI question, the server gathers relevant spending data, sends it with the question to Grok AI and returns the answer.',
      'For Scan & Pay, the user scans a UPI QR code with the camera, and the relevant UPI apps open for payment.',
    ],

    tech: [
      'React',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'Python',
      'Flask',
      'Scikit-learn',
      'TF-IDF',
      'Multinomial Naive Bayes',
      'Grok AI',
      'UPI QR scanning',
    ],

    techDetails: [
      {
        layer: 'Frontend',
        technology: 'React, Tailwind CSS',
        purpose: 'Interface, dashboard and responsive styling',
      },
      {
        layer: 'Backend',
        technology: 'Node.js, Express.js',
        purpose: 'REST API and business logic',
      },
      {
        layer: 'Database',
        technology: 'MongoDB',
        purpose: 'Users, transactions and budgets',
      },
      {
        layer: 'Security',
        technology: 'JWT',
        purpose: 'Authentication and protected routes',
      },
      {
        layer: 'Machine learning',
        technology: 'TF-IDF, Naive Bayes',
        purpose: 'Transaction category prediction',
      },
      {
        layer: 'AI assistant',
        technology: 'Grok AI',
        purpose: 'Spending analysis and financial guidance',
      },
    ],

    implementation: [
      'Built the React interface for sign-in, dashboard, transactions, budgets, AI chat and QR scanning, with camera scans handing off to UPI apps.',
      'Designed Express APIs and MongoDB data models for users, transactions and budgets.',
      'Protected user data with JWT authentication.',
      'Converted transaction descriptions into TF-IDF features and classified them with Naive Bayes.',
      'Connected Grok AI so users can ask questions about their finances.',
    ],

    challenges: [
      {
        challenge:
          'Short, vague descriptions make categories hard to predict.',
        solution:
          'Used TF-IDF to weight important words and allowed users to choose or correct the suggested category.',
      },
      {
        challenge:
          'Keeping users’ financial data separate.',
        solution:
          'Verified JWTs and filtered every database query by the signed-in user.',
      },
      {
        challenge:
          'Keeping totals consistent across screens.',
        solution:
          'Derived financial summaries from stored transactions.',
      },
      {
        challenge:
          'Making AI answers relevant.',
        solution:
          'Sent the user’s own spending data as context with each question.',
      },
    ],

    results: [
      'Delivered a working application combining financial tracking, budgeting, ML categorization, an AI assistant and UPI QR scanning.',
      '96% reported category prediction accuracy.',
      'Trained using more than 2,800 transaction records.',
      '15+ frontend components.',
    ],

    demoAccount: {
      name: 'Vishnu',
      email: 'vishnu.finora@gmail.com',
      password: 'Vishnu@Finora2026',
      note: 'This account contains sample data for exploring Finora.',
    },

    demoStats: [
      { label: 'Transactions', value: '36' },
      { label: 'Income', value: '₹1,63,000' },
      { label: 'Expenses', value: '₹34,299' },
      { label: 'Balance', value: '₹1,28,701' },
      { label: 'Savings rate', value: '79%' },
    ],

    futureImprovements: [
      'Format AI replies properly so tables and headings display cleanly.',
      'Calculate AI totals in code and let the model only explain them.',
      'Retrain the category model using user corrections.',
      'Import bank statements.',
      'Send budget alerts to users.',
    ],

    live: 'https://finora-lovat-omega.vercel.app/login',
    repo: 'https://github.com/KeerthiPriyaMalyala/finora',
  },
{
    slug: 'astraos',
    title: 'AstraOS',
    tagline: 'AI-powered civic complaint management platform',

    overview:
      'AstraOS is a full-stack civic platform where citizens report public infrastructure problems and government staff resolve them. It analyses each complaint with a language model, checks photos for potholes with a custom YOLO model, scores priority and tracks the work through separate portals for citizens, department heads, officers and administrators.',

    problem:
      'Citizens often do not know which department handles a problem or what happened after they reported it. Departments have to sort complaints by hand, urgent issues can wait behind minor ones, and repeat reports add to the workload.',

    why:
      'Damaged roads and other civic problems affect people every day, but reporting them rarely feels transparent. I wanted one place where a report can be followed from submission to closure, with AI helping staff decide where it goes and how urgent it is.',

    objectives: [
      'Let citizens report issues with a description, photo and location.',
      'Analyse complaint text to suggest category, department, severity and next action.',
      'Detect potholes in uploaded photos.',
      'Rank complaints with an explainable priority score out of 100.',
      'Give each role its own portal and permissions.',
      'Keep a timeline of every step from submission to closure.',
    ],

    features: [
      'JWT authentication with role-based access for four roles',
      'Complaint submission with photo upload and map location',
      'AI text analysis with summary, severity, confidence and suggested action',
      'Pothole detection using a custom-trained YOLO model',
      'Priority score with a written reason',
      'Duplicate complaint detection using text similarity',
      'Department routing with admin reassignment',
      'Officer assignment by department heads',
      'Officer workflow: accept, start work, 50% progress and resolve',
      'Citizen verification, closure, reopening and service rating',
      'Complaint timeline and in-app notifications',
      'Email to the citizen when a complaint is resolved',
      'Civic reward points and badges',
      'Admin dashboard for complaints, users and departments',
    ],

    architecture: `React + Vite + Tailwind CSS (Browser)
        |
        | REST API + JWT on protected requests
        |
Node.js + Express.js
        |
        |-- Authentication and role checks
        |-- Complaint, department, officer and admin APIs
        |-- Priority engine, notifications and rewards
        |
        |-- MongoDB (Mongoose)
        |     |-- Users
        |     |-- Complaints
        |     |-- Departments
        |     |-- Notifications
        |     |-- Rewards
        |
        |-- Groq API
        |     |-- Complaint text analysis
        |
        |-- Python FastAPI service
        |     |-- YOLO pothole detection
        |     |-- Duplicate text comparison
        |
        |-- Nodemailer
              |-- Resolution email`,

    workflow: [
      'A citizen signs in and submits a complaint with a description, photo and location.',
      'The language model suggests a category, department and severity, and the YOLO model checks the photo.',
      'The server calculates a priority score and checks for similar complaints.',
      'The complaint is routed to a department, or an administrator assigns one.',
      'The department head assigns an officer.',
      'The officer accepts the complaint, starts work, updates progress and marks it resolved.',
      'The citizen verifies the work or reopens the complaint, and can rate the service after closure.',
    ],

    tech: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'Python',
      'FastAPI',
      'YOLO11',
      'Groq API',
      'Leaflet',
      'Nodemailer',
    ],

    techDetails: [
      { layer: 'Frontend', technology: 'React, Vite, Tailwind CSS', purpose: 'Role-based portals and dashboards' },
      { layer: 'Backend', technology: 'Node.js, Express.js', purpose: 'REST API and complaint workflow' },
      { layer: 'Database', technology: 'MongoDB, Mongoose', purpose: 'Users, complaints, departments, notifications and rewards' },
      { layer: 'Security', technology: 'JWT, bcrypt', purpose: 'Authentication, password hashing and protected routes' },
      { layer: 'Language AI', technology: 'Groq API (gpt-oss-20b)', purpose: 'Category, department, severity and suggested action' },
      { layer: 'Computer vision', technology: 'Python, FastAPI, YOLO11n', purpose: 'Pothole detection in photos' },
      { layer: 'Maps', technology: 'Leaflet, browser geolocation', purpose: 'Complaint location' },
      { layer: 'Email', technology: 'Nodemailer', purpose: 'Resolution updates' },
    ],

    implementation: [
      'Built React portals for citizens, department heads, officers and administrators.',
      'Designed Express APIs and Mongoose models for the complaint lifecycle.',
      'Protected routes with JWT and role checks.',
      'Connected the Groq API to return structured analysis of each complaint.',
      'Served a custom YOLO pothole model through a Python FastAPI service.',
      'Wrote a rule-based priority engine that records why each score was given.',
    ],

    challenges: [
      {
        challenge: 'Deciding which complaints need attention first.',
        solution: 'Combined text severity, photo severity, category, sensitive locations, duplicates and AI confidence into one score with a written reason.',
      },
      {
        challenge: 'Handling AI service failures without losing complaints.',
        solution: 'Saved the complaint first and moved it to manual assignment if analysis failed.',
      },
      {
        challenge: 'Keeping each role limited to its own work.',
        solution: 'Used JWT authentication with separate protected routes for each role.',
      },
      {
        challenge: 'Spotting repeat reports.',
        solution: 'Compared new complaints with open ones in the same category and flagged matches of 75% or more.',
      },
    ],

    results: [
      'Delivered a working complaint lifecycle across four user roles.',
      'Combined language analysis, pothole detection, priority scoring and duplicate checks in one submission flow.',
      'Recorded each step in a visible complaint timeline.',
    ],

    demoAccounts: [
      { role: 'Citizen', email: 'siri.astraos@gmail.com', password: 'siriAstra1234' },
      { role: 'Department Head', email: 'pwdhead@astraos.com', password: 'PwdHead@12345' },
      { role: 'Officer', email: 'pwdofficer@astraos.com', password: 'PwdOfficer@12345' },
      { role: 'Administrator', email: 'admin@astraos.com', password: 'Admin@12345' },
    ],

    demoNote: 'These accounts contain sample data for exploring AstraOS.',

    demoStats: [
      { label: 'Complaints', value: '1' },
      { label: 'Departments', value: '1' },
      { label: 'Government users', value: '2' },
      { label: 'Priority score', value: '53/100' },
    ],

    futureImprovements: [
      'Fix automatic routing when the AI adds a department code to the name.',
      'Base photo severity on pothole size instead of detection confidence.',
      'Extend photo detection beyond potholes.',
      'Match duplicates by meaning and distance, not only similar wording.',
      'Fill in the address automatically from map coordinates.',
      'Add live updates without refreshing.',
    ],

    live: 'https://astraoss.vercel.app/login',
    repo: 'https://github.com/KeerthiPriyaMalyala/astraos',
  }]