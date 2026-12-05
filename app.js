const tracks = {
  sbi: {
    title: "SBI Specialist Officer",
    focus: "AI / Data Science foundations",
    desc: "Revise Python, ML, SQL and banking awareness. Match every topic with the current official notification.",
    topics: [
      ["Python for Data Science", "Beginner", {
        answer: "Python is the primary language for data analysis and ML because of libraries like NumPy, Pandas, Scikit-learn, and clean syntax.",
        what: "Using Python data structures (lists, dicts, sets) and libraries (NumPy, Pandas, Matplotlib) to load, clean, and analyse data.",
        why: "Banks use Python to build credit-risk models, automate reporting, and prototype AI workflows quickly.",
        how: "Practice vectorised operations in NumPy, DataFrame filtering/groupby in Pandas, and writing clean functions with list comprehensions."
      }],
      ["Statistics & Probability", "Intermediate", {
        answer: "Statistics helps summarise data and test hypotheses, while probability quantifies uncertainty in predictions and risk models.",
        what: "Core concepts including mean/median/variance, distributions (normal, binomial), Bayes' theorem, p-values, and confidence intervals.",
        why: "Every ML algorithm and banking risk scorecard relies on statistical assumptions and uncertainty estimation.",
        how: "Be ready to explain mean vs median on skewed income data, Bayes' theorem for fraud alerts, and what a p-value < 0.05 means."
      }],
      ["Supervised and Unsupervised Learning", "Beginner", {
        answer: "Supervised learning trains on labelled data to predict outcomes; unsupervised learning finds hidden patterns in unlabelled data.",
        what: "Supervised = classification & regression (labels known). Unsupervised = clustering & dimensionality reduction (no labels).",
        why: "Interviewers test whether you can pick the right paradigm for a banking problem like loan default (supervised) vs customer segmentation (unsupervised).",
        how: "Give one clear banking example for each: predicting loan default (supervised) and grouping cardholders by spend behaviour (unsupervised)."
      }],
      ["Regression and Classification", "Intermediate", {
        answer: "Regression predicts continuous numbers (like loan amount), while classification predicts discrete categories (like fraud vs genuine).",
        what: "Linear Regression for continuous targets; Logistic Regression, Decision Trees, and Random Forests for class labels.",
        why: "These are the bread-and-butter algorithms asked in almost every SBI SO Data Science interview.",
        how: "Explain the loss function (MSE for regression, log-loss for classification) and how logistic regression outputs probabilities via sigmoid."
      }],
      ["Model Evaluation: Precision, Recall, F1", "Intermediate", {
        answer: "Precision measures how many predicted positives are correct; Recall measures how many actual positives were caught; F1 balances both.",
        what: "Metrics derived from the confusion matrix: Precision = TP/(TP+FP), Recall = TP/(TP+FN), F1 = harmonic mean of both.",
        why: "Accuracy fails on imbalanced banking datasets where fraud or default is only 1–2% of total records.",
        how: "Explain the trade-off: for fraud/disease detection, prioritise Recall; for spam or auto-blocking genuine customers, balance with Precision."
      }],
      ["Feature Engineering", "Advanced", {
        answer: "Feature engineering transforms raw data into informative signals so models learn patterns better and generalise well.",
        what: "Handling missing values, encoding categories (one-hot/target), scaling numbers, creating ratios (e.g. EMI-to-income), and selecting top features.",
        why: "In tabular banking data, domain-driven features often improve model accuracy more than switching algorithms.",
        how: "Share a concrete example: creating a 30-day transaction velocity feature or debt-to-income ratio, and preventing data leakage during scaling."
      }],
      ["SQL Joins, Aggregation and Window Functions", "Intermediate", {
        answer: "SQL combines relational tables with JOINs, summarises groups with GROUP BY/HAVING, and computes rankings or running totals with window functions.",
        what: "INNER/LEFT JOIN, GROUP BY + HAVING, and OVER(PARTITION BY ... ORDER BY ...) functions like ROW_NUMBER, RANK, LAG.",
        why: "Banking data lives in relational databases; SQL coding questions are almost guaranteed in SO interviews.",
        how: "Practice finding the 2nd highest transaction per customer using DENSE_RANK() and filtering aggregated groups with HAVING."
      }],
      ["Data Cleaning and EDA", "Intermediate", {
        answer: "EDA and data cleaning uncover missing values, outliers, duplicates, and class imbalance before any model is trained.",
        what: "Checking data types, null percentages, distributions, correlations, and domain anomalies.",
        why: "Garbage in, garbage out—uncleaned outliers or target leakage will ruin production banking models.",
        how: "Walk through your checklist: inspect shape/nulls, check target balance, handle outliers carefully (capping vs removal), and document assumptions."
      }],
      ["Banking Products and Digital Banking", "Beginner", {
        answer: "Core banking covers deposits, loans, and cards, while digital banking delivers them via UPI, YONO/mobile apps, internet banking, and APIs.",
        what: "CASA (Current & Savings Accounts), term loans, retail/corporate credit, UPI, IMPS, NEFT/RTGS, and digital onboarding.",
        why: "SBI SO expects technical specialists to understand the business products they are building models for.",
        how: "Connect your tech skills to products: e.g., personalising YONO offers, scoring digital loan applications, or monitoring UPI anomalies."
      }],
      ["RBI, Monetary Policy and Financial Awareness", "Beginner", {
        answer: "The RBI regulates Indian banks, manages inflation and liquidity via monetary policy tools like Repo Rate and CRR, and oversees payment systems.",
        what: "Key terms: Repo Rate, Reverse Repo, CRR, SLR, KYC/AML norms, NPAs (Non-Performing Assets), and priority sector lending.",
        why: "Public sector bank panels always ask 2–3 questions on RBI guidelines, NPAs, and current banking trends.",
        how: "Keep definitions crisp: Repo is the rate at which RBI lends to banks; NPA is a loan overdue for 90+ days."
      }],
      ["AI Governance, Privacy and Responsible AI", "Advanced", {
        answer: "Responsible AI ensures banking models are fair, explainable, privacy-preserving, and compliant with regulations.",
        what: "Model explainability (SHAP/LIME), bias/fairness audits, PII masking, data minimisation, and human-in-the-loop oversight.",
        why: "Banks cannot reject a customer's loan using an unexplainable black box; regulators require auditability.",
        how: "Explain using SHAP values to show why a credit score was low, and masking Aadhaar/PAN before sending data to models."
      }],
      ["Project Explanation and HR Interview", "Intermediate", {
        answer: "Explain your projects clearly using business problem, your exact role, architecture, challenges faced, and measurable impact.",
        what: "Structured storytelling (STAR: Situation, Task, Action, Result) plus motivation for joining a public sector bank.",
        why: "Panels judge clarity of thought, ownership, honesty, and long-term commitment to the bank.",
        how: "Prepare a 90-second summary for your top 2 projects and a clear reason why you want to apply AI in banking at scale."
      }]
    ]
  },
  uco: {
    title: "UCO Bank Manager AI/ML",
    focus: "Machine Learning + Banking use cases",
    desc: "Connect ML concepts to fraud detection, credit risk, customer analytics and responsible banking.",
    topics: [
      ["Python, NumPy and Pandas", "Beginner", {
        answer: "NumPy provides fast numerical arrays while Pandas handles tabular DataFrames for cleaning, merging, and aggregating datasets.",
        what: "Array broadcasting in NumPy; DataFrame indexing, groupby, merge, pivot, and missing-data handling in Pandas.",
        why: "Essential daily toolkit for building ML pipelines on transaction and customer tables.",
        how: "Explain why NumPy vectorisation is much faster than Python for-loops and how you handle memory on large CSV/SQL extracts."
      }],
      ["Probability, Statistics and Hypothesis Testing", "Intermediate", {
        answer: "Hypothesis testing validates whether an observed difference in data is statistically significant or just random noise.",
        what: "Null vs alternative hypothesis, p-value, Type I/II errors, t-test, chi-square test, and A/B testing.",
        why: "Used to validate model improvements, campaign lift, and credit-risk feature significance.",
        how: "Explain Type I (false positive) vs Type II (false negative) with a banking example like flagging genuine vs fraudulent transactions."
      }],
      ["Linear and Logistic Regression", "Intermediate", {
        answer: "Linear regression predicts continuous values using a weighted sum; logistic regression applies a sigmoid function to predict binary probabilities.",
        what: "Parametric linear models, coefficients/odds ratios, multicollinearity (VIF), and regularisation.",
        why: "Banks love logistic regression for credit scorecards because coefficients are directly interpretable.",
        how: "Mention checking assumptions (linearity, multicollinearity) and interpreting log-odds in credit risk."
      }],
      ["Decision Trees, Random Forest and Boosting", "Intermediate", {
        answer: "Decision trees split data on feature thresholds; Random Forest averages many trees (bagging) to reduce variance, while Boosting (XGBoost/LightGBM) builds trees sequentially to reduce bias.",
        what: "Gini/Entropy splits, Bagging (parallel trees) vs Boosting (sequential error-correcting trees).",
        why: "Tree ensembles dominate tabular banking problems like fraud and default prediction.",
        how: "Compare Random Forest vs XGBoost clearly: RF is harder to overfit out-of-the-box; XGBoost often wins on accuracy with tuned learning rate."
      }],
      ["Clustering and Dimensionality Reduction", "Advanced", {
        answer: "Clustering groups similar customers without labels, while dimensionality reduction compresses many correlated features into fewer components.",
        what: "K-Means, DBSCAN, hierarchical clustering, and PCA (Principal Component Analysis).",
        why: "Useful for customer segmentation, branch clustering, and visualising high-dimensional risk data.",
        how: "Explain choosing K via the Elbow method or Silhouette score, and scaling features before K-Means or PCA."
      }],
      ["Overfitting, Regularisation and Cross-validation", "Intermediate", {
        answer: "Overfitting happens when a model memorises training noise; regularisation penalises complexity and cross-validation tests generalisation.",
        what: "Bias-variance trade-off, L1 (Lasso) vs L2 (Ridge) penalties, dropout/early stopping, and k-fold / stratified CV.",
        why: "A model that scores 99% in training but fails on next month's transactions is dangerous in banking.",
        how: "Explain L1 creates sparse features (feature selection), L2 shrinks weights smoothly, and Stratified K-Fold preserves class ratios."
      }],
      ["Confusion Matrix, ROC-AUC and F1", "Intermediate", {
        answer: "Confusion matrix breaks predictions into TP, FP, TN, FN; ROC-AUC measures ranking ability across all thresholds.",
        what: "TPR, FPR, Precision-Recall curve (PR-AUC), ROC-AUC, and threshold tuning.",
        why: "Threshold selection directly controls operational workload for fraud analysts.",
        how: "Note that on heavily imbalanced fraud data, PR-AUC is often more informative than ROC-AUC."
      }],
      ["SQL and Data Warehousing", "Intermediate", {
        answer: "SQL queries operational and analytical tables, while a data warehouse stores historical, subject-oriented data for reporting and ML.",
        what: "Star/snowflake schemas, fact vs dimension tables, ETL/ELT pipelines, indexing, and CTEs.",
        why: "Manager-level AI/ML roles must work closely with enterprise data warehouses and core banking extracts.",
        how: "Explain the difference between OLTP (live transactions) and OLAP (analytical warehouse) and why ML reads from OLAP."
      }],
      ["Fraud Detection and Anomaly Detection", "Advanced", {
        answer: "Fraud detection combines supervised classifiers on labelled fraud with unsupervised anomaly detectors for new, unseen attack patterns.",
        what: "Isolation Forest, autoencoders, velocity features, graph/network links, and real-time scoring.",
        why: "Fraudsters constantly change tactics, so relying only on historical labels misses zero-day fraud.",
        how: "Describe a two-stage pipeline: fast rule/velocity checks (<50ms) + ML risk score + analyst review for borderline cases."
      }],
      ["Credit Risk and Default Prediction", "Advanced", {
        answer: "Credit risk models estimate Probability of Default (PD), Loss Given Default (LGD), and Exposure at Default (EAD).",
        what: "Scorecards, Weight of Evidence (WoE), Information Value (IV), PD/LGD/EAD, and model calibration.",
        why: "Directly impacts bank capital allocation, NPA reduction, and loan approval speed.",
        how: "Explain how you balance predictive power with explainability so credit officers understand why an application was flagged."
      }],
      ["Banking Awareness, RBI and KYC", "Beginner", {
        answer: "KYC verifies customer identity, AML monitors suspicious money flows, and RBI sets the compliance framework for both.",
        what: "Customer Due Diligence (CDD), e-KYC, Suspicious Transaction Reports (STR), Basel norms, and RBI digital lending guidelines.",
        why: "AI/ML managers must ensure automated models never violate KYC/AML or fair-lending rules.",
        how: "Connect KYC/AML to ML: entity resolution, transaction monitoring, and reducing false-positive AML alerts."
      }],
      ["ML Model Deployment and Monitoring", "Advanced", {
        answer: "Deployment exposes a trained model via APIs or batch jobs, while monitoring tracks data drift, concept drift, and latency in production.",
        what: "FastAPI/Docker serving, CI/CD for ML, PSI (Population Stability Index), data drift vs concept drift, and retraining.",
        why: "Economic shifts or new fraud patterns degrade models over time; unmonitored models silently lose money.",
        how: "Mention tracking input feature distributions (PSI), prediction drift, and setting automated alerts to trigger retraining."
      }]
    ]
  },
  "negd-full": {
    title: "NeGD Full Stack Developer",
    focus: "Node.js APIs and system design",
    desc: "Prepare to explain production backend decisions, database design, security and frontend integration.",
    topics: [
      ["JavaScript ES6+ and Async Programming", "Beginner", {
        answer: "Modern JavaScript uses ES6+ syntax and Promises/async-await to write clean, non-blocking asynchronous code.",
        what: "let/const, arrow functions, destructuring, closures, Promises, async/await, and Promise.all/allSettled.",
        why: "Strong JS fundamentals are tested before diving into Node.js or React.",
        how: "Explain closures with a practical example (rate limiter or memoisation) and how async/await handles errors with try/catch."
      }],
      ["Node.js Event Loop and Concurrency", "Intermediate", {
        answer: "Node.js uses a single-threaded event loop with non-blocking I/O via libuv, allowing thousands of concurrent connections without spawning a thread per request.",
        what: "Call stack, microtask queue (Promises/nextTick), macrotask phases (timers, I/O poll, check), and worker threads.",
        why: "Classic Node.js interview question to check if you know how to avoid blocking the main thread.",
        how: "Explain offloading heavy CPU tasks (PDF generation, crypto, ML inference) to Worker Threads or a background queue."
      }],
      ["Express.js and REST API Design", "Beginner", {
        answer: "Good REST APIs use resource-based URLs, proper HTTP methods/status codes, input validation, pagination, and consistent error formats.",
        what: "GET/POST/PUT/PATCH/DELETE, 2xx/4xx/5xx status codes, middleware pipeline, schema validation (Joi/Zod), and versioning.",
        why: "Government digital platforms (like NeGD) serve millions of citizens and external integrations, requiring clean API contracts.",
        how: "Describe your standard Express middleware order: logging -> rate limit -> auth -> validation -> controller -> central error handler."
      }],
      ["Authentication: JWT, OAuth and Sessions", "Intermediate", {
        answer: "Sessions store state on the server, JWTs are signed stateless tokens, and OAuth 2.0 delegates authorisation securely across services.",
        what: "Access vs refresh tokens, HttpOnly cookies, RBAC, OAuth 2.0 / OIDC flows, and password hashing (bcrypt/argon2).",
        why: "Security is critical in e-governance portals handling citizen data.",
        how: "Explain storing refresh tokens in HttpOnly Secure cookies, keeping access tokens short-lived, and validating roles in middleware."
      }],
      ["SQL Joins, Indexing and Transactions", "Intermediate", {
        answer: "Indexes speed up reads using B-Trees, while ACID transactions ensure multi-step database updates either all succeed or all roll back.",
        what: "B-Tree/composite indexes, EXPLAIN ANALYZE, ACID properties, isolation levels, and preventing N+1 queries.",
        why: "Slow queries and race conditions (like double-booking or duplicate payments) are top production bugs.",
        how: "Walk through debugging a slow query: run EXPLAIN ANALYZE, check sequential scans, add a targeted composite index, and avoid SELECT *."
      }],
      ["MongoDB Data Modelling and Aggregation", "Intermediate", {
        answer: "MongoDB models data around access patterns—embedding related data for fast reads and referencing when documents grow unbounded.",
        what: "Embed vs reference, aggregation pipeline ($match, $group, $lookup), compound indexes, and schema validation.",
        why: "Used for flexible document schemas, logs, or citizen application forms with varying fields.",
        how: "Always place $match and $limit early in an aggregation pipeline so MongoDB can use indexes before $group."
      }],
      ["Redis Caching and Session Management", "Advanced", {
        answer: "Redis is an in-memory store used to cache hot reads, manage distributed sessions, and enforce rate limits with sub-millisecond latency.",
        what: "Cache-aside pattern, TTLs, cache invalidation, distributed locks, and rate limiting (sliding window/token bucket).",
        why: "Protects databases from traffic spikes on high-traffic public portals.",
        how: "Explain cache-aside: check Redis -> on miss, read DB -> write to Redis with TTL -> invalidate or update on writes."
      }],
      ["Microservices and API Gateway", "Advanced", {
        answer: "Microservices split a system into independently deployable services, while an API Gateway acts as a single entry point for routing, auth, and rate limiting.",
        what: "Service boundaries, sync (REST/gRPC) vs async (Kafka/RabbitMQ) communication, circuit breakers, and API Gateway.",
        why: "Large e-governance platforms integrate multiple departments and need fault isolation.",
        how: "Be balanced: start with a modular monolith for small teams, and split into microservices only when scale or team autonomy demands it."
      }],
      ["React Props, State and Hooks", "Beginner", {
        answer: "Props pass read-only data down to components; state holds local mutable data; hooks like useState and useEffect manage state and side effects.",
        what: "Component lifecycle, useState, useEffect, useMemo/useCallback, controlled forms, and avoiding unnecessary re-renders.",
        why: "Core frontend skills needed to build responsive, bug-free citizen dashboards.",
        how: "Explain cleaning up subscriptions/timers in useEffect's return function and lifting state up when sibling components share data."
      }],
      ["Next.js Routing and Rendering", "Intermediate", {
        answer: "Next.js supports SSR, SSG, and CSR so pages can be fast, SEO-friendly, and secure.",
        what: "App Router / Pages Router, Server Components vs Client Components, SSR (per request) vs SSG (build time) vs ISR.",
        why: "Public portals need fast initial load, SEO, and low client bundle size.",
        how: "Choose SSG for static info pages, SSR for personalised/live dashboards, and Client Components only for interactive widgets."
      }],
      ["Docker Images, Containers and Volumes", "Beginner", {
        answer: "A Docker image is an immutable blueprint of code and dependencies; a container is a running instance, and volumes persist data beyond container restarts.",
        what: "Dockerfile, multi-stage builds, docker-compose, bind mounts vs named volumes, and container networking.",
        why: "Ensures consistent environments from laptop to staging to production.",
        how: "Mention using multi-stage Dockerfiles and .dockerignore to keep production images small and secure."
      }],
      ["AWS, CI/CD, Nginx and Monitoring", "Advanced", {
        answer: "CI/CD automates testing and deployment, Nginx acts as a reverse proxy and SSL terminator, and monitoring tracks uptime, logs, and errors.",
        what: "EC2/ECS, S3, RDS, GitHub Actions, Nginx reverse proxy + gzip/caching, and Prometheus/Grafana/CloudWatch.",
        why: "Production ownership means knowing how code actually ships and stays healthy after deployment.",
        how: "Describe a clean flow: git push -> CI runs lint/tests -> builds Docker image -> deploys behind Nginx with health checks."
      }],
      ["System Design: Scalable API", "Advanced", {
        answer: "A scalable API combines stateless app servers behind a load balancer, read replicas/sharding, Redis caching, and async queues for heavy work.",
        what: "Load balancing, horizontal scaling, DB indexing/read replicas, CDN, message queues, and idempotency.",
        why: "Tests your architectural thinking under high concurrency (e.g. exam result day or portal launch).",
        how: "Follow a 4-step structure: clarify requirements/scale -> high-level diagram -> deep dive on bottlenecks -> trade-offs."
      }]
    ]
  },
  "negd-ai": {
    title: "NeGD AI/ML Engineer",
    focus: "RAG, agents and Voice AI",
    desc: "Focus on retrieval quality, agent workflows, FastAPI, Docker and production reliability.",
    topics: [
      ["LLM Fundamentals, Tokens and Context Window", "Beginner", {
        answer: "LLMs predict the next token using Transformer self-attention; tokens are sub-word chunks, and the context window limits how much text fits in one call.",
        what: "Tokenisation, Transformer attention, context window limits, temperature/top-p, and latency (TTFT vs tokens/sec).",
        why: "Cost, latency, and truncation bugs all stem from how tokens and context windows work.",
        how: "Explain that 1 token is ~0.75 English words, and stuffing too much into the context window increases cost, latency, and 'lost in the middle' errors."
      }],
      ["Prompt Engineering and Structured Output", "Beginner", {
        answer: "Prompt engineering shapes LLM behaviour using clear instructions, few-shot examples, and strict JSON/schema outputs for reliable downstream parsing.",
        what: "System vs user prompts, few-shot prompting, chain-of-thought, JSON mode / Pydantic structured outputs.",
        why: "Production apps break if an LLM returns conversational prose when your backend expects valid JSON.",
        how: "Use schema enforcement (like Pydantic / structured outputs), explicit fallback instructions, and keep system prompts concise."
      }],
      ["Embeddings and Vector Databases", "Intermediate", {
        answer: "Embeddings convert text into dense numerical vectors capturing semantic meaning; vector databases index them for fast similarity search.",
        what: "Cosine similarity, dense vs sparse vectors, HNSW/IVF indexes, and vector DBs (pgvector, Qdrant, Pinecone, FAISS).",
        why: "Semantic search finds relevant documents even when exact keywords don't match.",
        how: "Explain using the same embedding model for both indexing and querying, and filtering by metadata before/during vector search."
      }],
      ["Chunking and Metadata Strategy", "Intermediate", {
        answer: "Chunking splits long documents into searchable pieces without breaking meaning, while metadata lets you filter by department, date, or document type.",
        what: "Fixed-size vs recursive vs semantic/heading-based chunking, chunk overlap, and rich metadata tags.",
        why: "Bad chunking is the #1 reason RAG systems return incomplete or irrelevant answers.",
        how: "Start with 400–800 tokens and 10–15% overlap, preserve document headings, and attach source URL/page/date metadata."
      }],
      ["RAG Pipeline and Hybrid Retrieval", "Intermediate", {
        answer: "RAG retrieves relevant context at query time and grounds the LLM's answer; hybrid retrieval combines semantic vector search with BM25 keyword search.",
        what: "Ingestion pipeline (parse -> chunk -> embed) + Query pipeline (embed -> hybrid search -> prompt -> cite).",
        why: "Vector search alone struggles with exact IDs, form numbers, or acronyms (like 'Section 80C'), which BM25 catches.",
        how: "Combine dense vector search + BM25 using Reciprocal Rank Fusion (RRF) for stronger recall."
      }],
      ["Reranking, Grounding and RAG Evaluation", "Advanced", {
        answer: "Reranking re-scores top retrieved chunks with a cross-encoder for precision, while RAG evaluation measures retrieval quality and answer faithfulness.",
        what: "Cross-encoder rerankers, citation grounding, Context Precision/Recall, Faithfulness, and Answer Relevance (RAGAS/evals).",
        why: "You cannot improve a RAG system without measuring whether failures come from retrieval or generation.",
        how: "Retrieve top-20 fast with hybrid search, rerank to top-5 with a cross-encoder, and instruct the LLM to say 'I don't know' if context lacks the answer."
      }],
      ["LangChain and LangGraph", "Intermediate", {
        answer: "LangChain provides composable LLM abstractions, while LangGraph models stateful, cyclic multi-step agent workflows as explicit graphs.",
        what: "Chains, nodes, edges, shared state, conditional routing, checkpoints, and persistence.",
        why: "Real AI workflows need loops, retries, branching, and state—not just a single linear prompt.",
        how: "Explain using LangGraph when you need controlled loops (e.g. retrieve -> grade -> rewrite query -> retrieve again) with clear state."
      }],
      ["Agentic AI, Tool Calling and MCP", "Advanced", {
        answer: "Agentic AI lets an LLM plan, call external tools/APIs via structured schemas, observe results, and iterate; MCP standardises how tools and context connect to models.",
        what: "Function/tool calling, ReAct loop, Model Context Protocol (MCP) servers/clients, and bounded step limits.",
        why: "Connects LLMs to live databases, ticket systems, and government APIs instead of static text.",
        how: "Keep tool schemas crisp, validate all tool arguments, set max iteration limits, and log every tool call."
      }],
      ["Memory, State and Human-in-the-loop", "Advanced", {
        answer: "Short-term memory tracks the active conversation, long-term memory persists user facts across sessions, and human-in-the-loop pauses for approval on high-risk actions.",
        what: "Session state, summarisation/trimming, persistent memory store, and interrupt/approval gates.",
        why: "Prevents context overflow and ensures agents never perform irreversible actions (like submitting forms or payments) without confirmation.",
        how: "Persist thread state in Postgres/Redis and add an approval checkpoint before any write/external mutation."
      }],
      ["STT, TTS and Voicebot Architecture", "Intermediate", {
        answer: "A voice AI pipeline streams audio through VAD -> Speech-to-Text (STT) -> LLM Agent -> streaming Text-to-Speech (TTS) for natural low-latency conversation.",
        what: "WebRTC/WebSockets, Voice Activity Detection (VAD), streaming STT, sentence-level LLM streaming, TTS, and barge-in handling.",
        why: "Voicebots feel broken if latency exceeds ~1–1.5 seconds or if the bot keeps talking when the user interrupts.",
        how: "Stream LLM tokens sentence-by-sentence directly into TTS and cancel active audio playback immediately on user barge-in."
      }],
      ["FastAPI and Async APIs", "Beginner", {
        answer: "FastAPI is a high-performance Python web framework built on ASGI and Pydantic, ideal for async AI APIs and streaming responses.",
        what: "async/await endpoints, Pydantic validation, StreamingResponse (SSE), dependency injection, and automatic OpenAPI docs.",
        why: "LLM and external API calls are I/O-bound; async endpoints handle many concurrent users cleanly.",
        how: "Use async HTTP clients (httpx) inside async routes and offload any blocking CPU code to threadpools or workers."
      }],
      ["Docker, Kubernetes and AWS Deployment", "Advanced", {
        answer: "Docker packages AI services consistently, while Kubernetes/ECS orchestrates scaling, health checks, and zero-downtime rollouts in the cloud.",
        what: "Containers, GPU vs CPU workloads, liveness/readiness probes, autoscaling, secrets management, and load balancers.",
        why: "AI services often have heavy dependencies and strict memory/timeout needs in production.",
        how: "Separate lightweight API gateways from heavy model/embedding workers so each scales independently."
      }],
      ["Latency, Cost, Observability and Guardrails", "Advanced", {
        answer: "Production AI balances speed and cost via caching and model routing, tracks traces/tokens with observability, and enforces safety via input/output guardrails.",
        what: "Semantic/prompt caching, smaller models for routing/classification, OpenTelemetry/Langfuse tracing, PII redaction, and prompt-injection checks.",
        why: "Unmonitored LLM apps can suffer runaway token bills, slow responses, or data leaks.",
        how: "Route simple queries to fast/cheap models, cache frequent answers, log token cost per request, and mask PII before LLM calls."
      }],
      ["AI System Design and Project Walkthrough", "Advanced", {
        answer: "Present your AI project end-to-end: problem statement, architecture diagram, data/retrieval pipeline, eval metrics, and how you solved latency or hallucination issues.",
        what: "End-to-end architecture, bottleneck analysis, failure modes, and measurable before/after results.",
        why: "NeGD AI/ML interviews heavily test practical production experience over textbook theory.",
        how: "Use concrete numbers: e.g., reduced p95 latency from 4.2s to 1.4s using hybrid search + streaming + smaller reranker."
      }]
    ]
  },
  psb: {
    title: "Punjab & Sind Bank Specialist Officer",
    focus: "Technical fundamentals + banking context",
    desc: "Use this track for common IT/AI concepts and banking awareness; verify the post-specific official syllabus.",
    topics: [
      ["Computer Networks and HTTP", "Beginner", {
        answer: "Computer networks move data via layered protocols (TCP/IP), while HTTP/HTTPS handles request-response communication between web clients and servers.",
        what: "OSI/TCP-IP layers, DNS, TCP vs UDP, HTTP methods/status codes, TLS/HTTPS handshake, and load balancers.",
        why: "Core IT Officer / SO syllabus topic for debugging connectivity, APIs, and security.",
        how: "Be ready to trace what happens when you type a URL: DNS lookup -> TCP handshake -> TLS handshake -> HTTP request -> response."
      }],
      ["Operating Systems and Linux", "Beginner", {
        answer: "An OS manages CPU, memory, processes, and I/O; Linux is the standard server OS for running banking and cloud workloads.",
        what: "Processes vs threads, scheduling, virtual memory/paging, deadlocks, file permissions, and Linux CLI (ps, top, grep, chmod).",
        why: "Essential for server administration, troubleshooting production incidents, and IT Officer exams.",
        how: "Explain deadlock's 4 conditions (mutual exclusion, hold & wait, no preemption, circular wait) and basic Linux troubleshooting commands."
      }],
      ["DBMS, SQL and Normalisation", "Intermediate", {
        answer: "DBMS manages structured data with ACID guarantees; normalisation reduces redundancy (1NF–3NF/BCNF), and SQL queries/updates the data.",
        what: "Keys (Primary, Foreign, Candidate), 1NF/2NF/3NF/BCNF, ACID transactions, indexing, and SQL joins/subqueries.",
        why: "Core banking systems are built on relational databases where consistency cannot be compromised.",
        how: "Explain 3NF simply: no non-key column should depend on another non-key column—and note when controlled denormalisation helps read speed."
      }],
      ["Data Structures and Algorithms", "Intermediate", {
        answer: "Data structures organise data for efficient access (arrays, hash maps, trees, graphs), and algorithms solve problems with optimal time and space complexity.",
        what: "Arrays, HashMaps, Stacks/Queues, Trees, Graphs, sorting/searching, and Big-O complexity.",
        why: "Tests problem-solving clarity and ability to write efficient code.",
        how: "Always state time and space complexity (Big-O) of your approach and check edge cases (empty input, duplicates)."
      }],
      ["Python and JavaScript Fundamentals", "Beginner", {
        answer: "Python excels at scripting, data, and AI backends, while JavaScript powers interactive web frontends and Node.js APIs.",
        what: "Data types, functions, OOP basics, error handling, async concepts, and clean modular code.",
        why: "Many SO IT/AI roles expect versatility across backend scripting and web interfaces.",
        how: "Compare Python's synchronous/GIL model vs JavaScript's event-loop concurrency clearly."
      }],
      ["Cybersecurity, Encryption and IAM", "Intermediate", {
        answer: "Cybersecurity protects systems via encryption (in transit and at rest), IAM (least-privilege access), and defence against OWASP threats.",
        what: "Symmetric (AES) vs Asymmetric (RSA) encryption, hashing (SHA/bcrypt), MFA, RBAC, SQL injection, and XSS/CSRF.",
        why: "Banks are high-value targets; security awareness is mandatory for every IT/AI officer.",
        how: "Explain preventing SQL injection with parameterised queries and protecting passwords with salted hashing, never plain encryption."
      }],
      ["Cloud Computing and Virtualisation", "Intermediate", {
        answer: "Virtualisation runs multiple isolated OS instances on one physical server, while cloud computing delivers on-demand compute, storage, and managed services.",
        what: "IaaS/PaaS/SaaS, VMs vs containers, VPC/subnets, autoscaling, and backup/disaster recovery (RTO/RPO).",
        why: "Modern banks run hybrid or private/public cloud workloads for scalability and resilience.",
        how: "Explain VM vs container: VMs virtualise hardware with a full guest OS; containers share the host kernel and start in seconds."
      }],
      ["AI, ML and Generative AI Basics", "Intermediate", {
        answer: "AI is the broad goal of intelligent systems, ML learns patterns from data, and GenAI creates new text, code, or insights using foundation models.",
        what: "Supervised/unsupervised ML, neural networks, LLMs, RAG, and practical banking use cases.",
        why: "Banks increasingly test GenAI awareness alongside traditional IT fundamentals.",
        how: "Give concrete banking examples: ML for credit scoring/fraud, GenAI+RAG for internal policy search and customer support."
      }],
      ["APIs, Microservices and System Design", "Advanced", {
        answer: "APIs define clean service contracts, microservices decouple domain modules, and system design ensures reliability, scalability, and fault tolerance.",
        what: "RESTful APIs, rate limiting, caching, message queues, high availability, and graceful degradation.",
        why: "Digital banking services must stay up 24x7 even when one downstream service slows down.",
        how: "Mention timeouts, retries with exponential backoff, circuit breakers, and idempotency keys for payment APIs."
      }],
      ["Banking Awareness and RBI", "Beginner", {
        answer: "Understanding bank balance sheets, RBI regulations, priority sector lending, and compliance norms helps align IT/AI projects with bank goals.",
        what: "RBI role, Repo/CRR/SLR, NPA classification, KYC/AML, and financial inclusion.",
        why: "Public sector bank interviews test whether technical candidates understand the banking domain.",
        how: "Keep 3–4 recent RBI digital initiatives or banking terms ready to connect with your tech answers."
      }],
      ["Digital Payments, UPI and FinTech", "Beginner", {
        answer: "India's digital payment stack (UPI, IMPS, AEPS, BBPS) enables instant, low-cost, interoperable transactions regulated by NPCI and RBI.",
        what: "UPI architecture (PSP, NPCI, issuer/acquirer banks), IMPS/NEFT/RTGS differences, and CBDC (e-Rupee).",
        why: "UPI and digital channels generate the highest transaction volume and fraud-monitoring needs in Indian banks.",
        how: "Explain NEFT (half-hourly batches) vs RTGS (real-time high value) vs IMPS/UPI (24x7 instant retail)."
      }],
      ["Technical Interview and HR", "Intermediate", {
        answer: "Combine crisp technical fundamentals with calm communication, honest gaps acknowledgement, and genuine motivation for banking.",
        what: "Self-introduction, project deep-dive, scenario questions, and behavioural fit.",
        why: "Panels hire officers they can trust with critical systems and team leadership.",
        how: "If you don't know a niche fact, state what you do know and how you'd verify it—never bluff in a bank interview."
      }]
    ]
  }
};

