const tracks = {
  sbi: {
    title: "SBI Specialist Officer",
    focus: "AI / Data Science foundations",
    desc: "Revise Python, ML, SQL and banking awareness. Match every topic with the current official notification.",
    topics: [
      ["Python for Data Science", "Beginner", {
        answer: "Python is the most popular language for data and AI because it is easy to read and has ready-made tools like NumPy and Pandas for working with data.",
        what: "Using Python lists, dictionaries, and libraries like NumPy and Pandas to load, clean, and study data.",
        why: "Banks use Python to build loan-risk models, detect fraud, and automate daily data work quickly.",
        how: "Practice reading CSV or SQL data in Pandas, filtering rows, grouping values, and writing clean functions.",
        terms: [
          { term: "Pandas DataFrame", def: "A Python table (like an Excel sheet in code) for filtering, grouping, and cleaning rows.", example: "df[df['amount'] > 50000] finds all transactions above ₹50,000 in one line." },
          { term: "NumPy Array", def: "A fast list of numbers that does maths on all items at once without slow loops.", example: "Calculating EMI or interest for 10 lakh accounts in milliseconds." }
        ]
      }],
      ["Statistics & Probability", "Intermediate", {
        answer: "Statistics helps us understand past data using averages and spread, while probability helps us guess how likely a future event is.",
        what: "Simple ideas like mean, median, variance, normal curve, Bayes' theorem, and p-value.",
        why: "Every machine learning and banking risk model uses statistics to measure risk and make safe decisions.",
        how: "Be ready to explain mean vs median on salary data, and how probability helps judge fraud alerts.",
        terms: [
          { term: "Mean vs Median", def: "Mean is the normal average; Median is the exact middle value when sorted.", example: "If 4 people earn ₹30k and 1 earns ₹50 lakh, Mean looks huge (~₹10L) while Median stays ₹30k." },
          { term: "Bayes' Theorem", def: "Updating the chance of an event when you get new evidence.", example: "A ₹75,000 card swipe is normal, but if it happens at 3 AM from a new country, fraud chance jumps." }
        ]
      }],
      ["Supervised and Unsupervised Learning", "Beginner", {
        answer: "Supervised learning learns from examples that already have answers, while unsupervised learning finds hidden groups in data that has no labels.",
        what: "Supervised = predicting known labels (like fraud or not). Unsupervised = grouping similar items without labels.",
        why: "Interviewers check if you know which method fits which banking problem.",
        how: "Give one easy example for each: predicting loan default is supervised; grouping customers by spending style is unsupervised.",
        terms: [
          { term: "Supervised Learning (With Teacher)", def: "Model gets past data + correct answer (Label) and predicts labels for new data.", example: "Past data: ₹50,000 + Unknown location = Fraud. New ₹75,000 + Unknown -> predicts Fraud." },
          { term: "Unsupervised Learning (No Labels)", def: "Model gets raw data with no answers and groups similar customers on its own.", example: "Grouping High Spenders for Premium Credit Cards and High Savers for FD offers." }
        ]
      }],
      ["Regression and Classification", "Intermediate", {
        answer: "Regression predicts a number (like loan amount or house price), while classification predicts a category (like Yes/No or Fraud/Safe).",
        what: "Linear Regression for numbers; Logistic Regression and Decision Trees for categories.",
        why: "These are the most common models asked in almost every SBI SO Data Science interview.",
        how: "Explain simply: linear regression draws a best-fit line for numbers; logistic regression gives a 0 to 1 probability for Yes/No.",
        terms: [
          { term: "Regression (Predicts a Number)", def: "Outputs a continuous number based on input features.", example: "Predicting a house price (₹65 lakh) or maximum safe loan amount (₹8.5 lakh)." },
          { term: "Classification (Predicts a Category)", def: "Outputs a class label or Yes/No probability.", example: "Predicting Email = Spam/Not Spam or Loan = Approve/Reject." }
        ]
      }],
      ["Model Evaluation: Precision, Recall, F1", "Intermediate", {
        answer: "Precision checks how many of our positive alerts were actually right. Recall checks how many real positives we caught. F1 combines both into one score.",
        what: "Measures from a confusion matrix: Precision = right alerts out of total alerts; Recall = caught cases out of total real cases.",
        why: "Normal accuracy is misleading in banking because fraud is rare (maybe 1% of all transactions).",
        how: "Say: for fraud, we care more about Recall so we don't miss real fraud, while keeping Precision high enough so genuine users aren't blocked.",
        terms: [
          { term: "Precision", def: "Out of all alerts the model raised, how many were truly fraud?", example: "If model flags 10 transactions and 8 are real fraud, Precision = 80%." },
          { term: "Recall", def: "Out of all real frauds that happened, how many did the model catch?", example: "If 10 real frauds happened and model caught 9, Recall = 90%." }
        ]
      }],
      ["Feature Engineering", "Advanced", {
        answer: "Feature engineering means turning raw data into smarter columns so the machine learning model can learn patterns much better.",
        what: "Filling missing values, turning text categories into numbers, scaling values, and creating useful new columns like EMI-to-income ratio.",
        why: "In banking tables, creating the right features often improves results more than changing the model.",
        how: "Share one real example: creating a 'number of transactions in last 1 hour' feature to catch sudden card fraud.",
        terms: [
          { term: "Derived Feature", def: "Creating a new meaningful column from existing columns.", example: "Instead of just Salary and EMI separately, creating EMI_to_Income = EMI / Salary." },
          { term: "One-Hot Encoding", def: "Turning text categories into 0/1 columns so ML models can read them.", example: "City = Delhi/Mumbai becomes is_Delhi (1/0) and is_Mumbai (1/0)." }
        ]
      }],
      ["SQL Joins, Aggregation and Window Functions", "Intermediate", {
        answer: "SQL joins combine data from multiple tables, GROUP BY summarises rows into totals or counts, and window functions calculate rankings or running totals without collapsing rows.",
        what: "INNER/LEFT JOIN, GROUP BY + HAVING, and OVER(PARTITION BY ...) functions like ROW_NUMBER and RANK.",
        why: "Banking data sits in relational databases, so SQL questions are almost guaranteed in interviews.",
        how: "Practice finding the 2nd highest transaction per customer using DENSE_RANK() and filtering totals using HAVING.",
        terms: [
          { term: "INNER vs LEFT JOIN", def: "INNER returns only matching rows in both tables; LEFT keeps all rows from the left table even if no match.", example: "LEFT JOIN Customers with Loans shows all customers, including those with zero loans." },
          { term: "Window Function (DENSE_RANK)", def: "Ranks rows inside each group without merging rows into one.", example: "Finding each customer's top 2 highest UPI payments without losing transaction rows." }
        ]
      }],
      ["Data Cleaning and EDA", "Intermediate", {
        answer: "Data cleaning and EDA mean checking the data first to fix missing values, duplicates, and weird numbers before training any model.",
        what: "Checking column types, empty cells, duplicate rows, outliers, and how balanced the target column is.",
        why: "If the input data is messy or wrong, the model's predictions will also be wrong.",
        how: "Explain your simple checklist: check missing values, remove duplicates, look for extreme outliers, and check class balance.",
        terms: [
          { term: "Outlier", def: "An extreme value very far from normal data (could be an error or real fraud).", example: "Customer age = 250 years (data error) vs ₹10 lakh swipe at 2 AM (real anomaly)." },
          { term: "Class Imbalance", def: "When one outcome is huge (99% Safe) and the other is tiny (1% Fraud).", example: "If a model blindly says 'Safe' for everyone, it gets 99% accuracy but catches 0 frauds!" }
        ]
      }],
      ["Banking Products and Digital Banking", "Beginner", {
        answer: "Core banking covers accounts, loans, and cards, while digital banking lets customers use them anytime through UPI, mobile apps like YONO, and internet banking.",
        what: "Savings/Current accounts (CASA), home/personal loans, UPI, IMPS, NEFT/RTGS, and digital KYC.",
        why: "Banks want tech officers to understand the actual products they will build software or AI for.",
        how: "Connect your tech skills to bank products—for example, personalising app offers or checking digital loan applications faster.",
        terms: [
          { term: "CASA", def: "Current Account + Savings Account — low-cost deposits that are the backbone of a bank.", example: "Higher CASA means the bank pays less interest on deposits and earns better profit on loans." },
          { term: "UPI / IMPS / NEFT / RTGS", def: "India's digital transfer rails for instant retail or high-value payments.", example: "UPI/IMPS = 24x7 instant; RTGS = real-time for ₹2 lakh+; NEFT = half-hourly batches." }
        ]
      }],
      ["RBI, Monetary Policy and Financial Awareness", "Beginner", {
        answer: "The RBI is India's central bank. It controls inflation and money supply using rates like Repo Rate and sets safety rules for all banks.",
        what: "Key terms: Repo Rate, CRR, SLR, KYC/AML rules, and NPA (loans overdue for 90+ days).",
        why: "Public sector bank panels almost always ask 2 or 3 basic questions about RBI and banking terms.",
        how: "Keep 1-line meanings ready: Repo Rate is the rate at which RBI lends money to banks; NPA is a loan not paid for 90 days.",
        terms: [
          { term: "Repo Rate", def: "The interest rate at which RBI lends short-term money to commercial banks.", example: "When RBI raises Repo Rate, bank loan EMIs usually go up to control inflation." },
          { term: "NPA (Non-Performing Asset)", def: "A loan where interest or principal is overdue for more than 90 days.", example: "If a borrower misses 3 monthly EMIs (90+ days), the bank marks it as an NPA." }
        ]
      }],
      ["AI Governance, Privacy and Responsible AI", "Advanced", {
        answer: "Responsible AI means making sure bank AI models are fair, easy to explain, safe with customer data, and follow RBI rules.",
        what: "Explaining why a model gave a result (SHAP), checking for bias, hiding personal info (PII), and keeping human review.",
        why: "A bank cannot reject someone's loan using a black-box AI without being able to explain the reason.",
        how: "Explain hiding Aadhaar/PAN before sending data to AI, and using explainability tools to show why a credit score was low.",
        terms: [
          { term: "SHAP (Explainability)", def: "Shows how much each input feature pushed a model's decision up or down.", example: "Loan rejected -> SHAP shows: High existing debt (-40%), Short job history (-20%)." },
          { term: "PII Masking", def: "Hiding personal identity details before sending data to an AI model.", example: "Masking Aadhaar '1234-5678-9012' to 'XXXX-XXXX-9012' before processing." }
        ]
      }],
      ["Project Explanation and HR Interview", "Intermediate", {
        answer: "Explain your project like a simple story: what problem existed, what you built, what challenge you solved, and what result it gave.",
        what: "Clear storytelling (Situation, Task, Action, Result) plus why you want to work in a bank.",
        why: "Interviewers check if you truly did the work, speak clearly, and want to stay long-term.",
        how: "Prepare a 90-second summary for your top 2 projects and one clear reason why you want to apply AI in banking.",
        terms: [
          { term: "STAR Method", def: "Situation -> Task -> Action -> Result: a clean 4-step way to tell any project story.", example: "Situation: Search was slow (4s) -> Action: Added hybrid search -> Result: Cut to 1.4s." }
        ]
      }]
    ]
  },
  uco: {
    title: "UCO Bank Manager AI/ML",
    focus: "Machine Learning + Banking use cases",
    desc: "Connect ML concepts to fraud detection, credit risk, customer analytics and responsible banking.",
    topics: [
      ["Python, NumPy and Pandas", "Beginner", {
        answer: "NumPy helps us do fast maths on lists of numbers, while Pandas helps us read, clean, and analyse table data like Excel sheets in Python.",
        what: "Fast array calculations in NumPy; filtering, merging, and grouping tables in Pandas.",
        why: "These two libraries are used daily to prepare customer and transaction data for ML models.",
        how: "Explain that NumPy is much faster than normal Python loops because it works on whole arrays at once.",
        terms: [
          { term: "Vectorisation (NumPy)", def: "Doing maths on an entire column at once instead of one row at a time.", example: "Adding 18% GST to 10 lakh rows in 0.01s with `prices * 1.18` instead of a for-loop." },
          { term: "GroupBy (Pandas)", def: "Splitting a table by category and calculating totals or averages.", example: "df.groupby('city')['spend'].sum() gives total card spend per city." }
        ]
      }],
      ["Probability, Statistics and Hypothesis Testing", "Intermediate", {
        answer: "Hypothesis testing helps us check whether a pattern we see in data is real or just happened by pure luck.",
        what: "Null hypothesis, p-value, false alarms (Type I error), missed cases (Type II error), and A/B testing.",
        why: "Banks use this to test if a new model or offer actually works better than the old one.",
        how: "Use a simple example: Type I error is blocking a genuine customer; Type II error is missing a real fraudster.",
        terms: [
          { term: "p-value (< 0.05)", def: "Measures if a result is likely real or just random luck (under 5% chance of luck = real).", example: "New app button gets 12% more clicks with p = 0.01 -> improvement is real, not luck." },
          { term: "Type I vs Type II Error", def: "Type I = False Alarm; Type II = Missed Real Case.", example: "Type I: Blocking a genuine user's card. Type II: Letting a real fraudster pass." }
        ]
      }],
      ["Linear and Logistic Regression", "Intermediate", {
        answer: "Linear regression predicts a continuous number, while logistic regression predicts the chance of a Yes/No outcome between 0 and 1.",
        what: "Simple line-based models where each input feature gets a clear weight showing how much it matters.",
        why: "Banks love logistic regression for credit scorecards because you can easily see why a score went up or down.",
        how: "Mention checking if input columns are too similar to each other (multicollinearity) before trusting the weights.",
        terms: [
          { term: "Sigmoid Function", def: "Squashes any number into a probability between 0 and 1 for Logistic Regression.", example: "Score -> 0.85 means 85% chance the loan will default -> Reject or review." },
          { term: "Multicollinearity", def: "When two input columns carry the same info and confuse the model's weights.", example: "Keeping both Monthly_Income and Annual_Income (= 12 × Monthly) in one linear model." }
        ]
      }],
      ["Decision Trees, Random Forest and Boosting", "Intermediate", {
        answer: "A decision tree makes choices using Yes/No rules. Random Forest combines many independent trees to stay stable, while Boosting (like XGBoost) builds trees one after another to fix past mistakes.",
        what: "Single tree rules, Bagging (many trees voting together), and Boosting (trees learning from previous errors).",
        why: "Tree models give the best accuracy on banking tables like loan default and fraud data.",
        how: "Compare simply: Random Forest is easy and safe from overfitting; XGBoost is usually more accurate when tuned well.",
        terms: [
          { term: "Bagging (Random Forest)", def: "Trains many independent trees on random data slices and takes their majority vote.", example: "Like asking 100 doctors separately and going with the majority opinion." },
          { term: "Boosting (XGBoost / LightGBM)", def: "Trains trees sequentially where each new tree focuses on fixing the previous tree's mistakes.", example: "Like a student revising only the questions they got wrong in mock tests." }
        ]
      }],
      ["Clustering and Dimensionality Reduction", "Advanced", {
        answer: "Clustering groups similar customers together without labels, while dimensionality reduction shrinks many columns into fewer key columns without losing much information.",
        what: "K-Means and DBSCAN for grouping; PCA for shrinking many correlated columns.",
        why: "Helps banks group customers for targeted offers and simplify huge datasets.",
        how: "Say you scale the numbers first, then use the Elbow method to pick how many groups (K) make sense.",
        terms: [
          { term: "K-Means Clustering", def: "Splits data into K groups where each point joins the nearest group centre.", example: "Grouping bank users into 3 segments: Savers, Everyday Spenders, and High-Value Travellers." },
          { term: "PCA (Dimensionality Reduction)", def: "Combines 50 overlapping columns into 5–10 summary columns while keeping key patterns.", example: "Shrinking 30 similar spending columns into 3 main spending trends for faster training." }
        ]
      }],
      ["Overfitting, Regularisation and Cross-validation", "Intermediate", {
        answer: "Overfitting happens when a model memorises training data instead of learning real patterns. Regularisation keeps the model simple, and cross-validation tests it on unseen splits.",
        what: "Memorising vs generalising, L1/L2 penalties to shrink weights, and K-Fold testing.",
        why: "A model that scores 99% on old data but fails on next month's transactions is dangerous for a bank.",
        how: "Explain L1 removes useless features, L2 keeps weights small, and Stratified K-Fold keeps the same fraud ratio in every test split.",
        terms: [
          { term: "Overfitting", def: "Model memorises training noise—99% on old data, 60% on new data.", example: "Like a student who memorises textbook answers word-for-word but fails unseen exam questions." },
          { term: "L1 (Lasso) vs L2 (Ridge)", def: "L1 drops useless features to zero; L2 keeps all features but shrinks big weights.", example: "Use L1 when you have 100 columns and only 10 matter; L2 when most columns help a little." }
        ]
      }],
      ["Confusion Matrix, ROC-AUC and F1", "Intermediate", {
        answer: "A confusion matrix shows right and wrong predictions in a 2x2 table. ROC-AUC shows how well the model separates positive and negative cases across all cut-off scores.",
        what: "True/False Positives and Negatives, ROC-AUC score, and Precision-Recall trade-off.",
        why: "Choosing the right cut-off score decides how many alerts the bank's fraud team has to check daily.",
        how: "Mention that when fraud cases are very rare, Precision-Recall (PR-AUC) tells the truth better than ROC-AUC.",
        terms: [
          { term: "ROC-AUC", def: "Score from 0.5 (random guess) to 1.0 (perfect) showing how well a model ranks positives above negatives.", example: "AUC = 0.92 means 92% of the time a real fraud gets a higher risk score than a safe swipe." },
          { term: "Threshold Tuning", def: "Moving the cut-off score (e.g. 0.5 -> 0.8) to control how many alerts are raised.", example: "Raising fraud cut-off from 0.5 to 0.8 reduces false alarms for genuine cardholders." }
        ]
      }],
      ["SQL and Data Warehousing", "Intermediate", {
        answer: "SQL fetches and combines data from tables, while a data warehouse stores years of clean historical bank data in one place for reporting and AI.",
        what: "Fact and dimension tables, ETL (extract-transform-load) pipelines, indexes, and CTEs in SQL.",
        why: "AI managers work directly with data warehouses to pull training data without slowing down live banking apps.",
        how: "Explain the difference simply: live banking systems (OLTP) handle daily transactions; warehouses (OLAP) are built for heavy analysis.",
        terms: [
          { term: "OLTP vs OLAP", def: "OLTP runs fast live transactions; OLAP runs heavy historical reports and ML queries.", example: "UPI swipe hits OLTP in milliseconds; monthly fraud trend report runs on OLAP warehouse." },
          { term: "ETL Pipeline", def: "Extract raw data -> Transform/clean it -> Load it into the warehouse.", example: "Nightly job pulling ATM, UPI, and Branch logs into one clean analytics table." }
        ]
      }],
      ["Fraud Detection and Anomaly Detection", "Advanced", {
        answer: "Fraud detection uses models trained on past fraud to catch known tricks, plus anomaly detection to spot brand-new, unusual behaviour.",
        what: "Velocity checks (too many swipes fast), Isolation Forest, anomaly scores, and real-time risk scoring.",
        why: "Fraudsters keep changing methods, so relying only on old fraud examples misses new attacks.",
        how: "Describe a smart two-step flow: fast rules + ML risk score in under 50ms, then human review for borderline cases.",
        terms: [
          { term: "Velocity Check", def: "Counting how fast transactions happen in a short window.", example: "5 card swipes in 2 minutes from two different cities -> instant high-risk alert." },
          { term: "Isolation Forest", def: "An unsupervised model that isolates rare, weird data points quickly.", example: "Spotting a brand-new scam pattern that never appeared in past labelled fraud data." }
        ]
      }],
      ["Credit Risk and Default Prediction", "Advanced", {
        answer: "Credit risk models predict how likely a borrower is to miss payments (PD) and how much money the bank could lose if they do (LGD).",
        what: "Probability of Default (PD), Loss Given Default (LGD), Exposure at Default (EAD), and credit scorecards.",
        why: "Helps the bank approve good loans faster and keep bad loans (NPAs) low.",
        how: "Explain balancing good accuracy with clear reasons so loan officers understand why an application was flagged.",
        terms: [
          { term: "PD / LGD / EAD", def: "PD = chance of default; EAD = amount owed at default; LGD = % of money lost after recovery.", example: "₹10L loan (EAD) with 5% default chance (PD) and 40% loss after collateral sale (LGD)." }
        ]
      }],
      ["Banking Awareness, RBI and KYC", "Beginner", {
        answer: "KYC checks who the customer is, AML watches for illegal money movement, and the RBI sets the rules that banks must follow for both.",
        what: "Customer identity checks (e-KYC), Suspicious Transaction Reports (STR), and RBI digital lending guidelines.",
        why: "AI managers must make sure automated systems never break KYC, AML, or fair-lending rules.",
        how: "Connect it to AI: ML helps match duplicate identities and cuts down false alarms in AML monitoring.",
        terms: [
          { term: "KYC vs AML", def: "KYC verifies customer identity; AML monitors money flow for illegal activity.", example: "Aadhaar/PAN check at signup is KYC; flagging sudden ₹50L cash deposits is AML." }
        ]
      }],
      ["ML Model Deployment and Monitoring", "Advanced", {
        answer: "Deployment puts a trained model live as an API or batch job, and monitoring watches it over time to catch when incoming data changes and accuracy drops.",
        what: "Serving models with FastAPI + Docker, tracking data drift (input changes), and retraining on fresh data.",
        why: "Customer habits and fraud patterns change over time—an unmonitored model quietly gets worse.",
        how: "Mention tracking input feature shifts (like PSI) and prediction accuracy, and setting alerts to retrain when drift crosses a limit.",
        terms: [
          { term: "Data Drift vs Concept Drift", def: "Data drift = user inputs changed; Concept drift = the relationship between input and answer changed.", example: "Festival season spend spikes = Data drift; fraudsters invent a new trick = Concept drift." }
        ]
      }]
    ]
  },
  "negd-full": {
    title: "NeGD Full Stack Developer",
    focus: "Node.js APIs and system design",
    desc: "Prepare to explain production backend decisions, database design, security and frontend integration.",
    topics: [
      ["JavaScript ES6+ and Async Programming", "Beginner", {
        answer: "Modern JavaScript uses ES6+ features and Promises or async/await so the code can wait for network or database calls without freezing.",
        what: "let/const, arrow functions, closures, Promises, async/await, and Promise.all.",
        why: "Strong JavaScript basics are always tested before moving to Node.js or React questions.",
        how: "Explain async/await with try/catch for clean error handling, and give a simple example of a closure.",
        terms: [
          { term: "Closure", def: "A function that remembers variables from its outer function even after the outer function finishes.", example: "A rate-limiter function remembering `requestCount` across multiple API calls." },
          { term: "Promise.all vs allSettled", def: "Promise.all fails fast if any one call fails; allSettled waits for all and tells you which succeeded or failed.", example: "Loading User Profile + Notifications + Balance together—allSettled still shows Profile even if Notifications fails." }
        ]
      }],
      ["Node.js Event Loop and Concurrency", "Intermediate", {
        answer: "Node.js handles thousands of users on a single main thread by handing off slow tasks like database or file reads to the background and running callbacks when they finish.",
        what: "Call stack, Promise microtasks, timers/I/O phases, and Worker Threads for heavy CPU work.",
        why: "Interviewers ask this to check if you know how to avoid freezing the server for all users.",
        how: "Say clearly: Node.js is great for I/O, and if we have heavy CPU work like PDF generation, we move it to Worker Threads or a job queue.",
        terms: [
          { term: "Non-blocking I/O", def: "Starting a slow database/API call and serving other users while waiting for the reply.", example: "Like a waiter taking Table 2's order while Table 1's food is cooking in the kitchen." },
          { term: "Worker Threads", def: "Separate background threads in Node.js for heavy CPU calculations.", example: "Generating a 50-page PDF report or resizing images without freezing login APIs." }
        ]
      }],
      ["Express.js and REST API Design", "Beginner", {
        answer: "A clean REST API uses clear resource URLs, proper HTTP methods (GET, POST, PUT, DELETE), right status codes, input checks, and consistent error messages.",
        what: "Routes, middleware, status codes (200, 400, 401, 404, 500), pagination, and schema validation.",
        why: "Government platforms serve huge traffic and connect with many departments, so APIs must be clean and predictable.",
        how: "Walk through your request flow: logging -> rate limit -> auth check -> input validation -> controller -> central error handler.",
        terms: [
          { term: "Middleware", def: "Functions that run in order before your route handler (for logging, auth, validation).", example: "Auth middleware checks the JWT token before `/api/profile` runs." },
          { term: "HTTP Status Codes", def: "Standard 3-digit codes telling the client what happened.", example: "200 OK, 201 Created, 400 Bad Input, 401 Not Logged In, 404 Not Found, 500 Server Error." }
        ]
      }],
      ["Authentication: JWT, OAuth and Sessions", "Intermediate", {
        answer: "Sessions store login state on the server, JWTs carry signed user info in a token, and OAuth lets users log in safely through a trusted provider.",
        what: "Access vs refresh tokens, HttpOnly cookies, role-based access (RBAC), and password hashing.",
        why: "E-governance portals handle sensitive citizen data, so login and permissions must be rock solid.",
        how: "Explain keeping access tokens short-lived, storing refresh tokens in HttpOnly Secure cookies, and checking user roles in middleware.",
        terms: [
          { term: "JWT (JSON Web Token)", def: "A digitally signed token carrying user ID & role so servers can verify it without hitting the DB every time.", example: "Short-lived 15-min Access Token in header + 7-day Refresh Token in an HttpOnly cookie." },
          { term: "RBAC (Role-Based Access)", def: "Giving permissions by role instead of per user.", example: "Citizen can view own certificate; Officer can approve; Admin can manage users." }
        ]
      }],
      ["SQL Joins, Indexing and Transactions", "Intermediate", {
        answer: "Indexes work like a book's index so the database finds rows fast without reading the whole table. Transactions make sure multi-step updates either all succeed or all cancel cleanly.",
        what: "B-Tree indexes, EXPLAIN ANALYZE, ACID transactions, and avoiding repeated N+1 queries.",
        why: "Slow queries and half-completed updates (like money deducted but order not saved) are top production bugs.",
        how: "Explain fixing a slow query: run EXPLAIN ANALYZE, spot full table scans, and add a targeted index.",
        terms: [
          { term: "Database Index", def: "A fast lookup structure (like a book's index) that avoids scanning every row.", example: "Adding an index on `user_id` cuts a 10-lakh-row query from 800ms down to 3ms." },
          { term: "ACID Transaction", def: "All-or-nothing rule: if step 2 fails, step 1 rolls back automatically.", example: "Bank transfer: debit ₹5,000 from A and credit ₹5,000 to B—never half-done." }
        ]
      }],
      ["MongoDB Data Modelling and Aggregation", "Intermediate", {
        answer: "In MongoDB, we design documents around how the app reads data—putting related small data inside one document for speed, or linking separate collections when data grows large.",
        what: "Embedding vs referencing, aggregation pipelines ($match, $group, $lookup), and compound indexes.",
        why: "Useful for flexible forms, logs, or citizen applications where fields vary.",
        how: "Mention putting $match and $limit at the start of an aggregation pipeline so MongoDB uses indexes early.",
        terms: [
          { term: "Embed vs Reference", def: "Embed = store inside the same document; Reference = store ID and link to another collection.", example: "Embed 2–3 user addresses inside User doc; Reference 10,000+ orders in an Orders collection." }
        ]
      }],
      ["Redis Caching and Session Management", "Advanced", {
        answer: "Redis is an ultra-fast in-memory store used to cache frequent data, store login sessions, and control API rate limits so the main database doesn't get overloaded.",
        what: "Cache-aside pattern, expiry times (TTL), cache clearing on updates, and rate limiting.",
        why: "Protects the database during sudden traffic spikes on public portals.",
        how: "Explain cache-aside: check Redis first -> if missing, read DB and save to Redis with a TTL -> clear or update Redis when data changes.",
        terms: [
          { term: "Cache-Aside + TTL", def: "Check Redis first; on miss, fetch DB and save in Redis with an expiry time (TTL).", example: "Caching homepage stats for 60 seconds so 50,000 users don't hit PostgreSQL at once." }
        ]
      }],
      ["Microservices and API Gateway", "Advanced", {
        answer: "Microservices split a big app into smaller independent services, while an API Gateway acts as one front door that handles routing, login checks, and rate limits.",
        what: "Independent services, REST/gRPC vs message queues (Kafka/RabbitMQ), circuit breakers, and API Gateway.",
        why: "Large platforms connect multiple departments and need one failing part not to crash the whole site.",
        how: "Give a practical answer: start with a clean modular monolith for small teams, and split into microservices only when scale demands it.",
        terms: [
          { term: "API Gateway", def: "Single entry point in front of microservices that handles auth, routing, and rate limiting.", example: "Routes `/auth/*` to Auth Service and `/payments/*` to Payment Service." },
          { term: "Circuit Breaker", def: "Stops calling a failing service temporarily so the whole app doesn't hang.", example: "If SMS service times out 5 times, skip it for 30s and show a fallback instead of crashing." }
        ]
      }],
      ["React Props, State and Hooks", "Beginner", {
        answer: "Props pass data from parent to child, state holds data that changes inside a component, and hooks like useState and useEffect manage state and side effects.",
        what: "Component tree, useState, useEffect, controlled inputs, and avoiding extra re-renders.",
        why: "Core skills needed to build smooth, bug-free user interfaces.",
        how: "Mention cleaning up timers or listeners inside useEffect's return function and lifting state up when two components share data.",
        terms: [
          { term: "Props vs State", def: "Props are read-only inputs passed from parent; State is mutable data owned by the component.", example: "Button `label='Save'` is a prop; `isLoading = true/false` is state." }
        ]
      }],
      ["Next.js Routing and Rendering", "Intermediate", {
        answer: "Next.js makes React apps fast and SEO-friendly by letting pages load pre-built (SSG) or rendered on the server (SSR) instead of only in the browser.",
        what: "App Router, Server vs Client Components, SSG (build time), and SSR (per request).",
        why: "Public portals need fast first-page load, good Google search visibility, and smaller browser downloads.",
        how: "Say: use SSG for static info pages, SSR for live user dashboards, and Client Components only where clicks/state happen.",
        terms: [
          { term: "SSG vs SSR", def: "SSG builds HTML once at deploy time; SSR builds fresh HTML on every request.", example: "Use SSG for 'About Scheme' pages; use SSR for a user's live application status." }
        ]
      }],
      ["Docker Images, Containers and Volumes", "Beginner", {
        answer: "A Docker image is a packaged blueprint of your app and its tools, a container is the running app built from it, and a volume keeps data safe even if the container restarts.",
        what: "Dockerfile, multi-stage builds, docker-compose, and persistent volumes.",
        why: "Makes sure the app runs the exact same way on your laptop, staging, and production servers.",
        how: "Mention using multi-stage builds and .dockerignore to keep production images small and fast.",
        terms: [
          { term: "Docker Volume", def: "Persistent storage outside the container so database data isn't lost on restart.", example: "Mounting `/var/lib/postgresql/data` to a volume keeps DB records safe across updates." }
        ]
      }],
      ["AWS, CI/CD, Nginx and Monitoring", "Advanced", {
        answer: "CI/CD automatically tests and deploys code on every push, Nginx safely routes web traffic with SSL, and monitoring tracks server health, logs, and errors.",
        what: "EC2/ECS, S3, GitHub Actions, Nginx reverse proxy, and CloudWatch/Grafana.",
        why: "Senior developers are expected to know how code goes live and stays healthy in production.",
        how: "Trace the flow: git push -> CI runs tests -> builds Docker image -> deploys behind Nginx with health checks.",
        terms: [
          { term: "Reverse Proxy (Nginx)", def: "Sits in front of your Node/Python app, handles HTTPS/SSL, and forwards traffic safely.", example: "Nginx listens on port 443 (HTTPS) and forwards requests to Node.js on port 3000." }
        ]
      }],
      ["System Design: Scalable API", "Advanced", {
        answer: "A scalable API runs multiple stateless servers behind a load balancer, uses Redis to cache hot reads, scales the database with read replicas, and pushes slow work to background queues.",
        what: "Load balancers, horizontal scaling, caching, DB read replicas, queues, and idempotency.",
        why: "Tests how you handle sudden heavy load, like exam result day on a government portal.",
        how: "Answer in 4 clear steps: clarify traffic size -> draw main blocks -> spot bottlenecks (DB/slow tasks) -> explain trade-offs.",
        terms: [
          { term: "Idempotency Key", def: "A unique request ID ensuring retrying a failed request never runs the action twice.", example: "If user clicks 'Pay ₹500' twice on slow internet, same key prevents double deduction." }
        ]
      }]
    ]
  },
  "negd-ai": {
    title: "NeGD AI/ML Engineer",
    focus: "RAG, agents and Voice AI",
    desc: "Focus on retrieval quality, agent workflows, FastAPI, Docker and production reliability.",
    topics: [
      ["LLM Fundamentals, Tokens and Context Window", "Beginner", {
        answer: "LLMs generate text by predicting the next word piece (token) based on context. The context window is the maximum text the model can read and reply with in one go.",
        what: "Tokens (word pieces), context window limit, temperature (creativity), and response speed (TTFT).",
        why: "Cost, speed, and cut-off errors all depend on how many tokens you send in the prompt.",
        how: "Explain that 1 token is roughly 0.75 words, and stuffing too much text slows the model down and increases cost.",
        terms: [
          { term: "Token & Context Window", def: "A token is ~¾ of a word; context window is the max tokens (input + output) an LLM can hold at once.", example: "A 100-page PDF might be 50,000 tokens—if your prompt + history exceeds the limit, older text gets cut off." },
          { term: "Temperature", def: "Controls creativity: 0 = strict/factual, 0.8+ = creative/varied.", example: "Use temperature = 0 for SQL/JSON extraction; 0.7 for writing marketing copy." }
        ]
      }],
      ["Prompt Engineering and Structured Output", "Beginner", {
        answer: "Prompt engineering means writing clear instructions and examples so the AI gives reliable answers—especially strict JSON format when our backend code needs to read it.",
        what: "System prompts, few-shot examples, and forcing valid JSON using schemas like Pydantic.",
        why: "Backend code crashes if the AI replies with a paragraph when the app expects structured JSON.",
        how: "Say you use structured output schemas, give clear rules for what to do when info is missing, and keep prompts short.",
        terms: [
          { term: "Few-Shot Prompting", def: "Giving 2–3 input/output examples inside the prompt so the LLM copies your exact style.", example: "Showing 2 examples of turning customer complaints into `{category, urgency}` JSON." }
        ]
      }],
      ["Embeddings and Vector Databases", "Intermediate", {
        answer: "Embeddings turn text into lists of numbers that capture meaning, and vector databases store those numbers so we can quickly find text with similar meaning.",
        what: "Meaning-based search using cosine similarity and vector stores like pgvector, Qdrant, or FAISS.",
        why: "Keyword search misses answers when users ask with different words; vector search understands the meaning.",
        how: "Mention using the exact same embedding model for saving and searching, and adding metadata filters to narrow results.",
        terms: [
          { term: "Embeddings", def: "Turning sentences into number lists (vectors) so similar meanings sit close together.", example: "'Reset password' and 'Forgot login PIN' have different words, but their vectors sit very close." }
        ]
      }],
      ["Chunking and Metadata Strategy", "Intermediate", {
        answer: "Chunking breaks big documents into smaller pieces so search stays focused, while metadata tags (like date, department, or page number) help filter the right documents.",
        what: "Splitting text into 400–800 token chunks with small overlap, keeping headings, and tagging source info.",
        why: "Poor chunking is the #1 reason RAG systems give incomplete or wrong answers.",
        how: "Say you keep 10–15% overlap between chunks so sentences aren't cut in half, and attach document title/page metadata.",
        terms: [
          { term: "Chunk Overlap", def: "Repeating the last 50–80 tokens of Chunk 1 at the start of Chunk 2 so context isn't sliced in half.", example: "If a rule spans across two paragraphs, overlap ensures at least one chunk keeps the full rule." }
        ]
      }],
      ["RAG Pipeline and Hybrid Retrieval", "Intermediate", {
        answer: "RAG searches your own documents first and gives the matching parts to the LLM so it answers using real facts. Hybrid retrieval mixes meaning search with exact keyword search.",
        what: "Two steps: save documents into search index -> at question time, fetch top matches and pass them to the LLM.",
        why: "Meaning search alone can miss exact IDs or form numbers (like 'Form 16'), which keyword search (BM25) catches easily.",
        how: "Explain combining vector search + BM25 keyword search together so you get both meaning and exact word matches.",
        terms: [
          { term: "Hybrid Retrieval", def: "Using both meaning search (vectors) and exact word search (BM25) together.", example: "If a user asks 'Form 16 rules', keyword search catches 'Form 16' while vector search understands 'tax certificate rules'." },
          { term: "BM25", def: "A fast, classic keyword search method that scores documents by exact word matches.", example: "Great for finding exact error codes, IDs, or section numbers like 'Section 80C'." }
        ]
      }],
      ["Reranking, Grounding and RAG Evaluation", "Advanced", {
        answer: "Reranking double-checks the top search results to put the best ones first. Grounding forces the AI to stick only to those facts, and evaluation measures if search and answers are accurate.",
        what: "Cross-encoder reranker, source citations, and checking Context Recall and Faithfulness.",
        why: "You can't fix a RAG app unless you measure whether the problem is bad search or bad answering.",
        how: "Say: fetch top 20 fast -> rerank to top 5 best chunks -> tell the LLM to say 'I don't know' if the answer isn't in those chunks.",
        terms: [
          { term: "Reranker (Cross-Encoder)", def: "A smarter second-stage scorer that reads the question + each chunk together to pick the best 5.", example: "Vector search pulls 20 rough matches in 20ms; Reranker picks the exact top 5 with the answer." },
          { term: "Grounding / Faithfulness", def: "Ensuring the LLM's answer comes 100% from the retrieved text without making things up.", example: "If retrieved policy doesn't mention travel allowance, AI says 'Not mentioned in policy' instead of guessing." }
        ]
      }],
      ["LangChain and LangGraph", "Intermediate", {
        answer: "LangChain helps us connect AI tools, while LangGraph helps us build AI agents that can perform multiple tasks, remember information, and make decisions.",
        what: "LangChain connects prompts, models, and tools in simple chains; LangGraph builds step-by-step agent workflows with loops, memory, and decision branches.",
        why: "Real AI apps often need retries, branching decisions, and memory—not just one straight prompt-to-answer call.",
        how: "Explain with an example: use LangChain for simple Q&A chains, and LangGraph when an agent needs to search, check quality, retry if needed, and decide the next step.",
        terms: [
          { term: "LangChain vs LangGraph", def: "LangChain = straight-line steps (A -> B -> C); LangGraph = smart loop with memory and decisions.", example: "LangGraph: Search docs -> If answer weak, rewrite query & search again -> Reply only when confident." }
        ]
      }],
      ["Agentic AI, Tool Calling and MCP", "Advanced", {
        answer: "An AI agent uses an LLM to plan steps, call external tools or APIs, read the results, and decide what to do next. MCP is a standard way to connect AI models to those tools and data.",
        what: "Function/tool calling, plan-act-observe loops, Model Context Protocol (MCP), and step limits.",
        why: "Lets AI talk to live databases, ticket systems, and APIs instead of only answering from static text.",
        how: "Mention validating tool inputs, setting a max step limit so agents don't loop forever, and logging every tool call.",
        terms: [
          { term: "Tool Calling", def: "When an AI model asks your code to run a real function (like checking a database or calling an API) instead of guessing.", example: "User asks 'Where is my order?' -> AI calls getOrderStatus(123) -> reads the result and replies." },
          { term: "MCP (Model Context Protocol)", def: "A universal plug/standard (like USB-C for AI) that lets AI models connect to different tools and data sources cleanly.", example: "Instead of writing custom glue code for Slack, GitHub, and Postgres separately, each exposes an MCP server." }
        ]
      }],
      ["Memory, State and Human-in-the-loop", "Advanced", {
        answer: "Memory lets an AI agent remember the current chat and past user preferences, while human-in-the-loop pauses the agent to ask a person before doing anything risky.",
        what: "Short-term chat state, long-term saved memory, and approval pauses before write actions.",
        why: "Stops the AI from forgetting context or making irreversible mistakes like submitting a form or payment without permission.",
        how: "Explain saving conversation state in Redis/Postgres and adding an approval check before any external write or update.",
        terms: [
          { term: "Human-in-the-loop (HITL)", def: "Pausing an AI agent for human 'Approve / Reject' before running sensitive actions.", example: "AI drafts a refund of ₹15,000, pauses, and sends it only after the bank officer clicks Approve." }
        ]
      }],
      ["STT, TTS and Voicebot Architecture", "Intermediate", {
        answer: "A voice AI bot listens using Speech-to-Text (STT), thinks with an LLM agent, and replies immediately using streaming Text-to-Speech (TTS) over a fast audio connection.",
        what: "WebRTC/WebSockets, Voice Activity Detection (VAD), streaming STT, sentence-by-sentence LLM streaming, and barge-in.",
        why: "Voice bots feel unnatural if there is a 2–3 second silence or if the bot keeps talking when the user interrupts.",
        how: "Highlight 3 tricks: stream LLM words sentence-by-sentence into TTS, and stop TTS audio instantly if the user starts speaking.",
        terms: [
          { term: "WebRTC / WebSockets", def: "Fast two-way internet connections that send live audio back and forth without waiting for full files to upload.", example: "Just like a WhatsApp or Zoom voice call—audio travels live in tiny packets instead of sending recorded voice notes." },
          { term: "Voice Activity Detection (VAD)", def: "A smart listener that detects the exact moment a person starts speaking and stops speaking (ignoring background noise).", example: "When you say 'Check my balance' and pause for half a second, VAD tells the bot: 'User finished speaking, reply now!'" },
          { term: "Streaming STT (Speech-to-Text)", def: "Converting spoken audio into text live word-by-word while the user is still speaking, instead of waiting for them to finish.", example: "Just like live captions on YouTube/Zoom—words appear on screen as you speak, saving 1–2 seconds of wait time." },
          { term: "Sentence-by-sentence LLM streaming", def: "Sending each finished sentence from the AI directly to Text-to-Speech (TTS) without waiting for the whole paragraph.", example: "If the AI's reply has 3 sentences, the user hears Sentence 1 spoken aloud while the AI is still writing Sentence 2." },
          { term: "Barge-in (Interruption handling)", def: "Letting the user interrupt the bot mid-sentence—the bot immediately stops talking and listens to the user.", example: "Bot says 'Your options are 1. Loan, 2. Card...' and you say 'Wait, tell me about Card' -> bot stops right away and answers about Card." }
        ]
      }],
      ["FastAPI and Async APIs", "Beginner", {
        answer: "FastAPI is a fast, modern Python web framework that checks input data automatically and handles many AI requests at once using async/await.",
        what: "Async endpoints, Pydantic data checks, streaming responses (SSE), and auto-generated API docs.",
        why: "AI apps spend most of their time waiting for LLM or database replies, so async APIs handle way more users smoothly.",
        how: "Say you use async HTTP clients inside async routes and stream tokens to the frontend so users don't stare at a blank screen.",
        terms: [
          { term: "SSE (Server-Sent Events)", def: "Streams AI words one-by-one to the browser as they are generated.", example: "Just like ChatGPT typing words live instead of making you wait 8 seconds for the full answer." }
        ]
      }],
      ["Docker, Kubernetes and AWS Deployment", "Advanced", {
        answer: "Docker packages AI apps cleanly with all Python libraries, while Kubernetes or AWS ECS runs, scales, and restarts them automatically in the cloud.",
        what: "Containers, health checks, autoscaling, secret keys management, and separating light APIs from heavy AI workers.",
        why: "AI services have large dependencies and need reliable scaling when user traffic grows.",
        how: "Explain keeping the web API lightweight and running heavy embedding or model jobs on separate scalable workers.",
        terms: [
          { term: "Liveness & Readiness Probes", def: "Health checks that tell Kubernetes if a container is alive and ready to receive traffic.", example: "If an AI worker freezes due to memory overflow, Kubernetes restarts it automatically." }
        ]
      }],
      ["Latency, Cost, Observability and Guardrails", "Advanced", {
        answer: "To keep AI fast, cheap, and safe, we cache common answers, use smaller models for simple tasks, log every token/cost, and block sensitive data or prompt attacks with guardrails.",
        what: "Caching, model routing, tracing tools (Langfuse/OpenTelemetry), PII masking, and safety filters.",
        why: "Without limits and monitoring, LLM apps can get slow, rack up huge bills, or leak private info.",
        how: "Give a clear 4-point plan: cache repeats -> route simple queries to cheaper models -> mask PII -> log latency and cost.",
        terms: [
          { term: "Observability / Tracing", def: "Recording every step of an AI request (search time, LLM time, tokens used, errors) so you can see what went wrong.", example: "Like flight tracking—you can see 'Search took 0.2s, LLM took 2.5s, cost $0.003'." },
          { term: "Guardrails & PII Masking", def: "Safety checks that hide personal data (like Aadhaar/PAN) before sending to an AI and block unsafe replies.", example: "Replacing 'PAN: ABCDE1234F' with '[PAN_HIDDEN]' before the text goes to an external LLM." }
        ]
      }],
      ["AI System Design and Project Walkthrough", "Advanced", {
        answer: "Walk through your AI project clearly: the problem, how data flows from user to RAG/agent and back, how you tested accuracy, and how you improved speed or cost.",
        what: "End-to-end architecture, failure handling, evaluation results, and real numbers.",
        why: "NeGD AI interviews care most about whether you have actually built and fixed real AI systems.",
        how: "Share concrete results—for example, cutting response time from 4 seconds to 1.4 seconds using hybrid search and streaming.",
        terms: [
          { term: "Before -> After Metric", def: "Showing real numbers for how your engineering fix improved the system.", example: "Added Redis semantic cache + streaming -> p95 latency dropped from 4.2s to 1.3s and LLM cost fell 35%." }
        ]
      }]
    ]
  },
  psb: {
    title: "Punjab & Sind Bank Specialist Officer",
    focus: "Technical fundamentals + banking context",
    desc: "Use this track for common IT/AI concepts and banking awareness; verify the post-specific official syllabus.",
    topics: [
      ["Computer Networks and HTTP", "Beginner", {
        answer: "Computer networks send data across computers using rules like TCP/IP, while HTTP/HTTPS is the web rule used by browsers and apps to talk to servers safely.",
        what: "OSI/TCP-IP layers, DNS, TCP vs UDP, HTTP status codes, and HTTPS encryption.",
        why: "Basic networking is always asked in Bank IT / Specialist Officer interviews.",
        how: "Be ready to explain what happens when you open a website: DNS finds the IP -> TCP connects -> TLS secures it -> HTTP loads the page.",
        terms: [
          { term: "TCP vs UDP", def: "TCP checks that every data packet arrives in order; UDP sends fast without checking.", example: "Banking & web pages use TCP (no missing digits); live video/voice calls use UDP for speed." },
          { term: "DNS & HTTPS", def: "DNS turns a domain name into an IP address; HTTPS encrypts the traffic with TLS.", example: "Typing `sbi.co.in` -> DNS gives IP -> TLS locks the connection so hackers can't read passwords." }
        ]
      }],
      ["Operating Systems and Linux", "Beginner", {
        answer: "An Operating System manages the computer's CPU, memory, and files. Linux is the most common server OS used to run banking and cloud applications.",
        what: "Processes vs threads, virtual memory, deadlocks, file permissions, and basic Linux commands (ps, top, grep, chmod).",
        why: "Helps you manage servers and debug production issues when an app slows down or crashes.",
        how: "Keep deadlock's 4 conditions simple and know basic Linux commands to check running processes, disk space, and logs.",
        terms: [
          { term: "Process vs Thread", def: "A process is a separate running program with its own memory; threads share memory inside one process.", example: "Chrome browser is a process; each tab or background download inside it can run as threads." },
          { term: "Deadlock", def: "Two tasks waiting forever for each other to release a resource.", example: "Account A locked by Task 1 waiting for B, while Account B is locked by Task 2 waiting for A." }
        ]
      }],
      ["DBMS, SQL and Normalisation", "Intermediate", {
        answer: "A DBMS stores data safely with strict rules (ACID). Normalisation organises tables to avoid duplicate data, and SQL is used to read and update that data.",
        what: "Primary/Foreign keys, 1NF to 3NF normalisation, ACID rules, indexes, and SQL joins.",
        why: "Core banking software depends on relational databases where account balances can never go wrong.",
        how: "Explain 3NF simply: every non-key column should depend only on the primary key—not on another column.",
        terms: [
          { term: "Normalisation (1NF–3NF)", def: "Splitting messy tables into clean linked tables so the same data isn't repeated everywhere.", example: "Storing Branch Address once in a `Branches` table instead of repeating it in 10 lakh customer rows." }
        ]
      }],
      ["Data Structures and Algorithms", "Intermediate", {
        answer: "Data structures are smart ways to organise data (like arrays, hash maps, trees), and algorithms are step-by-step methods to solve problems fast using less memory.",
        what: "Arrays, HashMaps, Stacks/Queues, Trees, searching/sorting, and Big-O speed notation.",
        why: "Tests clear logical thinking and ability to write fast, clean code.",
        how: "Always mention time and space complexity (Big-O) and check edge cases like empty lists or duplicate values.",
        terms: [
          { term: "HashMap vs Array", def: "Array looks up by position; HashMap looks up by key in O(1) instant time.", example: "Finding a customer by `account_no` in a HashMap takes 1 step instead of scanning 1 lakh array items." }
        ]
      }],
      ["Python and JavaScript Fundamentals", "Beginner", {
        answer: "Python is great for backend scripts, data, and AI, while JavaScript powers interactive websites and Node.js backend APIs.",
        what: "Variables, loops, functions, OOP basics, error handling, and async code.",
        why: "Many IT/AI officer roles expect you to be comfortable with both backend scripting and web basics.",
        how: "Compare simply: Python is easy and dominant in AI/data; JavaScript runs in every browser and handles async web APIs well with Node.js.",
        terms: [
          { term: "OOP (Encapsulation / Inheritance)", def: "Grouping data and functions into classes so code is reusable and clean.", example: "A `BankAccount` class with private `balance` and safe `deposit()` / `withdraw()` methods." }
        ]
      }],
      ["Cybersecurity, Encryption and IAM", "Intermediate", {
        answer: "Cybersecurity protects bank systems by scrambling data with encryption, limiting who can access what (IAM), and blocking common web attacks.",
        what: "AES/RSA encryption, password hashing (bcrypt), MFA, role-based access, SQL injection, and XSS.",
        why: "Banks are prime targets for hackers, so security basics are mandatory for every IT officer.",
        how: "Explain stopping SQL injection using parameterised queries, and never storing plain passwords—always hash them with salt.",
        terms: [
          { term: "Encryption vs Hashing", def: "Encryption is two-way (can be decrypted with a key); Hashing is one-way (cannot be reversed).", example: "Encrypt Aadhaar in DB so authorised apps can read it; Hash passwords with bcrypt so nobody can read them." },
          { term: "SQL Injection", def: "Hacker typing SQL code into a login box to trick the database.", example: "Using parameterised queries (`WHERE email = $1`) stops `' OR 1=1 --` attacks completely." }
        ]
      }],
      ["Cloud Computing and Virtualisation", "Intermediate", {
        answer: "Virtualisation splits one physical server into multiple virtual machines, while cloud computing lets us rent servers, storage, and AI services on demand.",
        what: "IaaS/PaaS/SaaS, VMs vs Docker containers, private vs public cloud, and disaster recovery backups.",
        why: "Modern banks use private and hybrid clouds to handle heavy traffic safely.",
        how: "Explain VM vs container simply: a VM runs a whole separate OS; a container shares the host OS so it is lighter and starts in seconds.",
        terms: [
          { term: "IaaS / PaaS / SaaS", def: "IaaS = rent raw servers (EC2); PaaS = rent app platform (App Engine); SaaS = ready software (Gmail).", example: "Renting AWS EC2 to host your own Docker app is IaaS; using Microsoft 365 for email is SaaS." }
        ]
      }],
      ["AI, ML and Generative AI Basics", "Intermediate", {
        answer: "AI is the broad idea of smart machines, ML learns patterns from past data, and GenAI creates new text, code, or summaries using large language models.",
        what: "Supervised/unsupervised ML, neural networks, LLMs, RAG, and real banking use cases.",
        why: "Banks now ask GenAI basics alongside regular IT questions.",
        how: "Give easy banking examples: ML predicts loan default or fraud; GenAI + RAG helps staff search bank policies quickly.",
        terms: [
          { term: "ML vs GenAI", def: "Traditional ML predicts numbers or labels (Yes/No); GenAI generates new text, code, or summaries.", example: "ML predicts 'Fraud = Yes/No'; GenAI + RAG answers 'What is the RBI rule for gold loans?'" }
        ]
      }],
      ["APIs, Microservices and System Design", "Advanced", {
        answer: "APIs let different apps talk cleanly, microservices split big systems into smaller parts, and system design keeps everything fast and running even when traffic spikes.",
        what: "REST APIs, rate limiting, caching, message queues, and avoiding duplicate payments.",
        why: "Digital banking services must stay online 24x7 without losing transactions.",
        how: "Mention timeouts, retries with backoff, and idempotency keys so retrying a failed payment never charges a customer twice.",
        terms: [
          { term: "Rate Limiting", def: "Capping how many requests one user/IP can make per minute to stop abuse.", example: "Allowing max 5 OTP requests per minute per phone number." }
        ]
      }],
      ["Banking Awareness and RBI", "Beginner", {
        answer: "Knowing basic banking operations, RBI rules, and compliance helps IT officers build software that actually fits bank policies.",
        what: "RBI's role, Repo/CRR/SLR, NPA meaning, KYC/AML, and priority sector lending.",
        why: "Bank interview panels check if technical candidates understand the banking domain.",
        how: "Keep 3 or 4 basic RBI/banking terms ready and link them to how technology helps compliance.",
        terms: [
          { term: "CRR & SLR", def: "CRR = cash banks must keep with RBI; SLR = safe liquid assets (gold/govt bonds) banks must hold.", example: "If RBI raises CRR, banks have slightly less cash left to give out as loans." }
        ]
      }],
      ["Digital Payments, UPI and FinTech", "Beginner", {
        answer: "India's digital payment network (UPI, IMPS, NEFT, RTGS) lets people and businesses send money safely and instantly through NPCI and RBI rules.",
        what: "How UPI works (user app -> PSP -> NPCI -> banks), NEFT vs RTGS vs IMPS, and e-Rupee.",
        why: "UPI handles massive daily volume and is the biggest source of real-time fraud monitoring in banks.",
        how: "Explain clearly: NEFT runs in batches, RTGS is instant for high amounts, and UPI/IMPS are 24x7 instant for everyday payments.",
        terms: [
          { term: "UPI Flow (NPCI)", def: "NPCI acts as the central switch connecting the sender's bank and receiver's bank in real time.", example: "You scan a QR on GPay -> PSP app -> NPCI switch -> Sender Bank debits -> Receiver Bank credits in ~1 second." }
        ]
      }],
      ["Technical Interview and HR", "Intermediate", {
        answer: "Combine simple, clear technical answers with honest communication, calmness, and a genuine interest in growing with the bank.",
        what: "Self-introduction, project explanation, scenario questions, and teamwork examples.",
        why: "Banks hire officers they can trust with critical systems and team responsibility.",
        how: "If you don't know a specific question, say honestly what you do know and how you would find out—never guess or bluff.",
        terms: [
          { term: "Handling Unknown Questions", def: "Never bluff—state what you know clearly and how you'd verify the rest.", example: "'I haven't used that specific tool in production, but based on similar work with X, I would approach it by...'" }
        ]
      }]
    ]
  }
};

