/* =====================================================================
   EDIT YOUR SKILLS AND PROJECT CARDS HERE
   ---------------------------------------------------------------------
   There are four sections. Each has a list of `cards`.
   To add a card, copy one { ... } block, paste it after another, and
   change the text. Keep the comma between blocks.

   Section look
     colour    the colour of the tile and its project cards
     shape     "bell", "bars", "chip" or "database"
     intro     the text on the tile
     summary   the text shown above the project cards

   Card fields
     title     required
     result    required   the headline shown on the card (result first)
     status    optional   for example "In progress"
     problem   optional   shown when the card is opened
     approach  optional   shown when the card is opened
     outcome   optional   shown when the card is opened
     tools     optional   list of tools
     link      optional   { text: "View the code on GitHub", url: "https://..." }

   Leave out any optional field you don't need and it won't be shown.
   Use straight double quotes around text. For a quote mark inside the
   text, use a single quote.
   ===================================================================== */

const SKILLS = [
  {
    id: "financial-modelling",
    colour: "#ff7a1a",
    shape: "bell",
    title: "Financial Modelling & Risk",
    intro: "Build and analyse financial models, optimise portfolios, and assess risk using advanced quantitative techniques.",
    summary:
      "Credit scorecards, expected credit loss, forecasts and scenario analysis, built so a risk committee can follow how each number was reached.",
    skills: ["Credit scoring", "IFRS 9 expected credit loss", "Forecasting", "Scenario analysis", "Stochastic modelling", "Python", "R"],
    cards: [
      {
        title: "The Double POET and LSTM for High Dimensional Portfolio Optimisation",
        status: "Honours research, in progress",
        result: "Building better portfolios when there are more assets than the data can comfortably support.",
        problem:
          "Portfolio optimisation needs an estimate of how every asset moves with every other. With hundreds of assets and limited history, the usual sample covariance matrix becomes unstable, and the portfolio weights built on it do too.",
        approach:
          "The research brings together two methods. Double POET estimates a large covariance matrix by separating shared factors from what is left over. LSTM is a neural network designed to learn patterns in sequences such as returns.",
        outcome: "Research is under way at the University of South Africa. Findings will be added here once complete.",
        tools: ["Double POET", "LSTM", "Portfolio optimisation", "Time series"]
      },
      {
        title: "FNB DataQuest 2026 credit model",
        result: "R12.55m modelled profit gain from moving the lending cut-off to 16%.",
        problem:
          "Decide which consumer loan applications to approve, using a model that risk managers and regulators can interpret.",
        approach:
          "Built an interpretable logistic regression scorecard with WOE/IV and benchmarked it against LightGBM. Then chose the cut-off on profit, weighing net interest revenue against forward-looking expected credit loss, and tested it under three economic scenarios.",
        outcome:
          "AUC of 0.7867 and Gini of 0.5733 on the holdout set. The best probability-of-default cut-off was 0.16, compared with a generic 0.50 threshold. A Streamlit dashboard lets users test lending policies.",
        tools: ["Python", "Logistic regression", "LightGBM", "Streamlit", "IFRS 9"],
        link: { text: "View the code on GitHub", url: "https://github.com/mphomutchinya/Robust-interactive-credit-model" }
      },
      {
        title: "Credit risk profiling",
        result: "Credit applicants grouped into low, medium and high risk profiles.",
        problem: "Give credit teams a simple way to compare applicants when there is no default label to learn from.",
        approach:
          "Clustered applicants with K-means on debt-to-income, credit score and savings-to-income. Chose the number of clusters with the elbow method and silhouette score.",
        outcome: "Three interpretable segments to support credit policy and customer profiling.",
        tools: ["Python", "scikit-learn", "K-means"],
        link: { text: "View the code on GitHub", url: "https://github.com/mphomutchinya/Credit-Score-Cards" }
      }
    ]
  },
  {
    id: "analytics",
    colour: "#3b9dff",
    shape: "bars",
    title: "Analytics & BI",
    intro: "Turn complex data into actionable insights with analytics, dashboards and business intelligence.",
    summary:
      "Dashboards and analysis that point to a decision: what is going wrong, where it is happening, and what to do next.",
    skills: ["Power BI", "Advanced Excel", "SQL", "KPI design", "Dashboards"],
    cards: [
      {
        title: "Fraud dashboard",
        result: "Showed that the existing rule caught 1 of 357 frauds.",
        problem: "Find out whether the fraud rule already in place was doing its job.",
        approach: "Analysed 300,000 transactions in Power BI and compared what the rule flagged with what was actually fraud.",
        outcome: "The rule caught 1 fraud out of 357, a clear case for replacing it.",
        tools: ["Power BI"],
        link: { text: "Get the Power BI file on GitHub", url: "https://github.com/mphomutchinya/Fraud-dashboard" }
      },
      {
        title: "Stock-planning dashboard",
        result: "Shows what to reorder, and when.",
        problem: "Avoid running out of stock without tying up cash in too much of it.",
        approach: "Built a planning view around reorder points and weeks of cover.",
        outcome: "Planners can see which items need attention first.",
        tools: ["Dashboards", "KPI design"]
      },
      {
        title: "Customer churn prediction",
        result: "0.90 AUC on unseen data.",
        problem: "Help a retention team find the customers most likely to leave.",
        approach: "Trained an extreme gradient boosting model to estimate each customer's probability of leaving.",
        outcome: "Scored an AUC of 0.90094 on unseen data in a Kaggle competition.",
        tools: ["Python", "XGBoost"],
        link: { text: "View the code on GitHub", url: "https://github.com/mphomutchinya/Customer_churn" }
      }
    ]
  },
  {
    id: "ai-engineering",
    colour: "#35d68c",
    shape: "chip",
    title: "AI Engineering",
    intro: "Build intelligent systems, from machine learning models to AI assistants and automated workflows.",
    summary:
      "AI assistants and automated workflows that take repetitive work off a team, from answering enquiries to sending invoices.",
    skills: ["n8n agentic workflows", "LLM applications", "NLP", "AWS machine learning", "Prompt engineering"],
    cards: [
      {
        title: "Openlate business automations",
        result: "Customer enquiries answered and captured across several channels.",
        problem: "Small teams lose time and customers to slow replies, late invoices and missed bookings.",
        approach:
          "Built AI assistants in n8n to answer and capture enquiries, with automated workflows for quotes, invoicing, payment reminders, booking reminders and follow-ups.",
        outcome: "Offered to businesses through Openlate, the data and AI company I founded.",
        tools: ["n8n", "LLMs", "Workflow automation"],
        link: { text: "Visit Openlate", url: "https://openlate.co.za/" }
      },
      {
        title: "Email routing model",
        status: "Prototype",
        result: "Reads an email and sends it to the right department.",
        problem: "Emails sent to the wrong department have to be forwarded by hand, which delays the reply. I built this prototype while working at AfroCentric.",
        approach: "Fine-tuned a language model to classify text and return a confidence level. The demonstration uses five public news categories in place of departments.",
        outcome: "A working prototype that can be retrained on a company's own departments.",
        tools: ["Python", "NLP", "Text classification"],
        link: { text: "View the code on GitHub", url: "https://github.com/mphomutchinya/email_routing" }
      }
    ]
  },
  {
    id: "data-engineering",
    colour: "#a56bff",
    shape: "database",
    title: "Data Engineering",
    intro: "Build pipelines that collect, clean and stream data, ready for analysis and modelling.",
    summary:
      "The groundwork behind the models: collecting, cleaning and reshaping data so that analysis starts from something reliable.",
    skills: ["Python and pandas ETL", "SQL", "Power Query", "AWS S3", "AWS Glue concepts"],
    cards: [
      {
        title: "Financial time series platform",
        status: "In progress",
        result: "Daily share prices streamed through Kafka into a database.",
        problem: "Get market data into one queryable place, ready for forecasting.",
        approach:
          "A Kafka producer streams daily price records and a consumer writes them to PostgreSQL. From there the data feeds feature work such as moving averages, rolling volatility and an LSTM experiment.",
        outcome: "Streaming, storage and feature exploration are in place. Scheduled feature jobs are next.",
        tools: ["Kafka", "PostgreSQL", "Python", "Docker"],
        link: { text: "View the code on GitHub", url: "https://github.com/mphomutchinya/Financial-Time-Series-Data-Platform" }
      },
      {
        title: "Data preparation for modelling",
        result: "Raw loan data turned into clean, model-ready tables.",
        problem: "Models are only as good as the data they are trained on.",
        approach: "Wrote cleaning, encoding and feature steps in pandas for the FNB DataQuest project, keeping raw and processed data separate so the work can be repeated.",
        outcome: "One processed dataset feeds both the credit model and its dashboard.",
        tools: ["Python", "pandas"],
        link: { text: "View the code on GitHub", url: "https://github.com/mphomutchinya/Robust-interactive-credit-model" }
      }
    ]
  }
];