const questions = [
  {q:"Which statement best describes Retrieval-Augmented Generation (RAG)?",o:["It trains an LLM from scratch for every question","It retrieves relevant external information and provides it as context to an LLM","It replaces the language model with a relational database","It only reduces the number of model parameters"],a:1,e:"RAG retrieves relevant knowledge at query time and grounds the model's response in that context."},
  {q:"What does precision measure in a classification model?",o:["How many actual positives were found","How many predicted positives are actually positive","The total number of correct predictions","The average training loss"],a:1,e:"Precision = TP / (TP + FP). It answers: of the items predicted positive, how many were truly positive?"},
  {q:"In Node.js, what is the event loop mainly responsible for?",o:["Compiling JavaScript to machine code","Managing asynchronous callbacks and non-blocking operations","Creating a new process for every request","Replacing the operating system scheduler"],a:1,e:"The event loop coordinates callback execution and asynchronous I/O so Node.js can handle many concurrent operations."},
  {q:"What is the main purpose of a Docker image?",o:["A running isolated process","A template used to create containers","A virtual machine hypervisor","A cloud load balancer"],a:1,e:"An image is an immutable template containing application code and dependencies; a container is a running instance."},
  {q:"Which SQL clause filters groups after aggregation?",o:["WHERE","ORDER BY","HAVING","LIMIT"],a:2,e:"WHERE filters rows before grouping; HAVING filters grouped results after aggregation."}
];