const questions = [
  {q:"Which statement best describes Retrieval-Augmented Generation (RAG)?",o:["It trains an LLM from scratch for every question","It retrieves relevant external information and provides it as context to an LLM","It replaces the language model with a relational database","It only reduces the number of model parameters"],a:1,e:"RAG searches for relevant facts first and gives them to the LLM so it can answer accurately."},
  {q:"What does precision measure in a classification model?",o:["How many actual positives were found","How many predicted positives are actually positive","The total number of correct predictions","The average training loss"],a:1,e:"Precision = TP / (TP + FP). Out of all items we flagged as positive, how many were actually right?"},
  {q:"In Node.js, what is the event loop mainly responsible for?",o:["Compiling JavaScript to machine code","Managing asynchronous callbacks and non-blocking operations","Creating a new process for every request","Replacing the operating system scheduler"],a:1,e:"The event loop handles async callbacks so Node.js can serve many users at once without waiting."},
  {q:"What is the main purpose of a Docker image?",o:["A running isolated process","A template used to create containers","A virtual machine hypervisor","A cloud load balancer"],a:1,e:"An image is a packaged blueprint of your app and tools; a container is the live running copy of it."},
  {q:"Which SQL clause filters groups after aggregation?",o:["WHERE","ORDER BY","HAVING","LIMIT"],a:2,e:"WHERE filters single rows before grouping; HAVING filters grouped totals after GROUP BY."}
];

const flashes = [
  {
    q: "What is the difference between an AI model and an AI agent?",
    answer: "An AI model just takes input and gives one output. An AI agent uses a model in a loop—it can plan steps, use tools like search or databases, check results, and decide what to do next.",
    what: "Model = answers once; Agent = model + loop + tools + memory + decision making.",
    why: "Checks if you understand modern AI agents vs a simple chatbot call.",
    how: "Give an easy example: a model answers a question; an agent checks your database, calls a weather API, verifies the data, and then replies."
  },
  {
    q: "What is the difference between precision and recall?",
    answer: "Precision checks how many of our positive alerts were actually right. Recall checks how many total real positives we managed to catch.",
    what: "Precision = accuracy of alerts; Recall = how many real cases we didn't miss.",
    why: "Very important in banking where missing a fraud case (low recall) or blocking a genuine customer (low precision) both have a cost.",
    how: "Say: in fraud detection, we prioritise catching real fraud (Recall) while tuning thresholds so genuine customers aren't annoyed too often (Precision)."
  },
  {
    q: "Explain Docker image versus container.",
    answer: "A Docker image is a read-only blueprint containing your code and dependencies. A container is the live, running app created from that image.",
    what: "Image = saved blueprint; Container = running app instance.",
    why: "Standard DevOps question for backend and AI deployment roles.",
    how: "Mention you can start many containers from one image, and important data should be saved in a Docker volume."
  },
  {
    q: "How would you improve a RAG system with poor answer quality?",
    answer: "First check if the search step is finding the right text—before blaming the LLM. Improve chunk sizes, add metadata filters, mix keyword + vector search, rerank results, and test with sample Q&A.",
    what: "Fixing retrieval (search) first, then reranking, then prompt grounding.",
    why: "Most RAG answers go wrong because the right paragraph was never fetched in the first place.",
    how: "Explain 4 easy steps: 1) inspect fetched chunks, 2) fix chunking + metadata, 3) use hybrid search + reranker, 4) test on a Q&A set."
  },
  {
    q: "What is the difference between SQL WHERE and HAVING?",
    answer: "WHERE filters individual rows before grouping; HAVING filters the grouped results after GROUP BY and functions like COUNT or SUM.",
    what: "WHERE = row filter; HAVING = group total filter.",
    why: "Very common SQL question in SBI, UCO, and PSB interviews.",
    how: "Give a quick example: WHERE status = 'SUCCESS' filters rows first; HAVING SUM(amount) > 50000 filters high-spend customers after GROUP BY."
  },
  {
    q: "What is the Node.js Event Loop and what blocks it?",
    answer: "The event loop lets Node.js handle many users on one main thread by running slow I/O in the background. Heavy CPU tasks like big loops or PDF work on the main thread will block it for everyone.",
    what: "Single-threaded loop handling timers, I/O callbacks, and Promises.",
    why: "Core question for NeGD Full Stack and Senior Backend interviews.",
    how: "Say you keep the main thread free for requests and move heavy CPU tasks to Worker Threads or a background queue."
  },
  {
    q: "What is Overfitting and how do you prevent it?",
    answer: "Overfitting means the model memorised the training examples instead of learning the real rule, so it fails on new data. We prevent it using cross-validation, simpler models, regularisation (L1/L2), and cleaner data.",
    what: "Great score on training data, poor score on new unseen data.",
    why: "Overfit models look good in testing but fail badly in real banking production.",
    how: "Mention using K-Fold cross-validation, L1/L2 regularisation, early stopping, and checking for data leaks."
  },
  {
    q: "What is the difference between Authentication and Authorisation?",
    answer: "Authentication checks who you are (like login or OTP). Authorisation checks what you are allowed to do (like admin vs normal user).",
    what: "AuthN = identity ('Who are you?'); AuthZ = permissions ('What can you access?').",
    why: "Basic security question for APIs, banking apps, and microservices.",
    how: "Explain: first JWT or session checks who the user is, then role middleware checks if they have permission for that route."
  }
];