const flashes = [
  {
    q: "What is the difference between an AI model and an AI agent?",
    answer: "A model generates predictions or text in a single pass. An agent uses a model inside a goal-directed loop—planning steps, calling tools, observing outputs, and deciding what to do next.",
    what: "Model = stateless predictor/generator; Agent = model + loop + tools + memory + control logic.",
    why: "Tests whether you understand modern agentic systems vs simple single-turn LLM calls.",
    how: "Explain with an example: a model answers a question; an agent searches a DB, calls a calculator API, checks the result, and then replies."
  },
  {
    q: "What is the difference between precision and recall?",
    answer: "Precision measures accuracy of positive predictions: TP/(TP+FP). Recall measures coverage of actual positives: TP/(TP+FN). Choose based on whether false positives or false negatives cost more.",
    what: "Precision = quality of positive alerts; Recall = completeness of catching real positives.",
    why: "Crucial in imbalanced banking datasets like fraud detection or loan default.",
    how: "Say: in fraud detection, missing fraud (low recall) is costly, while blocking too many genuine users (low precision) hurts UX—so we tune thresholds and monitor F1/PR-AUC."
  },
  {
    q: "Explain Docker image versus container.",
    answer: "A Docker image is a read-only, packaged template containing code, runtime, and dependencies. A container is a live, isolated running instance created from that image.",
    what: "Image = class/blueprint on disk; Container = running object/process.",
    why: "Fundamental DevOps question for backend and AI deployment roles.",
    how: "Mention that multiple containers can run from one image, and data that must survive container restarts goes into Docker volumes."
  },
  {
    q: "How would you improve a RAG system with poor answer quality?",
    answer: "Diagnose retrieval before blaming the LLM: inspect retrieved chunks, tune chunk size/overlap, add metadata filtering, use hybrid search (vector + BM25) with reranking, and evaluate faithfulness.",
    what: "Systematic debugging across ingestion, retrieval, reranking, and generation.",
    why: "Most RAG failures happen because the right context was never retrieved.",
    how: "Walk through 4 steps: 1) inspect top-k chunks, 2) improve chunking + metadata, 3) add hybrid search + cross-encoder reranker, 4) measure with an eval set."
  },
  {
    q: "What is the difference between SQL WHERE and HAVING?",
    answer: "WHERE filters individual rows before grouping happens; HAVING filters grouped rows after GROUP BY and aggregate functions like COUNT or SUM.",
    what: "WHERE = row-level filter; HAVING = group-level filter.",
    why: "Frequently asked in SBI/UCO/PSB SQL rounds.",
    how: "Give a quick example: WHERE status = 'SUCCESS' filters transactions first; HAVING SUM(amount) > 50000 filters high-value customers after GROUP BY."
  },
  {
    q: "What is the Node.js Event Loop and what blocks it?",
    answer: "The event loop allows Node.js to handle concurrent I/O on a single main thread using non-blocking callbacks. Heavy synchronous CPU work blocks it for all users.",
    what: "Single-threaded loop coordinating timers, I/O callbacks, and Promise microtasks.",
    why: "Core question for NeGD Full Stack / Senior Backend roles.",
    how: "Explain offloading CPU-heavy tasks (image/PDF processing, large JSON parsing, crypto) to Worker Threads or background queues."
  },
  {
    q: "What is Overfitting and how do you prevent it?",
    answer: "Overfitting occurs when a model memorises noise in training data and performs poorly on unseen data. Prevent it with cross-validation, regularisation (L1/L2), simpler models, and more/better data.",
    what: "High training accuracy + low validation/test accuracy (high variance).",
    why: "Overfit models fail badly in production banking environments.",
    how: "Mention using Stratified K-Fold CV, L1/L2 regularisation, early stopping, and checking for data leakage."
  },
  {
    q: "What is the difference between Authentication and Authorisation?",
    answer: "Authentication verifies who the user is (login/JWT/OTP); Authorisation verifies what that authenticated user is allowed to access (roles/permissions).",
    what: "AuthN = identity ('Who are you?'); AuthZ = permissions ('What can you do?').",
    why: "Essential security concept for APIs, banking portals, and microservices.",
    how: "Explain how JWT verifies identity first in auth middleware, and RBAC/policy middleware then checks admin or user permissions."
  }
];

const mockQuestions = {
  ai: [
    {
      q: "Please introduce yourself and explain how your backend experience connects with AI engineering.",
      answer: "I have over nine years of backend engineering experience, mainly with Node.js, APIs, databases and cloud systems. I have extended that foundation into Python and GenAI, working with LLM applications, RAG, agent workflows and voice AI. I focus on reliable architecture, retrieval quality, latency, security and measurable outcomes, which helps me take AI from prototype to production.",
      answerHi: "Mera 9+ saal ka backend engineering experience hai (Node.js, APIs, databases, cloud). Iske saath maine Python aur GenAI—jaise LLM apps, RAG, AI agents aur Voice AI—par practical kaam kiya hai. Meri strength yahi hai ki main solid backend architecture ko AI ke saath jodkar reliable, fast aur secure production systems bana sakta hoon.",
      what: "A crisp 60–90 second pitch connecting your 9+ years of backend engineering with modern AI/GenAI delivery.",
      why: "Interviewers want to know you are not just calling an API—you can build scalable, secure, observable AI systems.",
      how: "Follow Past (Backend foundation) -> Present (Python, RAG, Agents, Voice AI) -> Value (production reliability, latency, security)."
    },
    {
      q: "Explain a production-ready RAG architecture. How would you evaluate retrieval quality?",
      answer: "A production RAG system has two pipelines: an offline ingestion pipeline (parse, clean, chunk with metadata, embed, and index into a vector + keyword store) and an online query pipeline (query rewrite, hybrid search, cross-encoder reranking, grounded prompt with citations, and guardrails). To evaluate retrieval, I build a golden Q&A dataset and measure Context Recall, Context Precision, and MRR/NDCG before checking answer faithfulness.",
      answerHi: "Production RAG mein do pipelines hoti hain: 1) Ingestion (documents parse, chunk + metadata, embed karke vector + BM25 index mein store karna), 2) Query (hybrid search, reranker se top chunks nikalna, aur grounded prompt se citation ke saath answer dena). Retrieval evaluate karne ke liye golden test set par Context Recall, Context Precision aur Faithfulness measure karte hain.",
      what: "End-to-end RAG system covering ingestion, hybrid retrieval, reranking, grounding, and evaluation metrics.",
      why: "Most candidates only explain basic vector search; production roles require hybrid search, reranking, and measurable evals.",
      how: "Draw the two pipelines verbally (Ingestion vs Query), mention BM25 + Vector + Reranker, and name specific eval metrics (Recall@K, Faithfulness)."
    },
    {
      q: "How would you design a voice AI agent with STT, an LLM agent and streaming TTS?",
      answer: "I would connect the client via WebRTC or WebSockets to keep audio latency low. Voice Activity Detection (VAD) detects speech boundaries and streams audio to a streaming STT engine. Once a transcript is ready, the LLM agent streams tokens sentence-by-sentence directly into a streaming TTS engine. I also handle barge-in so if the user speaks mid-response, the server cancels current TTS playback immediately.",
      answerHi: "Low latency ke liye WebRTC ya WebSocket use karenge. VAD user ke bolne ka start/end detect karke streaming STT ko audio bhejta hai. Transcript milte hi LLM tokens sentence-by-sentence streaming TTS ko bheje jaate hain taaki turant awaaz aaye. Barge-in handling bhi lagate hain taaki user beech mein bole toh purana audio turant stop ho jaaye.",
      what: "Real-time bidirectional voice pipeline: Audio -> VAD -> Streaming STT -> LLM -> Sentence-chunked Streaming TTS.",
      why: "Voice AI fails if turn-around latency exceeds ~1.5s or if interruptions aren't handled.",
      how: "Highlight 3 key engineering tricks: streaming at every stage, sentence-level chunking to TTS, and barge-in cancellation."
    },
    {
      q: "How do you control latency and cost in an LLM application?",
      answer: "I control latency and cost by routing simple tasks (classification, intent detection) to smaller/faster models, using prompt caching and semantic caching for repeated queries, trimming conversation history, keeping retrieved chunks concise, and streaming responses so Time-to-First-Token feels instant. I also track token usage and cost per request via observability logs.",
      answerHi: "Latency aur cost control karne ke liye: simple tasks ko chhote/fast models par route karte hain, repeated queries par semantic/prompt caching lagate hain, context aur chunks ko concise rakhte hain, aur streaming use karte hain taaki user ko turant response dikhe. Saath hi har request ke tokens aur cost ko monitor karte hain.",
      what: "Practical optimisation levers: model routing, caching, context budgeting, streaming, and token observability.",
      why: "Unoptimised LLM apps become slow and expensive very quickly at scale.",
      how: "Give a concrete layered approach: Cache first -> Route by complexity -> Minimise prompt tokens -> Stream output."
    }
  ],
  backend: [
    {
      q: "Explain the Node.js event loop and how you handle CPU-intensive tasks.",
      answer: "Node.js runs JavaScript on a single main thread using the event loop and delegates async I/O to libuv's thread pool or OS kernel. This makes it great for I/O-bound APIs, but CPU-heavy work like PDF generation, image processing, or heavy loops blocks the event loop for all users. I offload CPU tasks to Worker Threads, separate microservices, or async job queues like BullMQ/Redis.",
      answerHi: "Node.js single main thread par event loop chalata hai aur async I/O ko libuv/OS ko de deta hai. Isliye I/O-heavy APIs fast chalti hain, lekin agar heavy CPU kaam (jaise PDF/image processing ya bada loop) main thread par chalega toh sabhi requests block ho jayengi. Ise Worker Threads ya Redis/BullMQ queue mein offload karte hain.",
      what: "Non-blocking event loop mechanics and strategies to prevent main-thread starvation.",
      why: "Tests deep understanding of Node.js concurrency beyond basic Express routing.",
      how: "Define event loop briefly -> state the blocking problem -> give 2 solutions (Worker Threads for inline CPU, Queue + Worker for async jobs)."
    },
    {
      q: "Design a highly available REST API for 200,000+ users.",
      answer: "I start by clarifying read/write ratio and SLAs, then put stateless Node.js/API instances behind a load balancer with autoscaling. I add Redis caching for hot reads, database indexing plus read replicas for heavy read traffic, rate limiting to prevent abuse, and message queues for slow background tasks like emails or reports. Health checks, structured logging, and zero-downtime deployments ensure high availability.",
      answerHi: "Pehle requirements aur read/write ratio clear karenge. Phir stateless API servers ko Load Balancer aur autoscaling ke peeche rakhenge. Hot reads ke liye Redis cache, database mein proper indexing + read replicas, API rate limiting, aur heavy/slow kaam ke liye async message queue use karenge. Health checks aur monitoring se high availability ensure hogi.",
      what: "Scalable, fault-tolerant API architecture for 200k+ users.",
      why: "Evaluates system design thinking: bottlenecks, statelessness, caching, and resilience.",
      how: "Structure as: Clarify requirements -> Stateless app tier + LB -> Cache + DB scaling -> Async queues + Observability."
    },
    {
      q: "How would you use Redis safely for caching and session management?",
      answer: "For caching, I use the cache-aside pattern with explicit TTLs so stale data expires automatically, and invalidate keys on writes. I protect against cache stampedes with short locks or jittered TTLs. For sessions, I store signed/opaque session IDs in HttpOnly Secure cookies, enable Redis persistence/replication if needed, and keep payloads small with clear eviction policies.",
      answerHi: "Caching ke liye cache-aside pattern aur proper TTL lagate hain taaki purana data auto-expire ho, aur write par cache invalidate karte hain. Cache stampede se bachne ke liye jittered TTL ya lock use karte hain. Sessions ke liye HttpOnly Secure cookie mein session ID rakhte hain aur Redis mein small payload + expiry set karte hain.",
      what: "Safe Redis patterns: cache-aside, TTLs, invalidation, stampede prevention, and secure session storage.",
      why: "Naive caching causes stale data, memory bloat, or outages when Redis restarts.",
      how: "Cover both use cases separately (Caching vs Sessions) and mention what happens if Redis is temporarily unavailable (graceful fallback)."
    },
    {
      q: "Describe a production incident you solved and what you learned.",
      answer: "In a production API slowdown, latency spiked during peak hours. Checking logs and DB metrics revealed an unindexed query doing full table scans inside a frequently called endpoint. I added a composite index and short-TTL caching, which brought p95 latency back under 100ms. My key takeaway was to run EXPLAIN ANALYZE in staging and set automated latency alerts before users notice.",
      answerHi: "Ek baar peak hours mein API latency kaafi badh gayi thi. Logs aur DB metrics check karne par pata chala ki ek frequent endpoint par unindexed query full table scan kar rahi thi. Humne composite index add kiya aur short-TTL cache lagaya, jisse p95 latency 100ms ke andar aa gayi. Learning yeh rahi ki staging mein EXPLAIN ANALYZE aur latency alerts hamesha hone chahiye.",
      what: "A structured STAR story about diagnosing and fixing a real production issue.",
      why: "Shows ownership, calm debugging under pressure, and engineering maturity.",
      how: "Use STAR: Situation (peak slowdown) -> Task (find root cause) -> Action (metrics/EXPLAIN -> index + cache) -> Result + Prevention."
    }
  ],
  bank: [
    {
      q: "How can AI/ML improve fraud detection in a bank?",
      answer: "AI/ML detects subtle, multi-feature fraud patterns in real time—such as unusual transaction velocity, location/device shifts, and merchant anomalies—far better than static rules alone. Combining supervised models (trained on confirmed fraud) with unsupervised anomaly detection catches both known and emerging fraud, while risk scores help analysts prioritise high-risk alerts and reduce false positives for genuine customers.",
      answerHi: "AI/ML static rules ke mukable real-time mein complex fraud patterns (jaise sudden transaction velocity, naya device/location, unusual merchant) pakad sakta hai. Supervised models known fraud pakadte hain aur unsupervised anomaly detection naye tareeke pakadta hai. Isse genuine customers ke false blocks kam hote hain aur analysts high-risk alerts par focus kar paate hain.",
      what: "Hybrid ML approach (supervised + anomaly detection + velocity features) for real-time banking fraud.",
      why: "Top banking AI use case tested in SBI, UCO, and PSB interviews.",
      how: "Mention: real-time latency (<100ms), class imbalance handling, reducing false positives, and human review for borderline cases."
    },
    {
      q: "Explain credit-risk prediction and the importance of model explainability.",
      answer: "Credit-risk models estimate the probability that a borrower will default using income, credit history, repayment behaviour, and debt ratios. In banking, explainability is mandatory—not optional—because regulators require auditability, credit officers need clear reasons to approve or reject loans, and customers have a right to know why an application was declined. Tools like Logistic Regression scorecards or tree models with SHAP values provide this transparency.",
      answerHi: "Credit-risk model income, credit history aur debt ratio ke basis par default probability (PD) predict karta hai. Banking mein explainability bahut zaroori hai kyunki RBI/regulators ko auditability chahiye, credit officers ko decision samajhna hota hai, aur customer ko rejection ka reason batana padta hai. Isliye Logistic Regression scorecards ya SHAP values use kiye jaate hain.",
      what: "Predicting Probability of Default (PD) with transparent, auditable reasoning.",
      why: "Banks cannot deploy black-box models for lending decisions due to regulatory and fairness rules.",
      how: "Connect PD prediction directly to SHAP/scorecards and regulatory compliance."
    },
    {
      q: "What are KYC, AML and the role of RBI in banking regulation?",
      answer: "KYC (Know Your Customer) verifies a customer's identity and risk profile during onboarding and periodically thereafter. AML (Anti-Money Laundering) monitors transactions to detect and report suspicious financial flows. The RBI regulates Indian banks by setting KYC/AML master directions, capital adequacy norms, digital lending rules, and monetary policy to keep the financial system safe and stable.",
      answerHi: "KYC (Know Your Customer) onboarding ke time aur baad mein customer ki identity verify karta hai. AML (Anti-Money Laundering) suspicious transactions ko monitor aur report karta hai. RBI India ke banking system ka regulator hai jo KYC/AML guidelines, capital norms, digital lending rules aur monetary policy set karta hai.",
      what: "Core banking compliance pillars (KYC, AML) and RBI's supervisory role.",
      why: "Every bank specialist officer must know compliance boundaries before building tech or AI.",
      how: "Give crisp 1-line definitions for each (KYC, AML, RBI) and mention how AI helps reduce false-positive AML alerts."
    },
    {
      q: "How would you protect customer data in an AI application?",
      answer: "I would enforce data minimisation and mask or tokenise PII (like Aadhaar, PAN, account numbers) before any data reaches an LLM or training pipeline. Data should be encrypted in transit (TLS) and at rest, access controlled via strict RBAC, and ideally run on private/on-prem or zero-data-retention enterprise endpoints so customer data is never used to train external public models.",
      answerHi: "Sabse pehle PII (Aadhaar, PAN, account number) ko mask ya tokenise karenge taaki sensitive data LLM tak na jaaye. Data transit (TLS) aur rest par encrypted rahega, strict RBAC access control hoga, aur bank ke private/on-prem ya zero-retention enterprise endpoints use karenge taaki customer data external models train karne mein use na ho.",
      what: "Privacy-by-design controls: PII masking, encryption, RBAC, and private/zero-retention inference.",
      why: "Data privacy and RBI data localisation are top concerns for banks adopting GenAI.",
      how: "List 4 concrete layers: PII redaction -> Encryption + RBAC -> Private/Zero-retention hosting -> Audit logging."
    }
  ],
  fullstack: [
    {
      q: "Design a full-stack application using React, Node.js and a relational database.",
      answer: "I would structure it into three clean layers: a React frontend managing UI state and calling REST APIs, a Node.js/Express backend handling authentication, validation, and business logic, and a PostgreSQL/MySQL database enforcing relational integrity with foreign keys and transactions. I'd add Docker for consistent environments, Redis if caching is needed, and automated tests in CI/CD.",
      answerHi: "Application ko 3 layers mein banayenge: React frontend (UI aur state management), Node.js/Express backend (auth, validation, business logic), aur PostgreSQL/MySQL relational database (foreign keys, ACID transactions). Deployment ke liye Docker, fast reads ke liye Redis aur CI/CD tests add karenge.",
      what: "Clean 3-tier web architecture with clear separation of concerns.",
      why: "Tests whether you can connect frontend, backend, and database into a maintainable product.",
      how: "Walk top-down: Client (React) -> API Gateway/Backend (Node + validation + auth) -> DB (Postgres + indexes) -> Deployment."
    },
    {
      q: "How do you secure REST APIs?",
      answer: "I secure REST APIs in layers: HTTPS/TLS everywhere, strong authentication (short-lived JWTs or HttpOnly session cookies) with RBAC authorisation, strict input validation using schemas (Zod/Joi) to prevent injection, parameterised SQL queries, rate limiting, CORS restrictions, and hiding internal stack traces in error responses.",
      answerHi: "REST APIs ko layers mein secure karte hain: HTTPS/TLS, strong auth (short-lived JWT ya HttpOnly cookies) + RBAC, Zod/Joi se input validation, parameterised SQL queries (SQL injection se bachne ke liye), rate limiting, strict CORS, aur clean error messages bina internal details leak kiye.",
      what: "Defence-in-depth API security checklist covering transport, auth, input, and abuse prevention.",
      why: "API vulnerabilities are the most common security risks in web applications.",
      how: "Group your answer into 4 buckets: Transport (HTTPS/CORS), Auth (JWT/RBAC), Input (Validation/Parameterised SQL), and Abuse (Rate limit/Headers)."
    },
    {
      q: "Explain database indexing and how you investigate a slow query.",
      answer: "A database index is typically a B-Tree structure that lets the database locate rows quickly without scanning the entire table, though it adds slight overhead to writes. To investigate a slow query, I check slow-query logs, run EXPLAIN ANALYZE to see if it's doing a sequential scan or expensive join, and then add a targeted index, rewrite N+1 queries, or paginate large results.",
      answerHi: "Database index (mostly B-Tree) ek lookup structure hai jo bina poori table scan kiye fast rows dhoondhta hai, haalanki writes par thoda overhead aata hai. Slow query debug karne ke liye slow-query logs aur EXPLAIN ANALYZE dekhte hain—agar sequential scan ya N+1 query dikhe toh targeted index add karte hain ya query optimise karte hain.",
      what: "How B-Tree indexes work + step-by-step slow-query debugging workflow.",
      why: "Database bottlenecks are the #1 cause of slow full-stack apps.",
      how: "Always mention EXPLAIN ANALYZE and the read-vs-write trade-off of adding too many indexes."
    },
    {
      q: "How would you containerise and deploy your application?",
      answer: "I write multi-stage Dockerfiles to keep images small and secure, use docker-compose for local multi-service development (app + DB + Redis), and push tested images via CI/CD to cloud infrastructure like AWS ECS or a VM behind Nginx with SSL. I externalise secrets via environment variables/secrets manager and configure health checks and log aggregation.",
      answerHi: "Chhoti aur secure image ke liye multi-stage Dockerfile banate hain, local dev ke liye docker-compose (app + DB + Redis) use karte hain, aur CI/CD ke through tests pass hone par AWS ECS ya Nginx + SSL ke peeche deploy karte hain. Secrets env/secrets manager mein rakhte hain aur health checks + logging lagate hain.",
      what: "Containerisation + CI/CD + production deployment best practices.",
      why: "Shows you can ship and operate software, not just write code locally.",
      how: "Cover: Multi-stage Dockerfile -> Compose locally -> CI/CD build & test -> Cloud deploy behind reverse proxy with health checks."
    }
  ],
  hr: [
    {
      q: "Tell me about yourself.",
      answer: "I am a backend engineer with over nine years of experience building scalable APIs, databases, and cloud systems, primarily with Node.js and JavaScript. Recently, I have expanded into Python and Generative AI—working on RAG pipelines, AI agents, and Voice AI. I enjoy solving practical engineering problems and am now looking to apply this blend of solid software engineering and AI to high-impact products.",
      answerHi: "Main ek backend engineer hoon jiske paas Node.js, APIs, databases aur cloud systems mein 9+ saal ka experience hai. Haal hi mein maine Python aur Generative AI (RAG, AI agents, Voice AI) par kaam badhaya hai. Mujhe practical engineering problems solve karna pasand hai aur ab main apni engineering aur AI skills ko impactful products mein lagana chahta hoon.",
      what: "Your 60-second professional story: experience, core strengths, recent AI growth, and career goal.",
      why: "Sets the tone for the entire interview; panels judge confidence and clarity here.",
      how: "Keep it structured (Present -> Past -> Future), speak steadily, and avoid reciting your entire resume line by line."
    },
    {
      q: "Why are you interested in this role?",
      answer: "This role brings together two things I care deeply about: reliable large-scale engineering and practical AI adoption. With my background in building production backend systems and my recent work in GenAI and data workflows, I can contribute immediately to core delivery while growing in a domain that serves millions of users.",
      answerHi: "Yeh role meri dono strengths ko jodta hai—reliable large-scale backend engineering aur practical AI. Mere production backend experience aur GenAI ke kaam ki wajah se main day one se contribute kar sakta hoon aur ek aise platform par kaam kar sakta hoon jo lakhon-karodon logon ko serve karta hai.",
      what: "Connecting your specific skills to the organisation's mission and scale.",
      why: "Panels want to see genuine interest and role fit, not a generic answer.",
      how: "Mention 1 thing about their domain/scale + 2 strengths you bring + how you want to grow."
    },
    {
      q: "Describe a difficult problem you solved with a team.",
      answer: "On a tight release deadline, our integration with an external service kept failing under load due to timeouts and duplicate retries. I partnered with the frontend and QA leads to trace the exact failure point, implemented idempotency keys and exponential backoff on the backend, and added clear status feedback in the UI. We shipped on time and eliminated duplicate records.",
      answerHi: "Ek tight deadline par external service integration load ke time timeout aur duplicate retries ki wajah se fail ho raha tha. Maine frontend aur QA team ke saath milkar root cause trace kiya, backend par idempotency keys aur exponential backoff lagaya, aur UI mein clear status dikhaya. Humne time par release kiya aur duplicate errors zero ho gaye.",
      what: "A teamwork + problem-solving story showing collaboration without blame.",
      why: "Tests communication, ownership, and how you handle pressure with teammates.",
      how: "Use STAR and emphasise 'we' for team effort and 'I' for your specific technical contribution."
    },
    {
      q: "What is one professional skill you are currently improving?",
      answer: "I am actively strengthening my structured communication in English—specifically explaining complex AI and system design architectures concisely within 1–2 minutes—alongside deepening my hands-on evaluation skills for production LLM systems.",
      answerHi: "Main apni English communication ko aur crisp bana raha hoon—khaaskar complex AI aur system design concepts ko 1–2 minute mein clearly explain karna—aur saath hi production LLM evaluation techniques par kaam kar raha hoon.",
      what: "An honest, growth-oriented answer showing self-awareness and active effort.",
      why: "Checks humility and continuous learning mindset.",
      how: "Pick a real skill you are already practising (like concise spoken explanations) and mention the concrete habit you use to improve it."
    }
  ]
};