const mockQuestions = {
  ai: [
    {
      q: "Please introduce yourself and explain how your backend experience connects with AI engineering.",
      answer: "I have over nine years of backend experience working with Node.js, APIs, databases, and cloud systems. Recently, I expanded into Python and Generative AI—building LLM apps, RAG search systems, AI agents, and Voice AI. My strength is combining solid backend engineering with practical AI so systems are fast, safe, and ready for real users.",
      answerHi: "Mera 9+ saal ka backend engineering experience hai (Node.js, APIs, databases, cloud). Iske saath maine Python aur GenAI—jaise LLM apps, RAG, AI agents aur Voice AI—par practical kaam kiya hai. Meri strength yahi hai ki main solid backend architecture ko AI ke saath jodkar reliable, fast aur secure production systems bana sakta hoon.",
      what: "A short 60–90 second introduction linking your 9+ years of backend work to modern AI engineering.",
      why: "Interviewers want to know you can build real, reliable AI systems—not just call an API.",
      how: "Keep it simple: Past (Backend experience) -> Present (Python, RAG, Agents, Voice AI) -> Value (reliable, fast, secure delivery)."
    },
    {
      q: "Explain a production-ready RAG architecture. How would you evaluate retrieval quality?",
      answer: "A production RAG system has two parts: first, saving data (read documents, split into smart chunks with tags, and store in both vector and keyword search). Second, answering questions (search both ways, rerank the top matches, and ask the LLM to reply using only those facts with sources). To test search quality, I use a set of sample questions and check if the right chunks appear in the top results.",
      answerHi: "Production RAG mein do parts hote hain: 1) Data save karna (documents ko smart chunks + tags mein tod kar vector aur keyword index mein store karna), 2) Answer dena (hybrid search + reranker se best chunks nikalna, aur LLM se sirf unhi facts ke basis par citation ke saath answer dena). Quality test karne ke liye sample Q&A set par check karte hain ki sahi chunks top results mein aa rahe hain ya nahi.",
      what: "Complete RAG setup: document loading, hybrid search, reranking, grounded answers, and testing.",
      why: "Basic vector search isn't enough for production; teams want hybrid search, reranking, and clear testing.",
      how: "Explain the two parts simply (Save data vs Answer query), mention Vector + Keyword + Reranker, and talk about testing with a Q&A set."
    },
    {
      q: "How would you design a voice AI agent with STT, an LLM agent and streaming TTS?",
      answer: "I would use WebRTC or WebSockets so audio moves fast with minimal delay. VAD detects when the user starts and stops speaking, and streams audio to Speech-to-Text (STT). As soon as we have the text, the LLM streams its reply sentence-by-sentence directly into Text-to-Speech (TTS). I also add interruption handling (barge-in) so if the user speaks mid-reply, the bot stops talking right away.",
      answerHi: "Fast audio ke liye WebRTC ya WebSocket use karenge. VAD user ke bolne ka start/end detect karke streaming STT ko audio bhejta hai. Text milte hi LLM apna jawab sentence-by-sentence streaming TTS ko bhejta hai taaki turant awaaz aaye. Saath hi barge-in lagate hain taaki user beech mein bole toh purana audio turant ruk jaaye.",
      what: "Real-time voice loop: Mic -> VAD -> Streaming STT -> LLM -> Streaming TTS.",
      why: "Voice bots feel broken if there is a long pause or if they don't stop when interrupted.",
      how: "Highlight 3 easy points: stream at every step, send whole sentences to TTS fast, and stop audio immediately on user interruption.",
      terms: [
        { term: "WebRTC / WebSockets", def: "Fast two-way audio connections so voice travels live without waiting for full recordings.", example: "Like a live WhatsApp call instead of sending voice notes." },
        { term: "VAD (Voice Activity Detection)", def: "Detects when the user starts and stops speaking while ignoring background noise.", example: "Knows you finished asking your question after a brief pause." },
        { term: "Streaming STT", def: "Turns speech into text live while you are still talking.", example: "Like live captions on Zoom or YouTube." },
        { term: "Sentence-by-sentence LLM streaming", def: "Sends each completed sentence to TTS immediately instead of waiting for the full answer.", example: "User hears Sentence 1 while the AI is still writing Sentence 2." },
        { term: "Barge-in", def: "Stops the bot's audio immediately if the user interrupts mid-sentence.", example: "Like a real human who stops talking when you say 'Hold on'." }
      ]
    },
    {
      q: "How do you control latency and cost in an LLM application?",
      answer: "I keep speed high and costs low by sending simple tasks to smaller, cheaper models, caching repeated questions, keeping prompts and retrieved text short, and streaming answers so users see words right away. I also track token usage and cost per request.",
      answerHi: "Speed aur cost control karne ke liye: simple tasks ko chhote aur saste models par bhejte hain, repeated questions ko cache karte hain, prompt aur chunks ko chhota rakhte hain, aur streaming use karte hain taaki user ko turant response dikhe. Saath hi har request ke tokens aur cost log karte hain.",
      what: "Simple ways to make LLM apps faster and cheaper: caching, smaller models, shorter prompts, streaming.",
      why: "Uncontrolled LLM apps can quickly become too slow and too expensive.",
      how: "Give a clear order: Cache repeats first -> Use small models for easy work -> Keep context short -> Stream output."
    }
  ],
  backend: [
    {
      q: "Explain the Node.js event loop and how you handle CPU-intensive tasks.",
      answer: "Node.js runs JavaScript on one main thread using the event loop, while slow tasks like database or network calls run in the background. This works great for APIs, but heavy CPU work like PDF creation or big calculations blocks the main thread for everyone. To avoid that, I move heavy CPU tasks to Worker Threads or a background job queue like BullMQ/Redis.",
      answerHi: "Node.js single main thread par event loop chalata hai aur database/network jaise slow kaam background mein bhej deta hai. Lekin agar heavy CPU kaam (jaise PDF banana ya bada loop) main thread par chalega toh sabhi users block ho jayenge. Isliye heavy CPU kaam ko Worker Threads ya Redis/BullMQ queue mein offload karte hain.",
      what: "How Node.js handles many users without blocking, and how to move heavy CPU work off the main thread.",
      why: "Checks if you understand Node.js internals beyond basic Express routes.",
      how: "Explain event loop briefly -> name the blocking problem -> give 2 fixes (Worker Threads or Background Queue)."
    },
    {
      q: "Design a highly available REST API for 200,000+ users.",
      answer: "First, I check how much read vs write traffic we expect. Then I run multiple stateless API servers behind a load balancer, add Redis to cache frequent reads, use database indexes and read replicas for heavy reads, add rate limiting, and push slow tasks like emails to a background queue. Health checks and alerts keep the system reliable.",
      answerHi: "Pehle read/write traffic samjhenge. Phir stateless API servers ko Load Balancer ke peeche lagayenge. Frequent reads ke liye Redis cache, database mein proper indexing + read replicas, API rate limiting, aur slow kaam (jaise email/reports) ke liye background queue use karenge. Health checks aur alerts se system stable rahega.",
      what: "A reliable, scalable API setup for 200k+ users.",
      why: "Tests how you plan for scale, speed, and avoiding single points of failure.",
      how: "Walk step-by-step: Traffic check -> Load Balancer + Stateless Servers -> Cache + DB scaling -> Queues + Monitoring."
    },
    {
      q: "How would you use Redis safely for caching and session management?",
      answer: "For caching, I check Redis first; if missing, I read the database, save it to Redis with an expiry time (TTL), and clear that key whenever the data is updated. For sessions, I store only a random session ID in a secure HttpOnly cookie, keep session data small in Redis with an expiry time, and make sure the app doesn't crash if Redis restarts.",
      answerHi: "Caching ke liye pehle Redis check karte hain; miss hone par DB se padhkar expiry time (TTL) ke saath Redis mein save karte hain, aur data update hone par cache clear karte hain. Sessions ke liye secure HttpOnly cookie mein sirf session ID rakhte hain aur Redis mein chhota data + expiry set karte hain.",
      what: "Safe Redis habits: expiry times (TTL), clearing stale data, and secure cookies.",
      why: "Careless caching causes old wrong data, memory full errors, or login drops.",
      how: "Cover Caching and Sessions separately, and mention having a fallback if Redis goes down briefly."
    },
    {
      q: "Describe a production incident you solved and what you learned.",
      answer: "Once our API slowed down badly during peak hours. Looking at logs and database metrics, we found a frequent query doing a full table scan because an index was missing. I added a composite index and a short cache, which brought response time back under 100ms. My takeaway was to always test queries with EXPLAIN ANALYZE in staging and set latency alerts.",
      answerHi: "Ek baar peak hours mein API kaafi slow ho gayi thi. Logs aur DB metrics check karne par pata chala ki ek frequent query bina index ke poori table scan kar rahi thi. Humne composite index aur short cache lagaya, jisse response time 100ms ke andar aa gaya. Learning yeh rahi ki staging mein EXPLAIN ANALYZE aur latency alerts hamesha hone chahiye.",
      what: "A short STAR story about finding and fixing a real live bug.",
      why: "Shows you stay calm under pressure, debug with data, and prevent future repeats.",
      how: "Use STAR: Problem (peak slowdown) -> Check (logs + EXPLAIN) -> Fix (index + cache) -> Result + Prevention."
    }
  ],
  bank: [
    {
      q: "How can AI/ML improve fraud detection in a bank?",
      answer: "AI/ML spots tricky fraud patterns in real time—like sudden fast transactions, new devices, or unusual locations—much better than fixed rules. Using models trained on past fraud together with anomaly detection helps catch both known and brand-new tricks, while cutting down false alarms for genuine customers.",
      answerHi: "AI/ML static rules ke mukable real-time mein complex fraud patterns (jaise sudden fast transactions, naya device/location) pakad sakta hai. Purane fraud par trained models aur anomaly detection ko saath use karne se naye aur purane dono tarah ke fraud pakde jaate hain, aur genuine customers ke false blocks kam hote hain.",
      what: "Using ML + anomaly detection together to catch fraud fast with fewer false alarms.",
      why: "Top banking AI question asked in SBI, UCO, and PSB interviews.",
      how: "Mention: fast real-time scoring, fewer false blocks for genuine users, and human review for doubtful cases."
    },
    {
      q: "Explain credit-risk prediction and the importance of model explainability.",
      answer: "Credit-risk models estimate how likely a borrower is to miss loan payments based on income, credit history, and existing debt. In banking, being able to explain the decision is mandatory—because RBI auditors, loan officers, and customers all need clear reasons why a loan was approved or rejected. Scorecards or tools like SHAP give that clarity.",
      answerHi: "Credit-risk model income, credit history aur debt ratio dekhkar loan default ka chance predict karta hai. Banking mein decision explain karna bahut zaroori hai—kyunki RBI auditors, loan officers aur customer ko clear reason chahiye hota hai ki loan kyun reject hua. Isliye scorecards ya SHAP values use kiye jaate hain.",
      what: "Predicting loan default risk while clearly showing why the model made that choice.",
      why: "Banks are not allowed to use unexplainable black-box AI for lending.",
      how: "Link default prediction directly to SHAP/scorecards and RBI fairness rules."
    },
    {
      q: "What are KYC, AML and the role of RBI in banking regulation?",
      answer: "KYC means verifying a customer's identity when they open an account and keeping it updated. AML means watching transactions to catch and report illegal money flows. The RBI is India's banking regulator—it sets KYC/AML rules, digital lending guidelines, and safety norms so banks stay stable and trustworthy.",
      answerHi: "KYC ka matlab hai account khulte time aur baad mein customer ki identity verify karna. AML ka matlab hai suspicious money flow ko monitor aur report karna. RBI India ke banks ka regulator hai jo KYC/AML rules, digital lending guidelines aur safety norms set karta hai.",
      what: "Basic banking compliance rules (KYC, AML) and RBI's job as regulator.",
      why: "Every bank specialist officer must know compliance rules before building tech or AI.",
      how: "Give crisp 1-line meanings for KYC, AML, and RBI, and mention how AI reduces false AML alerts."
    },
    {
      q: "How would you protect customer data in an AI application?",
      answer: "I would hide or mask personal details like Aadhaar, PAN, and account numbers before any data reaches an AI model. I would encrypt data in transit and in storage, restrict access by role, and run AI on private or zero-retention enterprise servers so customer data is never used to train outside models.",
      answerHi: "Sabse pehle Aadhaar, PAN aur account number jaisi personal details ko mask karenge taaki sensitive data AI model tak na jaaye. Data ko transit aur storage mein encrypt rakhenge, strict role-based access lagayenge, aur private ya zero-retention servers use karenge taaki customer data bahar train na ho.",
      what: "Protecting bank customer privacy: masking PII, encryption, access control, and private AI hosting.",
      why: "Data privacy and RBI rules are the biggest concern for banks using AI.",
      how: "Share 4 clear steps: Mask personal info -> Encrypt + Role access -> Private AI server -> Audit logs."
    }
  ],
  fullstack: [
    {
      q: "Design a full-stack application using React, Node.js and a relational database.",
      answer: "I would split the app into three clear parts: a React frontend for the user interface, a Node.js/Express backend for login checks, input validation, and business rules, and a PostgreSQL/MySQL database to store data safely with foreign keys and transactions. I'd add Docker for smooth setup, Redis if caching is needed, and automated tests.",
      answerHi: "App ko 3 clear parts mein banayenge: React frontend (UI aur user interaction), Node.js/Express backend (login, validation, business logic), aur PostgreSQL/MySQL database (foreign keys aur safe transactions). Setup aur speed ke liye Docker, Redis cache aur automated tests add karenge.",
      what: "Clean 3-part web app setup: Frontend -> Backend API -> Relational Database.",
      why: "Checks if you can connect UI, server, and database cleanly.",
      how: "Walk top to bottom: React UI -> Node API (auth + validation) -> Postgres DB (indexes + transactions) -> Docker deploy."
    },
    {
      q: "How do you secure REST APIs?",
      answer: "I secure REST APIs in layers: use HTTPS everywhere, check identity with short-lived JWTs or HttpOnly cookies plus role checks, validate all user inputs with schemas like Zod/Joi, use parameterised SQL queries to stop SQL injection, add rate limiting, restrict CORS, and hide internal error details.",
      answerHi: "REST APIs ko layers mein secure karte hain: HTTPS, short-lived JWT ya HttpOnly cookies + role checks, Zod/Joi se input validation, parameterised SQL queries (SQL injection rokne ke liye), rate limiting, strict CORS, aur errors mein internal details hide rakhna.",
      what: "Practical API security steps across connection, login, input checks, and traffic limits.",
      why: "APIs are the main entry point attackers target in web apps.",
      how: "Group into 4 easy buckets: HTTPS/CORS, Auth/Roles, Input/SQL safety, and Rate limiting."
    },
    {
      q: "Explain database indexing and how you investigate a slow query.",
      answer: "A database index works like a book's index—it lets the database jump straight to matching rows instead of scanning the whole table, though it makes writes slightly slower. To fix a slow query, I check slow-query logs, run EXPLAIN ANALYZE to see if it's doing a full table scan, and add a targeted index or fix N+1 queries.",
      answerHi: "Database index ek book ke index jaisa hota hai jo poori table scan kiye bina seedha sahi rows dhoondh leta hai (haalanki writes thode slow hote hain). Slow query fix karne ke liye logs aur EXPLAIN ANALYZE dekhte hain—agar full table scan ya N+1 query dikhe toh targeted index add karte hain ya query sudharte hain.",
      what: "How indexes speed up reads + how to find and fix slow SQL queries.",
      why: "Slow database queries are the #1 reason full-stack apps feel sluggish.",
      how: "Always mention EXPLAIN ANALYZE and note that too many indexes slow down inserts/updates."
    },
    {
      q: "How would you containerise and deploy your application?",
      answer: "I write a multi-stage Dockerfile so the final image stays small and safe, use docker-compose to run the app, database, and Redis together locally, and push tested images via CI/CD to AWS ECS or a server behind Nginx with SSL. Secrets stay in environment variables or a secrets manager, with health checks enabled.",
      answerHi: "Chhoti aur safe image ke liye multi-stage Dockerfile banate hain, local testing ke liye docker-compose (app + DB + Redis) use karte hain, aur CI/CD se tests pass hone par AWS ECS ya Nginx + SSL ke peeche deploy karte hain. Secrets env/secrets manager mein rakhte hain aur health checks lagate hain.",
      what: "Packaging with Docker, testing via CI/CD, and deploying safely to production.",
      why: "Shows you can ship and run apps in real life, not just on your laptop.",
      how: "Follow the path: Multi-stage Dockerfile -> docker-compose locally -> CI/CD tests -> Cloud deploy behind Nginx with health checks."
    }
  ],
  hr: [
    {
      q: "Tell me about yourself.",
      answer: "I am a backend engineer with over nine years of experience building APIs, databases, and cloud systems, mainly using Node.js and JavaScript. Recently, I have expanded into Python and Generative AI—working on RAG search systems, AI agents, and Voice AI. I enjoy solving practical problems and now want to use my software and AI skills on impactful products.",
      answerHi: "Main ek backend engineer hoon jiske paas Node.js, APIs, databases aur cloud systems mein 9+ saal ka experience hai. Haal hi mein maine Python aur Generative AI (RAG, AI agents, Voice AI) par kaam badhaya hai. Mujhe practical problems solve karna pasand hai aur ab main apni engineering aur AI skills ko impactful products mein lagana chahta hoon.",
      what: "Your 60-second story: experience, main skills, recent AI work, and what you are looking for.",
      why: "Sets the first impression; interviewers judge clarity and confidence right here.",
      how: "Keep it smooth (Current role -> Past experience -> Future goal) and speak calmly without rushing."
    },
    {
      q: "Why are you interested in this role?",
      answer: "This role brings together two things I enjoy most: building reliable large-scale backend systems and applying practical AI. With my production engineering background and my hands-on GenAI work, I can contribute from day one while growing in a team that serves millions of users.",
      answerHi: "Yeh role meri dono pasand ki cheezon ko jodta hai—reliable large-scale backend engineering aur practical AI. Mere production backend experience aur GenAI ke kaam ki wajah se main day one se contribute kar sakta hoon aur ek aise platform par kaam kar sakta hoon jo lakhon-karodon logon ko serve karta hai.",
      what: "Showing how your skills match the organisation's work and scale.",
      why: "Panels want genuine interest and role fit, not a copied generic answer.",
      how: "Mention 1 thing about their scale/mission + 2 skills you bring + how you'll add value."
    },
    {
      q: "Describe a difficult problem you solved with a team.",
      answer: "During a tight release, an external API integration kept failing under heavy traffic due to timeouts and duplicate retries. I worked closely with the frontend and QA team to trace the exact issue, added idempotency keys and smart retries on the backend, and showed clear status messages on the UI. We launched on time and duplicate errors dropped to zero.",
      answerHi: "Ek tight deadline par external API integration heavy traffic mein timeout aur duplicate retries ki wajah se fail ho raha tha. Maine frontend aur QA team ke saath milkar issue trace kiya, backend par idempotency keys aur smart retries lagaye, aur UI mein clear status dikhaya. Humne time par launch kiya aur duplicate errors zero ho gaye.",
      what: "A teamwork story showing how you solve problems with others without blaming anyone.",
      why: "Tests communication, ownership, and calm teamwork under pressure.",
      how: "Use STAR: share what 'we' did as a team and what 'I' built specifically."
    },
    {
      q: "What is one professional skill you are currently improving?",
      answer: "I am actively working on explaining complex AI and system design ideas in simpler, shorter English within 1–2 minutes, while also getting deeper hands-on practice with testing and evaluating live LLM apps.",
      answerHi: "Main apni English communication ko aur simple aur clear bana raha hoon—khaaskar complex AI aur system design ideas ko 1–2 minute mein aasani se samjhana—aur saath hi live LLM apps ko test aur evaluate karne par kaam kar raha hoon.",
      what: "An honest growth area showing self-awareness and steady effort.",
      why: "Shows humility and that you keep learning.",
      how: "Pick a real skill you are practising right now and mention the daily habit you use to improve it."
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
  const termsHtml = item.terms && item.terms.length
    ? `<div class="terms-box">
        <div class="terms-title">Easy Terms + Examples</div>
        ${item.terms.map(t => `
          <div class="term-item">
            <b>${esc(t.term)}:</b> ${esc(t.def)}
            <span class="term-ex"><i>Example:</i> ${esc(t.example)}</span>
          </div>
        `).join("")}
      </div>`
    : "";

  return `
    ${answerText ? `<div class="answer-summary"><b>${esc(answerLabel)}:</b> ${esc(answerText)}</div>` : ""}
    <div class="wwh-grid">
      <div class="wwh-box"><b>What</b>${esc(item.what)}</div>
      <div class="wwh-box"><b>Why</b>${esc(item.why)}</div>
      <div class="wwh-box"><b>How</b>${esc(item.how)}</div>
    </div>
    ${termsHtml}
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