let selected = "sbi", qIndex = 0, fIndex = 0, mockIndex = 0;
const openTopics = new Set();
const $ = id => document.getElementById(id);

function esc(str) {
  return String(str).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function renderWWH(item, answerText, answerLabel = "Interview Answer") {
  return `
    ${answerText ? `<div class="answer-summary"><b>${esc(answerLabel)}:</b> ${esc(answerText)}</div>` : ""}
    <div class="wwh-grid">
      <div class="wwh-box"><b>What</b>${esc(item.what)}</div>
      <div class="wwh-box"><b>Why</b>${esc(item.why)}</div>
      <div class="wwh-box"><b>How</b>${esc(item.how)}</div>
    </div>
  `;
}

function getDone() {
  try { return JSON.parse(localStorage.getItem("aia_done") || "[]"); } catch (e) { return []; }
}

function setDone(arr) {
  localStorage.setItem("aia_done", JSON.stringify(arr));
  updateProgress();
}

function updateProgress() {
  const d = getDone();
  $("completedCount").textContent = d.length;
  const total = Object.values(tracks).reduce((n, t) => n + t.topics.length, 0);
  $("overallProgress").style.width = Math.min(100, (d.length / total) * 100) + "%";
}

function renderTopics() {
  const t = tracks[selected];
  const search = $("topicSearch").value.toLowerCase();
  const level = $("levelFilter").value;
  const done = getDone();

  $("selectedExamTitle").textContent = t.title;
  $("topicCount").textContent = t.topics.length + " topics";
  $("focusTitle").textContent = t.focus;
  $("focusDescription").textContent = t.desc;

  const arr = t.topics
    .map((x, i) => ({ x, i }))
    .filter(v => v.x[0].toLowerCase().includes(search) && (level === "all" || v.x[1] === level));

  $("topicList").innerHTML = arr.length
    ? arr.map(({ x, i }) => {
        const key = selected + "-" + i;
        const isOpen = openTopics.has(key);
        const guide = x[2];
        return `
          <div class="topic-card">
            <div class="topic-item">
              <input type="checkbox" data-key="${key}" ${done.includes(key) ? "checked" : ""}>
              <div>
                <b>${esc(x[0])}</b>
                <small>${selected.toUpperCase()} learning path</small>
              </div>
              <div class="topic-actions">
                <span class="level">${esc(x[1])}</span>
                <button type="button" class="topic-toggle" data-toggle="${key}">${isOpen ? "Hide" : "Why / What / How"}</button>
              </div>
            </div>
            <div class="topic-detail ${isOpen ? "" : "hidden"}" id="detail-${key}">
              ${renderWWH(guide, guide.answer, "Answer")}
            </div>
          </div>
        `;
      }).join("")
    : '<p class="muted">No matching topics. Try another search.</p>';

  document.querySelectorAll(".topic-item input").forEach(el =>
    el.addEventListener("change", () => {
      const d = getDone(), k = el.dataset.key;
      setDone(el.checked ? [...new Set([...d, k])] : d.filter(x => x !== k));
    })
  );

  document.querySelectorAll(".topic-toggle").forEach(btn =>
    btn.addEventListener("click", () => {
      const k = btn.dataset.toggle;
      const box = $("detail-" + k);
      if (openTopics.has(k)) {
        openTopics.delete(k);
        box.classList.add("hidden");
        btn.textContent = "Why / What / How";
      } else {
        openTopics.add(k);
        box.classList.remove("hidden");
        btn.textContent = "Hide";
      }
    })
  );
}

$("examGrid").addEventListener("click", e => {
  const b = e.target.closest("[data-exam]");
  if (!b) return;
  selected = b.dataset.exam;
  document.querySelectorAll(".exam-card").forEach(x => x.classList.toggle("selected", x === b));
  renderTopics();
});

$("topicSearch").addEventListener("input", renderTopics);
$("levelFilter").addEventListener("change", renderTopics);
$("focusPractice").onclick = () => {
  $("practice").scrollIntoView({ behavior: "smooth" });
  showQuestion();
};

function showQuestion() {
  $("quizQuestion").textContent = questions[qIndex].q;
  $("quizCategory").textContent = selected.toUpperCase();
  $("quizFeedback").textContent = "";
  $("quizOptions").innerHTML = questions[qIndex].o
    .map((o, i) => `<button class="option" data-answer="${i}">${String.fromCharCode(65 + i)}. ${esc(o)}</button>`)
    .join("");
  document.querySelectorAll(".option").forEach(b =>
    b.onclick = () => {
      document.querySelectorAll(".option").forEach(x => (x.disabled = true));
      const right = Number(b.dataset.answer) === questions[qIndex].a;
      b.classList.add(right ? "correct" : "wrong");
      document.querySelectorAll(".option")[questions[qIndex].a].classList.add("correct");
      $("quizFeedback").textContent = (right ? "Correct! " : "Not quite. ") + questions[qIndex].e;
    }
  );
}

$("nextQuestion").onclick = () => {
  qIndex = (qIndex + 1) % questions.length;
  showQuestion();
};

function showFlash() {
  const f = flashes[fIndex];
  $("flashQuestion").textContent = f.q;
  $("flashHint").textContent = "Try to answer in 3–4 sentences before revealing the key points.";
  $("flashAnswer").innerHTML = renderWWH(f, f.answer, "Key Answer");
  $("flashAnswer").classList.add("hidden");
  $("revealFlash").textContent = "Reveal key points";
}

$("revealFlash").onclick = () => {
  $("flashAnswer").classList.toggle("hidden");
  $("revealFlash").textContent = $("flashAnswer").classList.contains("hidden") ? "Reveal key points" : "Hide key points";
};

$("nextFlash").onclick = () => {
  fIndex = (fIndex + 1) % flashes.length;
  showFlash();
};

function getCurrentMock() {
  const type = $("mockType").value;
  const arr = mockQuestions[type];
  return arr[mockIndex % arr.length];
}

function renderSampleAnswer() {
  const item = getCurrentMock();
  const lang = $("answerLanguage").value;
  let answerHtml = "";

  if (lang === "Hindi") {
    answerHtml = `<div class="answer-summary"><b>Sample Answer (Hindi / Hinglish):</b> ${esc(item.answerHi)}</div>`;
  } else if (lang === "Hindi + English") {
    answerHtml = `
      <div class="answer-summary"><b>Sample Answer (English):</b> ${esc(item.answer)}</div>
      <div class="answer-summary"><b>Hindi Explanation:</b> ${esc(item.answerHi)}</div>
    `;
  } else {
    answerHtml = `<div class="answer-summary"><b>Sample Answer (English):</b> ${esc(item.answer)}</div>`;
  }

  $("sampleBox").innerHTML = answerHtml + renderWWH(item, "", "");
}

function showMock() {
  const type = $("mockType").value;
  const arr = mockQuestions[type];
  const item = arr[mockIndex % arr.length];
  $("mockQuestion").textContent = item.q;
  $("mockNumber").textContent = (mockIndex % arr.length) + 1;
  $("mockAnswer").value = "";
  $("reviewBox").classList.add("hidden");
  $("sampleBox").classList.add("hidden");
}

$("mockType").onchange = () => {
  mockIndex = 0;
  showMock();
};

$("answerLanguage").onchange = () => {
  if (!$("sampleBox").classList.contains("hidden")) {
    renderSampleAnswer();
  }
};

$("newMock").onclick = () => {
  mockIndex++;
  showMock();
};

$("reviewAnswer").onclick = () => {
  const a = $("mockAnswer").value.trim();
  if (!a) {
    $("reviewBox").textContent = "Write a few points first. Try: direct answer, explanation, real example, result or trade-off.";
  } else {
    $("reviewBox").innerHTML =
      "<b>Self-review checklist</b><ul><li>Did you answer the question directly?</li><li>Did you explain What, Why, and How in a logical order?</li><li>Did you include a real project/example?</li><li>Did you mention a result, metric or trade-off?</li><li>Was your answer concise and understandable?</li></ul><b>Your word count:</b> " +
      a.split(/\s+/).length +
      " words. Record yourself speaking and listen for clarity.";
  }
  $("reviewBox").classList.remove("hidden");
};

$("showSample").onclick = () => {
  renderSampleAnswer();
  $("sampleBox").classList.remove("hidden");
};

$("copyIntro").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("introText").textContent);
    $("copyIntro").textContent = "Copied ✓";
  } catch (e) {
    $("copyIntro").textContent = "Select and copy the text";
  }
};

$("resetProgress").onclick = () => {
  if (confirm("Reset all topic completion marks on this browser?")) {
    localStorage.removeItem("aia_done");
    renderTopics();
    updateProgress();
  }
};

renderTopics();
updateProgress();
showQuestion();
showFlash();
showMock();
