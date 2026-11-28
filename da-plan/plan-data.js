/* Generated from the 30-Day Beginner Plus DA Plan (Word). Do not hand-edit; regenerate instead.
   Workbook question TEXT is intentionally NOT included (paid LearnLytics content, public repo).
   Users can import it locally via workbook-questions.json (never commit that file). */
window.DA_PLAN = {
 "version": 1,
 "title": "30-Day Beginner Plus Data Analyst Plan",
 "target": "4.5–5.5 / 10",
 "intro": [
  {
   "id": "how",
   "title": "1. How this plan works",
   "blocks": [
    {
     "t": "h",
     "x": "1.1 What \"Beginner Plus\" means"
    },
    {
     "t": "p",
     "x": "LearnLytics rates its Data Analyst programs on a 10-point readiness scale: Beginner = 4, Intermediate = 7, Advanced = 10. This plan takes a learner from 0 to about 4.5–5.5. It covers everything in the Beginner level and then goes one step further into the Intermediate topics that interviewers ask most often: window functions, CTEs, Power Query, DAX time intelligence, A/B testing, funnels, cohorts and root-cause analysis."
    },
    {
     "t": "p",
     "x": "It deliberately does not cover the whole Intermediate syllabus. VBA, Looker/LookML, web scraping, Streamlit, machine learning, Bayesian and time-series models, cloud warehouses, Airflow and AI agents are left for the Intermediate path (see 1.6)."
    },
    {
     "t": "h",
     "x": "1.2 What every study day contains"
    },
    {
     "t": "table",
     "head": [
      "Block",
      "Typical time",
      "What you do"
     ],
     "rows": [
      [
       "Handbook",
       "1h30 – 2h",
       "Read the listed topics (numbers match the LearnLytics handbook table of contents). Short notes: definition, syntax, one example, one pitfall."
      ],
      [
       "Udemy lectures",
       "1h30 – 2h20",
       "Watch the listed lectures and code along. 1.25× is fine if you pause to type."
      ],
      [
       "Applied Practice",
       "2h (3h on Day 24)",
       "Hands-on tasks on the UrbanCart dataset. Each day ends with a \"Done when\" check."
      ],
      [
       "Workbook questions",
       "1h30 – 2h",
       "7–8 questions from the LearnLytics Practice Workbook (Beginner + selected Intermediate). The reference shows where each question sits in the Workbook."
      ],
      [
       "Interview drill",
       "30m",
       "A short spoken or timed exercise in interview format."
      ],
      [
       "Review",
       "15m",
       "Update the tracker, the error log and your bookmarks."
      ]
     ]
    },
    {
     "t": "p",
     "x": "Daily totals are 7h13m – 8h30m (average ≈ 8h), breaks not included. Sundays (Days 7, 14, 21, 28) are 3-hour revision days."
    },
    {
     "t": "h",
     "x": "1.3 Suggested daily timetable"
    },
    {
     "t": "table",
     "head": [
      "Time",
      "Block"
     ],
     "rows": [
      [
       "08:30 – 10:15",
       "Handbook reading + notes"
      ],
      [
       "10:15 – 10:30",
       "Break"
      ],
      [
       "10:30 – 12:30",
       "Udemy lectures (code along)"
      ],
      [
       "12:30 – 13:30",
       "Lunch"
      ],
      [
       "13:30 – 15:30",
       "Applied Practice"
      ],
      [
       "15:30 – 15:45",
       "Break"
      ],
      [
       "15:45 – 17:30",
       "Workbook questions"
      ],
      [
       "17:30 – 18:00",
       "Interview drill"
      ],
      [
       "18:00 – 18:15",
       "Review"
      ]
     ]
    },
    {
     "t": "h",
     "x": "1.4 How to use the Workbook questions"
    },
    {
     "t": "ul",
     "items": [
      "Attempt every question on your own first — closed book. Time-box it: about 12 minutes for a descriptive question, 15 for a scenario, 20 for a coding or database question.",
      "Then compare with the LearnLytics Solutions book. Mark it \"Got it\" or \"Needs Practice\".",
      "Every Sunday, redo all \"Needs Practice\" questions from that week without notes.",
      "\"Stretch\" questions are optional.",
      "Days 27 and 29 use unseen questions for the final assessments — do not look at them earlier."
     ]
    },
    {
     "t": "h",
     "x": "1.5 Assumptions used in this plan"
    },
    {
     "t": "ul",
     "items": [
      "Day 1 is a Monday. Days 7, 14, 21 and 28 are Sunday revision days.",
      "Power BI is the main BI tool; Tableau gets a quick-start on Day 26.",
      "The Udemy course \"Complete Data Analyst Bootcamp From Basics To Advanced\" is the only video source. Where it has nothing for a topic, Applied Practice covers it.",
      "SQL Server is used because the course teaches it; interviews may use PostgreSQL/MySQL.",
      "Excel 365 (or 2021) is assumed for XLOOKUP, dynamic arrays and LET. On older Excel, use Google Sheets for those tasks.",
      "Workbook questions are Beginner and Intermediate only — no Advanced.",
      "Lecture durations come from a print of the course page; \"≈\" means hidden or unreadable."
     ]
    },
    {
     "t": "h",
     "x": "1.6 Deliberately left for the Intermediate path"
    },
    {
     "t": "table",
     "head": [
      "Subject",
      "Not covered in this plan"
     ],
     "rows": [
      [
       "Excel",
       "VBA and macros (Unit 10), Apps Script, form controls, camera tool"
      ],
      [
       "SQL",
       "Stored procedures and transactions in depth, cloud warehouse tuning"
      ],
      [
       "Python",
       "APIs and web scraping (Ch 8), Streamlit (Ch 10), scikit-learn regression (Ch 12), clustering/PCA (Ch 14)"
      ],
      [
       "BI",
       "Tableau LODs and actions, Looker Studio, Looker/LookML, production gateways, schema drift"
      ],
      [
       "Statistics",
       "Bayesian methods beyond Bayes' rule, ANOVA in depth, sequential testing, ARIMA/Holt-Winters"
      ],
      [
       "Data Engineering",
       "Cloud warehouses, dbt materialisations and macros, Airflow, Kafka, governance/RBAC"
      ],
      [
       "AI-Era",
       "PandasAI, semantic layers and RAG, AutoML, SHAP/LIME, agentic workflows"
      ]
     ]
    }
   ]
  },
  {
   "id": "setup",
   "title": "2. Setup checklist + Create the UrbanCart practice dataset",
   "blocks": [
    {
     "t": "table",
     "head": [
      "Tool",
      "Why",
      "First needed"
     ],
     "rows": [
      [
       "Microsoft Excel 365 / 2021",
       "Cleaning, lookups, pivots, Power Query, dashboard",
       "Day 1"
      ],
      [
       "Google account (Sheets + Colab)",
       "QUERY function; Python in the browser",
       "Day 1"
      ],
      [
       "SQL Server Developer/Express + SSMS",
       "All SQL days (installed on Day 5 with the course)",
       "Day 5"
      ],
      [
       "Power BI Desktop (Windows)",
       "Modelling, DAX, reports",
       "Day 17"
      ],
      [
       "Tableau Public",
       "Quick-start only",
       "Day 26"
      ],
      [
       "GitHub account",
       "Version control basics",
       "Day 26"
      ]
     ]
    },
    {
     "t": "h",
     "x": "2.1 Create the UrbanCart practice dataset"
    },
    {
     "t": "p",
     "x": "Every Applied Practice task uses one fictional company, UrbanCart (an Indian e-commerce store). One dataset across Excel, SQL, Python and Power BI lets you check one tool against another."
    },
    {
     "t": "ol",
     "items": [
      "Open Google Colab → New notebook.",
      "Paste the full generator script into one cell and press Shift+Enter.",
      "Download urbancart_data.zip from the Files panel and unzip it into a folder DA30.",
      "You will see 9 clean tables plus a messy/ folder with two dirty files for cleaning practice."
     ]
    },
    {
     "t": "links",
     "items": [
      [
       "Download generator script (.py)",
       "assets/urbancart_data_generator.py"
      ],
      [
       "Download ready-made data (.zip)",
       "assets/urbancart_data.zip"
      ]
     ]
    },
    {
     "t": "note",
     "x": "The data is synthetic: anyone running the same script gets exactly the same numbers, and it contains no real person's data."
    }
   ]
  },
  {
   "id": "overview",
   "title": "3. 30-day overview",
   "blocks": [
    {
     "t": "overview"
    },
    {
     "t": "ul",
     "items": [
      "Week 1 (Days 1–7): Excel end to end, then SQL foundations.",
      "Week 2 (Days 8–14): job-level SQL (joins, CTEs, window functions, views) and core Python.",
      "Week 3 (Days 15–21): pandas, visualisation and EDA, Power BI with DAX, descriptive statistics.",
      "Week 4 (Days 22–28): inferential statistics and A/B testing, business analytics, storytelling and AI, data-engineering basics, Final Assessment 1.",
      "Week 5 (Days 29–30): Final Assessment 2 + mock interview, targeted revision and readiness calibration."
     ]
    }
   ]
  }
 ],
 "days": [
  {
   "n": 1,
   "weekday": "Monday",
   "week": 1,
   "title": "Setup + Excel Foundations: Cleaning & Validation",
   "total": 464,
   "type": "study",
   "subject": "Excel",
   "blocks": [
    {
     "label": "Handbook reading + notes",
     "min": 90
    },
    {
     "label": "Udemy lectures (code along)",
     "min": 95
    },
    {
     "label": "Applied Practice (UrbanCart)",
     "min": 120
    },
    {
     "label": "Workbook questions",
     "min": 114
    },
    {
     "label": "Interview drill",
     "min": 30
    },
    {
     "label": "Review: Study Tracker, error log, bookmarks",
     "min": 15
    }
   ],
   "why": "Every analyst job starts with a messy file. Today you learn the cleaning habits interviewers test first: never touch the raw sheet, fix text, dates and duplicates, and prove the result with row counts.",
   "done": "CLEAN sheet has 2,000 rows, 0 blank names, every phone is 10 digits and every signup date is a real date.",
   "drill": "\"Tell me about a time you cleaned messy data.\" Give a 90-second STAR answer using today's work. Then list, from memory, the 4 checks you run before trusting any file: row count, duplicates on the key, blanks per column, value ranges.",
   "udemy_note": "If you already know the Excel ribbon, the two \"Home Tab Font/Alignment Group\" lectures (23 min) are optional and not counted.",
   "handbook": [
    {
     "book": "Excel & Google Sheets",
     "topics": [
      "1.1 Text functions: TRIM, CLEAN, PROPER, LEN",
      "1.2 Extracting with LEFT, RIGHT, MID, FIND",
      "1.3 SUBSTITUTE & REPLACE for text fixes",
      "1.4 Flash Fill for pattern-based extraction",
      "1.5 Finding & removing duplicate records",
      "1.6 Data validation: dropdowns, date & number rules",
      "1.7 IFERROR, IFNA & ISERROR for error handling",
      "1.8 Standardizing date & number formats",
      "1.9 Auditing tools: trace precedents & dependents",
      "1.10 Basic math & descriptive stats: SUM, AVERAGE, COUNT"
     ]
    }
   ],
   "udemy": [
    {
     "section": "Introduction To The Course",
     "lecture": "What Does A Data Analyst Do and Its Roadmap",
     "duration": "18:19"
    },
    {
     "section": "Getting Started with Microsoft Excel",
     "lecture": "Home Tab Number Group Part 1",
     "duration": "12:03"
    },
    {
     "section": "Getting Started with Microsoft Excel",
     "lecture": "Home Tab Number Group Part 2",
     "duration": "9:58"
    },
    {
     "section": "Getting Started with Microsoft Excel",
     "lecture": "Excel Functions Video 1",
     "duration": "6:46"
    },
    {
     "section": "Getting Started with Microsoft Excel",
     "lecture": "Excel Functions Video 2",
     "duration": "≈10:00"
    },
    {
     "section": "Getting Started with Microsoft Excel",
     "lecture": "Excel Functions Video 3",
     "duration": "15:55"
    },
    {
     "section": "Getting Started with Microsoft Excel",
     "lecture": "Excel Functions Video 4",
     "duration": "12:18"
    },
    {
     "section": "Excel Dashboard 2",
     "lecture": "Data Understanding & Cleansing",
     "duration": "9:12"
    }
   ],
   "udemyMin": 95,
   "applied": [
    "Setup (15 min): run the UrbanCart generator (Appendix B) in Google Colab, download urbancart_data.zip and unzip it into a folder DA30. Make sub-folders day01 … day30 for your files.",
    "Open messy/customers_messy.csv in Excel. Copy it to a sheet named RAW and never edit it again. Do all work in a sheet named CLEAN that refers to RAW with formulas.",
    "Names: build clean_name = PROPER(TRIM(SUBSTITUTE(B2,CHAR(160),\" \"))). Use LEN before and after to count how many names changed. Why does TRIM alone fail on some rows? (Hint: non-breaking space.)",
    "Phones: remove spaces, \"-\", \"(\", \")\", \"+\" with nested SUBSTITUTE, then keep RIGHT(…,10). Add a check column: LEN = 10 and first digit between 6 and 9.",
    "City: apply TRIM + PROPER, then build a 6-row mapping table (Bombay→Mumbai, Bangalore→Bengaluru, Madras→Chennai, Calcutta→Kolkata, New Delhi→Delhi) and fix with IFERROR(VLOOKUP(…),cleaned_city). Lookups are covered properly tomorrow.",
    "Signup date has three text formats (2025-06-18, 13/06/2025, Jan 31 2025). Convert all to real dates with IF + DATE/LEFT/MID/RIGHT. Check: COUNT(column) equals the number of rows and MIN/MAX fall between 01-Jan-2025 and 30-Jun-2026.",
    "Email: LOWER + TRIM; flag blanks. Age: flag 0, 150 or 999 as \"CHECK\".",
    "Duplicates: COUNTIF on customer_id, then Remove Duplicates on a copy. You must end with exactly 2,000 customers (35 duplicates removed).",
    "Data validation: on a sheet ENTRY_FORM add a dropdown for segment, a date rule for signup_date (2025–2026) and a whole-number rule for age 18–80.",
    "Write a 5-line cleaning log: issue → rows affected → fix. This becomes your interview story."
   ],
   "workbook": [
    {
     "id": "XL-B01",
     "level": "Beginner",
     "ref": "Unit 01 · Warmup Q4",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "XL-B02",
     "level": "Beginner",
     "ref": "Unit 01 · Warmup Q5",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "XL-B03",
     "level": "Beginner",
     "ref": "Unit 01 · Warmup Q8",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "XL-I02",
     "level": "Intermediate",
     "ref": "Unit 01 · Interviewer Q4",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "XL-I04",
     "level": "Intermediate",
     "ref": "Unit 01 · Interviewer Q6",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "XL-I05",
     "level": "Intermediate",
     "ref": "Unit 01 · Interviewer Q8",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "XL-I01",
     "level": "Intermediate",
     "ref": "Unit 01 · Warmup Q9",
     "type": "Coding",
     "min": 20,
     "stretch": false
    }
   ]
  },
  {
   "n": 2,
   "weekday": "Tuesday",
   "week": 1,
   "title": "Excel: Lookups (XLOOKUP, INDEX-MATCH) + Conditional Formatting",
   "total": 448,
   "type": "study",
   "subject": "Excel",
   "blocks": [
    {
     "label": "Handbook reading + notes",
     "min": 90
    },
    {
     "label": "Udemy lectures (code along)",
     "min": 92
    },
    {
     "label": "Applied Practice (UrbanCart)",
     "min": 120
    },
    {
     "label": "Workbook questions",
     "min": 101
    },
    {
     "label": "Interview drill",
     "min": 30
    },
    {
     "label": "Review: Study Tracker, error log, bookmarks",
     "min": 15
    }
   ],
   "why": "Joining two tables is the single most-used skill in analyst work. In Excel that is a lookup. You will also learn why lookups silently fail and how to prove they did not.",
   "done": "0 \"Not found\" lookups and 0 mismatches between item revenue and order gross amount.",
   "drill": "Explain VLOOKUP vs INDEX-MATCH vs XLOOKUP in 60 seconds. Then answer: \"A lookup returns #N/A for 5% of rows even though the IDs look identical. Give 5 causes.\" (trailing spaces, number stored as text, non-breaking space, unlocked range, approximate match on unsorted data).",
   "handbook": [
    {
     "book": "Excel & Google Sheets",
     "topics": [
      "2.1 VLOOKUP syntax: exact vs approximate match",
      "2.2 Troubleshooting #N/A & #REF errors",
      "2.3 INDEX-MATCH: why it beats VLOOKUP",
      "2.4 XLOOKUP: spill results & multiple columns",
      "2.5 Two-way lookup with nested MATCH",
      "2.6 Wildcard lookups with * and ?",
      "2.7 Lookup across multiple sheets / workbooks",
      "2.8 HLOOKUP & horizontal lookups",
      "2.9 Handling missing values in lookups",
      "2.10 Modern best practice: Why XLOOKUP is the new standard",
      "6.1 Highlight cell rules (greater than, duplicates)",
      "6.2 Data bars & color scales",
      "6.3 Icon sets for KPI indicators",
      "6.4 Custom formula-based rules (The \"secret sauce\")",
      "6.5 Cross-column conditional formatting",
      "6.7 Managing & prioritizing rule order",
      "6.8 Using formatting to find data entry errors"
     ]
    }
   ],
   "udemy": [
    {
     "section": "Getting Started with Microsoft Excel",
     "lecture": "Excel Functions Video 5",
     "duration": "6:12"
    },
    {
     "section": "Getting Started with Microsoft Excel",
     "lecture": "Excel Functions Video 6",
     "duration": "7:16"
    },
    {
     "section": "Getting Started with Microsoft Excel",
     "lecture": "Excel Functions Video 7",
     "duration": "8:44"
    },
    {
     "section": "Getting Started with Microsoft Excel",
     "lecture": "Excel Functions Video 8",
     "duration": "6:22"
    },
    {
     "section": "Getting Started with Microsoft Excel",
     "lecture": "Excel Functions Video 9 VLookUp Function",
     "duration": "12:41"
    },
    {
     "section": "Getting Started with Microsoft Excel",
     "lecture": "Excel Functions Video 10 XLookUp Function",
     "duration": "9:47"
    },
    {
     "section": "Getting Started with Microsoft Excel",
     "lecture": "Home Tab Styles Group Conditional Formatting 1",
     "duration": "8:47"
    },
    {
     "section": "Getting Started with Microsoft Excel",
     "lecture": "Home Tab Styles Group Conditional Formatting 2",
     "duration": "6:55"
    },
    {
     "section": "Excel Dashboard 2",
     "lecture": "Data Transformation (Removing Data Quality Issues using VLookUp Function)",
     "duration": "14:53"
    },
    {
     "section": "Excel Dashboard 2",
     "lecture": "Adding Age Group & Production Cost Per Unit Column",
     "duration": "10:42"
    }
   ],
   "udemyMin": 92,
   "applied": [
    "Load orders.csv, customers.csv, products.csv, order_items.csv and targets.csv into one workbook. Format each as an Excel Table (Ctrl+T) with a clear name (tblOrders, tblCustomers …).",
    "In order_items, bring product_name, category and unit_cost from products with XLOOKUP. Add line_revenue = quantity × unit_price and line_margin = quantity × (unit_price − unit_cost).",
    "In orders, bring city, region, segment and acquisition_channel from customers with XLOOKUP (if_not_found = \"Not found\"). Repeat city with INDEX-MATCH and with VLOOKUP, then insert a new column inside customers and watch VLOOKUP break while the other two survive.",
    "Two-way lookup: turn targets into a month × region grid and fetch each order's monthly regional target with INDEX(MATCH, MATCH).",
    "Approximate match: create a band table (0 = Small, 1,000 = Medium, 3,000 = Large, 7,000 = Premium) and band every order by net_amount with XLOOKUP match_mode −1. Do it again with VLOOKUP TRUE and confirm both agree.",
    "Conditional formatting: red fill for Returned orders using a formula rule (=$G2=\"Returned\", where G is the status column), data bars on net_amount, an icon set on margin %, and a rule that flags any \"Not found\" lookup.",
    "Reconciliation: SUMIFS line_revenue by order_id and compare with orders.gross_amount. Count mismatches (target: 0)."
   ],
   "workbook": [
    {
     "id": "XL-B04",
     "level": "Beginner",
     "ref": "Unit 02 · Interviewer Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "XL-B05",
     "level": "Beginner",
     "ref": "Unit 02 · Interviewer Q5",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "XL-I07",
     "level": "Intermediate",
     "ref": "Unit 02 · Interviewer Q2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "XL-I09",
     "level": "Intermediate",
     "ref": "Unit 02 · Interviewer Q6",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "XL-I11",
     "level": "Intermediate",
     "ref": "Unit 02 · Interviewer Q9",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "XL-B10",
     "level": "Beginner",
     "ref": "Unit 06 · Interviewer Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "XL-I27",
     "level": "Intermediate",
     "ref": "Unit 06 · Interviewer Q5",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    }
   ]
  },
  {
   "n": 3,
   "weekday": "Wednesday",
   "week": 1,
   "title": "Excel: Pivot Tables, Dynamic Arrays & Statistical Functions",
   "total": 465,
   "type": "study",
   "subject": "Excel",
   "blocks": [
    {
     "label": "Handbook reading + notes",
     "min": 105
    },
    {
     "label": "Udemy lectures (code along)",
     "min": 88
    },
    {
     "label": "Applied Practice (UrbanCart)",
     "min": 120
    },
    {
     "label": "Workbook questions",
     "min": 107
    },
    {
     "label": "Interview drill",
     "min": 30
    },
    {
     "label": "Review: Study Tracker, error log, bookmarks",
     "min": 15
    }
   ],
   "why": "Pivots answer 80% of \"quick numbers\" requests from managers. Dynamic arrays and basic statistics turn those numbers into a defensible insight.",
   "done": "An INSIGHTS sheet with 5 numbered findings, each containing a number and a \"so what\".",
   "drill": "\"Mean or median order value — which one do you report to the CEO and why?\" Then a speed drill: from raw orders, build revenue by month × region in under 3 minutes (time yourself).",
   "handbook": [
    {
     "book": "Excel & Google Sheets",
     "topics": [
      "3.1 Building your first pivot table",
      "3.2 Row, column, value & filter fields",
      "3.3 Grouping dates (months/quarters), numbers & text",
      "3.4 Calculated fields & items",
      "3.5 Slicers & timelines for interactivity",
      "3.6 Pivot charts & chart type selection",
      "3.7 GETPIVOTDATA function",
      "3.8 Refresh strategies & data source changes",
      "3.9 Pivot table layouts: Compact vs Tabular",
      "3.10 Top 10 filters inside Pivots",
      "4.1 Understanding \"Spill\" logic in modern Excel",
      "4.2 Dynamic arrays: FILTER, SORT, UNIQUE",
      "4.4 SUMPRODUCT for multi-criteria aggregation",
      "4.5 SUMIFS vs SUMPRODUCT compared",
      "4.8 LET and LAMBDA for creating custom formulas",
      "7.1 Descriptive stats: MEDIAN, MODE, STDEV",
      "7.2 Population vs Sample variance",
      "7.3 PERCENTILE, QUARTILE & IQR calculation",
      "7.4 CORREL & COVAR for correlation analysis",
      "7.9 Weighted averages using SUMPRODUCT"
     ]
    }
   ],
   "udemy": [
    {
     "section": "Excel Dashboard 1",
     "lecture": "Pivot Tables Lecture 1",
     "duration": "≈14:30"
    },
    {
     "section": "Excel Dashboard 1",
     "lecture": "Pivot Tables Lecture 2",
     "duration": "11:55"
    },
    {
     "section": "Excel Dashboard 1",
     "lecture": "Creating & Formatting the Column Chart",
     "duration": "12:14"
    },
    {
     "section": "Excel Dashboard 1",
     "lecture": "Creating & Formatting the Bar Chart",
     "duration": "10:21"
    },
    {
     "section": "Excel Dashboard 1",
     "lecture": "Creating & Formatting a Line Chart",
     "duration": "9:56"
    },
    {
     "section": "Excel Dashboard 1",
     "lecture": "Creating & Formatting an Area Chart",
     "duration": "11:24"
    },
    {
     "section": "Excel Dashboard 1",
     "lecture": "Creating & Formatting a Pie Chart",
     "duration": "10:28"
    },
    {
     "section": "Excel Dashboard 1",
     "lecture": "Creating the Dashboard",
     "duration": "6:45"
    }
   ],
   "udemyMin": 88,
   "applied": [
    "Using the enriched orders table from Day 2, build a pivot: net revenue by month (grouped into Year → Quarter → Month) × region, shown also as % of column total.",
    "Top 5 cities by revenue with a Top-10 filter. Add slicers for segment and acquisition_channel plus a timeline, and connect them to two pivots.",
    "AOV trap: a calculated field cannot count orders. Add a helper column order_count = 1, then AOV = net_amount / order_count. Write one line on why the helper is needed.",
    "Pivot chart: monthly revenue line. Find the October–November peak and write a one-line insight with the % uplift versus the previous two months.",
    "Dynamic arrays: UNIQUE list of categories; SORT(FILTER(…)) of West-region orders above ₹5,000; top-10 customers by spend using LET + SORTBY + TAKE.",
    "Same question, two ways: revenue from Android + UPI + Delivered orders in Q4 2025 with SUMPRODUCT and with SUMIFS. Both must match.",
    "Statistics: AVERAGE vs MEDIAN of net_amount, STDEV.S, QUARTILE.INC, IQR, Tukey fences (Q1 − 1.5×IQR, Q3 + 1.5×IQR). Count outliers but do not delete them.",
    "CORREL between daily Meta Ads spend (marketing_spend) and daily order count (COUNTIFS). Write whether you would call it a strong relationship, and why correlation is not proof.",
    "Put 3 headline numbers in a small summary box using GETPIVOTDATA so they survive pivot changes."
   ],
   "workbook": [
    {
     "id": "XL-B06",
     "level": "Beginner",
     "ref": "Unit 03 · Interviewer Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "XL-I13",
     "level": "Intermediate",
     "ref": "Unit 03 · Interviewer Q3",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "XL-I16",
     "level": "Intermediate",
     "ref": "Unit 03 · Interviewer Q6",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "XL-B07",
     "level": "Beginner",
     "ref": "Unit 04 · Interviewer Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "XL-I18",
     "level": "Intermediate",
     "ref": "Unit 04 · Interviewer Q2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "XL-I21",
     "level": "Intermediate",
     "ref": "Unit 04 · Interviewer Q9",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "XL-B11",
     "level": "Beginner",
     "ref": "Unit 07 · Interviewer Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "XL-I30",
     "level": "Intermediate",
     "ref": "Unit 07 · Interviewer Q2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    }
   ]
  },
  {
   "n": 4,
   "weekday": "Thursday",
   "week": 1,
   "title": "Excel: Power Query + One-Page Dashboard + Google Sheets QUERY",
   "total": 458,
   "type": "study",
   "subject": "Excel",
   "blocks": [
    {
     "label": "Handbook reading + notes",
     "min": 105
    },
    {
     "label": "Udemy lectures (code along)",
     "min": 86
    },
    {
     "label": "Applied Practice (UrbanCart)",
     "min": 120
    },
    {
     "label": "Workbook questions",
     "min": 102
    },
    {
     "label": "Interview drill",
     "min": 30
    },
    {
     "label": "Review: Study Tracker, error log, bookmarks",
     "min": 15
    }
   ],
   "why": "Power Query makes your cleaning repeatable: next month you click Refresh instead of redoing Day 1. Then you package numbers into a dashboard a manager can read in 5 seconds.",
   "done": "The dashboard prints on one page, and Refresh All updates everything without manual fixes.",
   "drill": "Give a 2-minute walkthrough of your dashboard to a \"Sales Head\": which decision does each chart support? Then answer: \"Why use Power Query instead of formulas?\"",
   "handbook": [
    {
     "book": "Excel & Google Sheets",
     "topics": [
      "5.1 Power Query editor walkthrough",
      "5.2 Importing: CSV, Excel, web & databases",
      "5.3 Data type detection & transformation",
      "5.4 Filtering, sorting & grouping rows",
      "5.5 Merge queries (joins) & append queries (stacking)",
      "5.6 Unpivoting columns (converting wide data to tall)",
      "5.7 Custom & conditional columns",
      "5.9 Query refresh & dependency management",
      "8.1 Dashboard layout & UX principles",
      "8.2 Dynamic named ranges for live charts",
      "8.3 KPI cards with conditional formatting",
      "8.4 Sparklines for inline trend visualization",
      "8.5 Linking charts & slicers dynamically",
      "8.8 Protecting sheets & locking dashboard cells",
      "8.9 Print setup & PDF export",
      "8.10 Color theory for professional reports",
      "9.1 QUERY function: SQL-style data queries in Sheets",
      "9.3 ARRAYFORMULA for auto-expanding formulas",
      "9.7 FILTER and SORT differences vs Excel"
     ]
    }
   ],
   "udemy": [
    {
     "section": "Power Query Editor (MS Excel)",
     "lecture": "Data Profiling (Column Distribution)",
     "duration": "10:25"
    },
    {
     "section": "Power Query Editor (MS Excel)",
     "lecture": "Data Profiling (Column Profile & Column Quality)",
     "duration": "7:16"
    },
    {
     "section": "Power Query Editor (MS Excel)",
     "lecture": "Combining Queries",
     "duration": "3:58"
    },
    {
     "section": "Power Query Editor (MS Excel)",
     "lecture": "Inner Join Concept",
     "duration": "8:30"
    },
    {
     "section": "Power Query Editor (MS Excel)",
     "lecture": "Left Join Concept",
     "duration": "6:16"
    },
    {
     "section": "Power Query Editor (MS Excel)",
     "lecture": "Full Outer Join Concept",
     "duration": "6:15"
    },
    {
     "section": "Power Query Editor (MS Excel)",
     "lecture": "Left & Right Anti Join Concept",
     "duration": "5:46"
    },
    {
     "section": "Power Query Editor (MS Excel)",
     "lecture": "Nulls in SQL Server & Power Query Editor",
     "duration": "4:58"
    },
    {
     "section": "Power Query Editor (MS Excel)",
     "lecture": "Appending two tables",
     "duration": "7:05"
    },
    {
     "section": "Power Query Editor (MS Excel)",
     "lecture": "Appending three tables",
     "duration": "≈2:14"
    },
    {
     "section": "Power Query Editor (MS Excel)",
     "lecture": "Power Query Editor Exercise 1",
     "duration": "7:43"
    },
    {
     "section": "Power Query Editor (MS Excel)",
     "lecture": "Power Query Editor Exercise 2",
     "duration": "6:51"
    },
    {
     "section": "Power Query Editor (MS Excel)",
     "lecture": "Power Query Editor Exercise 3",
     "duration": "9:02"
    }
   ],
   "udemyMin": 86,
   "applied": [
    "Power Query: import customers_messy.csv and redo Day 1 as Applied Steps (Trim, Clean, Capitalize Each Word, Replace Values for city variants, remove duplicates on customer_id). Turn on Column quality/distribution and note what it shows.",
    "Dates: mixed text formats need care. Add a conditional column that parses each pattern separately (or use \"Using Locale\" for dd/mm). Final row count must equal your Day 1 result (2,000).",
    "Merge: orders LEFT JOIN customers. Then a Left Anti join from customers to orders: how many customers never ordered? Write the number down — you will check it again in SQL on Day 8.",
    "Append: filter orders into a 2025 query and a 2026 query, append them back and confirm the row count equals the original.",
    "Unpivot: pivot targets to a wide month × region grid, then unpivot it back to tall format. Explain in two lines why tall data is better for pivots and Power BI.",
    "Refresh test: add 10 fake rows to a copy of the source CSV, click Refresh All and confirm they flow through every step.",
    "Dashboard (one page, three-zone layout): 4 KPI cards (Net Revenue, Orders, AOV, Return Rate %), monthly trend line, revenue by region bar, top-5 categories, slicers for region and channel. Lock input cells, protect the sheet and export a one-page PDF.",
    "Google Sheets: upload orders.csv and write 3 QUERY formulas, for example: delivered revenue by payment method; top 5 order dates by revenue; monthly orders for Android."
   ],
   "workbook": [
    {
     "id": "XL-B08",
     "level": "Beginner",
     "ref": "Unit 05 · Interviewer Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "XL-B09",
     "level": "Beginner",
     "ref": "Unit 05 · Interviewer Q3",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "XL-I22",
     "level": "Intermediate",
     "ref": "Unit 05 · Interviewer Q2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "XL-I24",
     "level": "Intermediate",
     "ref": "Unit 05 · Interviewer Q6",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "XL-B12",
     "level": "Beginner",
     "ref": "Unit 08 · Interviewer Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "XL-I35",
     "level": "Intermediate",
     "ref": "Unit 08 · Interviewer Q5",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "XL-B13",
     "level": "Beginner",
     "ref": "Unit 09 · Interviewer D2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "XL-I38",
     "level": "Intermediate",
     "ref": "Unit 09 · Interviewer D1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    }
   ]
  },
  {
   "n": 5,
   "weekday": "Friday",
   "week": 1,
   "title": "SQL Foundations: SELECT, WHERE, NULLs & Type Casting",
   "total": 507,
   "type": "study",
   "subject": "SQL",
   "blocks": [
    {
     "label": "Handbook reading + notes",
     "min": 95
    },
    {
     "label": "Udemy lectures (code along)",
     "min": 129
    },
    {
     "label": "Applied Practice (UrbanCart)",
     "min": 120
    },
    {
     "label": "Workbook questions",
     "min": 118
    },
    {
     "label": "Interview drill",
     "min": 30
    },
    {
     "label": "Review: Study Tracker, error log, bookmarks",
     "min": 15
    }
   ],
   "why": "SQL is asked in almost every DA interview. Today you set up SQL Server, load UrbanCart and master filtering plus the NULL rules that cause most silent errors.",
   "done": "All queries saved and commented; the staging conversion shows 0 failed rows.",
   "drill": "Explain the logical order of a query (FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY) and why a SELECT alias cannot be used in WHERE. Then write 5 small queries in 10 minutes without notes.",
   "handbook": [
    {
     "book": "SQL for Data Analysts",
     "topics": [
      "1.1 Basic SELECT syntax: columns & aliases",
      "1.2 SELECT DISTINCT to remove duplicates",
      "1.3 Filtering rows with WHERE clause",
      "1.4 Comparison operators: =, <>, >, <, >=, <=",
      "1.5 Logical operators: AND, OR, NOT",
      "1.6 BETWEEN, IN, and NOT IN filters",
      "1.7 Wildcard filtering with LIKE (%, _)",
      "1.8 Sorting results with ORDER BY (ASC / DESC)",
      "1.9 Limiting results: LIMIT, TOP, FETCH NEXT",
      "1.10 Column aliasing with AS",
      "2.1 What NULL means: unknown vs empty",
      "2.2 IS NULL and IS NOT NULL filters",
      "2.3 COALESCE to replace NULLs with defaults",
      "2.4 NULLIF to convert a value into NULL",
      "2.5 CAST and CONVERT for explicit type conversion",
      "2.6 TRY_CAST and TRY_CONVERT for safe conversions",
      "2.7 Implicit vs explicit type casting pitfalls",
      "2.8 ISNULL and NVL: dialect-specific alternatives",
      "2.9 NULLs in math: what happens when you add 5 to NULL?",
      "2.10 Handling NULLs in logical conditions"
     ]
    }
   ],
   "udemy": [
    {
     "section": "SQL: Course Introduction & Overview",
     "lecture": "SQL Course Introduction",
     "duration": "3:17"
    },
    {
     "section": "SQL: Course Introduction & Overview",
     "lecture": "SQL Overview",
     "duration": "10:49"
    },
    {
     "section": "SQL: Course Introduction & Overview",
     "lecture": "SQL Server Download & Install",
     "duration": "10:38"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "SQL Select Statement",
     "duration": "13:51"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "SQL Select Distinct",
     "duration": "6:51"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "SQL Where Clause",
     "duration": "7:44"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "SQL Order By Clause",
     "duration": "7:23"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "SQL AND & OR Operator",
     "duration": "10:54"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "SQL NOT, BETWEEN & IN Operators",
     "duration": "14:45"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "SQL Null Operator",
     "duration": "7:40"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "SQL Comments & TOP N",
     "duration": "8:17"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "SQL Like Operator",
     "duration": "26:40"
    }
   ],
   "udemyMin": 129,
   "applied": [
    "Install SQL Server (Developer or Express) and SSMS as shown in the course. Create a database UrbanCart and load customers, products, orders, order_items, employees, targets and marketing_spend with \"Import Flat File\". Check every table with SELECT COUNT(*) against Appendix A.",
    "Save every query in day05.sql with a comment line on top saying what business question it answers.",
    "Q1: West-region Corporate customers, newest signups first.  Q2: DISTINCT acquisition channels, and the number of distinct cities.",
    "Q3: Orders from 1 Oct to 30 Nov 2025 with net_amount > 5,000. Use a half-open range (order_date >= '2025-10-01' AND order_date < '2025-12-01').",
    "Q4: TOP 10 Delivered orders by net_amount.  Q5: Customers whose name starts with \"A\" and ends with \"a\".  Q6: Products whose name contains \"Wireless\" or \"Smart\".",
    "Q7: Orders paid by UPI or Wallet on a device other than Desktop (IN + <>).",
    "NULLs: import messy/orders_raw.csv as a staging table with every column as text (NVARCHAR). Count blank statuses, convert them with NULLIF(status,'') and label them with COALESCE(…,'Unknown').",
    "Types: remove \"₹\" and \",\" from net_amount with REPLACE, then TRY_CAST to DECIMAL(12,2). Count rows that still fail (target: 0).",
    "Prove the traps: SELECT 5 + NULL; and show that WHERE status <> 'Delivered' drops NULL rows.",
    "Dialect note: rewrite Q4 for PostgreSQL/MySQL (LIMIT) as a comment. Interviews may use any dialect (see Appendix D)."
   ],
   "workbook": [
    {
     "id": "SQL-B01",
     "level": "Beginner",
     "ref": "Unit 01 · Original Q4",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SQL-B02",
     "level": "Beginner",
     "ref": "Unit 01 · Original Q5",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "SQL-B04",
     "level": "Beginner",
     "ref": "Unit 01 · Original Q8",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "SQL-I01",
     "level": "Intermediate",
     "ref": "Unit 01 · Original Q13",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SQL-B05",
     "level": "Beginner",
     "ref": "Unit 02 · Original Q6",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SQL-B06",
     "level": "Beginner",
     "ref": "Unit 02 · Original Q13",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "SQL-B07",
     "level": "Beginner",
     "ref": "Unit 02 · Original Q15",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "SQL-I05",
     "level": "Intermediate",
     "ref": "Unit 02 · Original Q7",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SQL-I10",
     "level": "Intermediate",
     "ref": "Unit 02 · Original Q16",
     "type": "Coding",
     "min": 20,
     "stretch": true
    }
   ]
  },
  {
   "n": 6,
   "weekday": "Saturday",
   "week": 1,
   "title": "SQL: GROUP BY, HAVING, ROLLUP & CASE WHEN",
   "total": 499,
   "type": "study",
   "subject": "SQL",
   "blocks": [
    {
     "label": "Handbook reading + notes",
     "min": 90
    },
    {
     "label": "Udemy lectures (code along)",
     "min": 129
    },
    {
     "label": "Applied Practice (UrbanCart)",
     "min": 120
    },
    {
     "label": "Workbook questions",
     "min": 115
    },
    {
     "label": "Interview drill",
     "min": 30
    },
    {
     "label": "Review: Study Tracker, error log, bookmarks",
     "min": 15
    }
   ],
   "why": "Managers ask for numbers \"by month, by region, by channel\". GROUP BY and CASE turn raw rows into those business tables.",
   "done": "SQL and Excel monthly revenue match exactly.",
   "drill": "In 5 minutes, write: \"% of orders paid by COD in each region, highest first.\" Then explain to a non-technical person why \"8,500 customers ordered\" can be wrong (COUNT vs COUNT DISTINCT).",
   "handbook": [
    {
     "book": "SQL for Data Analysts",
     "topics": [
      "3.1 Aggregate functions: SUM, COUNT, AVG, MIN, MAX",
      "3.2 GROUP BY syntax and how it works",
      "3.3 Filtering grouped results with HAVING",
      "3.4 WHERE vs HAVING: key differences",
      "3.5 COUNT(*) vs COUNT(column) vs COUNT(DISTINCT)",
      "3.6 Grouping by multiple columns",
      "3.7 ROLLUP for subtotals & grand totals",
      "3.8 CUBE for multi-dimensional aggregations",
      "3.9 GROUPING SETS for custom aggregation levels",
      "3.10 NULLs in aggregate functions: what gets ignored?",
      "8.1 CASE WHEN syntax (Simple vs Searched)",
      "8.2 CASE WHEN inside aggregates (Pivot logic)"
     ]
    }
   ],
   "udemy": [
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "SQL MAX & Group BY",
     "duration": "16:06"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "SQL MIN Function & Group BY",
     "duration": "7:42"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "SUM, AVG, COUNT & Group BY",
     "duration": "29:36"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "Group BY Concept",
     "duration": "13:20"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "Group BY Example SQL Server",
     "duration": "6:39"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "SQL Having Clause",
     "duration": "9:13"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "SQL Where & Having Clause Difference",
     "duration": "9:20"
    },
    {
     "section": "SQL Functions",
     "lecture": "ISNULL & Coalesce Functions",
     "duration": "11:30"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "SQL Case in Select statement & Order BY Clause",
     "duration": "14:34"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "Nested CASE statement",
     "duration": "10:47"
    }
   ],
   "udemyMin": 129,
   "applied": [
    "Monthly KPI table for Delivered orders: month, orders, unique customers, net revenue, AOV. (Month key: FORMAT(order_date,'yyyy-MM') or DATEFROMPARTS.)",
    "Revenue by region × segment WITH ROLLUP. Use GROUPING() to label subtotal rows as \"All\".",
    "On orders_raw: compare COUNT(*), COUNT(status) and COUNT(DISTINCT order_id). Explain each difference in one line.",
    "HAVING: cities with more than 300 orders and AOV above ₹3,000.",
    "CASE: put every order into the Day 2 value bands and count orders and revenue per band.",
    "Pivot with CASE inside SUM: one row per month with Delivered, Cancelled and Returned counts plus Return Rate % (Returned ÷ all orders).",
    "From order_items only: top 10 product_ids by revenue, keeping only products that sold more than 200 units (HAVING SUM(quantity) > 200).",
    "Reconcile: your SQL monthly revenue must equal your Day 3 Excel pivot to the rupee. If not, find out why before moving on."
   ],
   "workbook": [
    {
     "id": "SQL-B08",
     "level": "Beginner",
     "ref": "Unit 03 · Original Q7",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SQL-B09",
     "level": "Beginner",
     "ref": "Unit 03 · Original Q8",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SQL-B10",
     "level": "Beginner",
     "ref": "Unit 03 · Original Q13",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "SQL-I11",
     "level": "Intermediate",
     "ref": "Unit 03 · Original Q6",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SQL-I13",
     "level": "Intermediate",
     "ref": "Unit 03 · Original Q14",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "SQL-I14",
     "level": "Intermediate",
     "ref": "Unit 03 · Original Q15",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "SQL-B15",
     "level": "Beginner",
     "ref": "Unit 08 · Original D1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SQL-I42",
     "level": "Intermediate",
     "ref": "Unit 08 · Original D2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    }
   ]
  },
  {
   "n": 7,
   "weekday": "Sunday",
   "week": 1,
   "title": "Week 1 Revision (Excel + SQL basics)",
   "total": 180,
   "type": "sunday",
   "subject": "Revision",
   "blocks": [
    {
     "label": "Redo every \"Needs Practice\" Workbook question from this week (closed book)",
     "min": 45
    },
    {
     "label": "Weekly self-test (timed, closed book) — 6 tasks below",
     "min": 60
    },
    {
     "label": "Update your one-page cheat sheets",
     "min": 45
    },
    {
     "label": "Error-log review, re-watch at most 1 bookmarked lecture, plan next week",
     "min": 30
    }
   ],
   "sun_focus": "Excel cleaning, lookups, pivots, Power Query; SQL filtering, NULLs, GROUP BY, CASE.",
   "selfTest": [
    "Excel: PROPER(TRIM(A2)) still leaves an odd gap in some names. Why, and what is the fix?",
    "Excel: write an XLOOKUP that returns a customer's region, or \"Unknown\" if the ID is missing.",
    "Excel: pivot — % share of net revenue by acquisition_channel for Q4 2025.",
    "SQL: top 5 cities by Delivered revenue in January–June 2026.",
    "SQL: monthly Return Rate % using CASE inside an aggregate.",
    "Explain WHERE vs HAVING in three lines with an UrbanCart example."
   ]
  },
  {
   "n": 8,
   "weekday": "Monday",
   "week": 2,
   "title": "SQL: JOINs, Self Join & Set Operations",
   "total": 508,
   "type": "study",
   "subject": "SQL",
   "blocks": [
    {
     "label": "Handbook reading + notes",
     "min": 95
    },
    {
     "label": "Udemy lectures (code along)",
     "min": 133
    },
    {
     "label": "Applied Practice (UrbanCart)",
     "min": 120
    },
    {
     "label": "Workbook questions",
     "min": 115
    },
    {
     "label": "Interview drill",
     "min": 30
    },
    {
     "label": "Review: Study Tracker, error log, bookmarks",
     "min": 15
    }
   ],
   "why": "Real questions need data from several tables. Most wrong numbers in analytics come from joins that silently drop or duplicate rows, so you will practise spotting both.",
   "done": "You can explain the fan-out problem in three lines using your own numbers.",
   "drill": "On paper: table A has 5 rows and B has 4 rows, with one key repeated twice in B. Predict the row counts for INNER, LEFT and FULL joins, then check in SQL. Then solve \"employees who earn more than their manager\" without notes.",
   "handbook": [
    {
     "book": "SQL for Data Analysts",
     "topics": [
      "4.1 Understanding relational JOIN logic",
      "4.2 INNER JOIN: matching rows only",
      "4.3 LEFT JOIN: all left rows + matched right rows",
      "4.4 RIGHT JOIN: all right rows + matched left rows",
      "4.5 FULL OUTER JOIN: all rows from both tables",
      "4.6 CROSS JOIN: cartesian product use cases",
      "4.7 SELF JOIN: joining a table to itself",
      "4.8 Joining on multiple conditions",
      "4.9 Joining more than two tables",
      "4.10 Common JOIN mistakes & NULLs in results",
      "5.1 What are set operations and when to use them",
      "5.2 UNION to combine results from two queries",
      "5.3 UNION vs UNION ALL: duplicates & performance",
      "5.4 INTERSECT to find common rows between queries",
      "5.5 EXCEPT / MINUS to find rows in one but not another",
      "5.6 Column count & data type rules for set operations",
      "5.8 Using set operations vs JOINs: when each fits"
     ]
    }
   ],
   "udemy": [
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "Inner Join Concept",
     "duration": "14:45"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "Left Join Concept",
     "duration": "9:32"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "Left Join Example",
     "duration": "8:21"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "Right Join Concept",
     "duration": "8:13"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "Right Join Example",
     "duration": "9:30"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "Left & Right Anti Join",
     "duration": "17:49"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "Left & Right Anti Join Example",
     "duration": "3:49"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "Full Outer Join",
     "duration": "14:10"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "Self Join",
     "duration": "10:43"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "Union & Union All",
     "duration": "12:44"
    },
    {
     "section": "SQL Basics Questions",
     "lecture": "Questions Set - 3 (Joins)",
     "duration": "23:29"
    }
   ],
   "udemyMin": 133,
   "applied": [
    "Order fact: orders INNER JOIN customers to add region, segment and channel. Check that the row count did not change.",
    "Category margin: order_items JOIN products; revenue, cost and gross margin % by category, sorted by margin.",
    "Customers who never ordered: LEFT JOIN … WHERE o.order_id IS NULL, and again with NOT EXISTS. Both counts must match your Day 4 Power Query number.",
    "Fan-out trap: join orders to order_items and SUM(o.net_amount). Compare with SUM over orders alone. Explain the inflation and fix it by aggregating items first.",
    "Self join on employees: employee, manager name and manager title; then employees who earn more than their manager.",
    "Revenue vs target: aggregate Delivered revenue by month × region and join targets (month as 'yyyy-MM'). Show achievement %.",
    "Set operations: customers who ordered in both 2025 and 2026 (INTERSECT); ordered in 2025 but not 2026 (EXCEPT) — your \"lapsed\" list; UNION ALL monthly region rows with a final TOTAL row.",
    "Scaffold with CROSS JOIN: every month × every region, LEFT JOIN actuals, show 0 where nothing was sold."
   ],
   "workbook": [
    {
     "id": "SQL-B11",
     "level": "Beginner",
     "ref": "Unit 04 · Original Q6",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SQL-B12",
     "level": "Beginner",
     "ref": "Unit 05 · Original D1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SQL-I16",
     "level": "Intermediate",
     "ref": "Unit 04 · Original Q7",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SQL-I17",
     "level": "Intermediate",
     "ref": "Unit 04 · Original Q8",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SQL-I18",
     "level": "Intermediate",
     "ref": "Unit 04 · Original Q10",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "SQL-I21",
     "level": "Intermediate",
     "ref": "Unit 04 · Original Q14",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "SQL-I22",
     "level": "Intermediate",
     "ref": "Unit 04 · Original Q16",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "SQL-I23",
     "level": "Intermediate",
     "ref": "Unit 05 · Original D2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    }
   ]
  },
  {
   "n": 9,
   "weekday": "Tuesday",
   "week": 2,
   "title": "SQL: Subqueries, EXISTS & CTEs (incl. Recursive)",
   "total": 495,
   "type": "study",
   "subject": "SQL",
   "blocks": [
    {
     "label": "Handbook reading + notes",
     "min": 90
    },
    {
     "label": "Udemy lectures (code along)",
     "min": 139
    },
    {
     "label": "Applied Practice (UrbanCart)",
     "min": 120
    },
    {
     "label": "Workbook questions",
     "min": 101
    },
    {
     "label": "Interview drill",
     "min": 30
    },
    {
     "label": "Review: Study Tracker, error log, bookmarks",
     "min": 15
    }
   ],
   "why": "CTEs let you break a hard question into small readable steps — exactly how interviewers want you to think out loud.",
   "done": "The org chart shows four levels and the date spine has 181 rows.",
   "drill": "\"Find each customer's second-highest order value\" — solve it 2 ways (subquery and TOP/OFFSET). Explain correlated vs non-correlated subqueries in 45 seconds.",
   "handbook": [
    {
     "book": "SQL for Data Analysts",
     "topics": [
      "6.1 What is a subquery and where to use it",
      "6.2 Subqueries in SELECT (scalar subqueries)",
      "6.3 Subqueries in WHERE (filtering with results)",
      "6.4 Subqueries in FROM (derived tables)",
      "6.5 Correlated vs non-correlated subqueries",
      "6.6 EXISTS and NOT EXISTS operators",
      "6.7 CTE syntax with the WITH clause",
      "6.8 Multiple CTEs in a single query",
      "6.9 Recursive CTEs for hierarchical data",
      "6.10 CTEs vs subqueries: readability & performance"
     ]
    }
   ],
   "udemy": [
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "Sub Queries",
     "duration": "12:33"
    },
    {
     "section": "Advanced SQL",
     "lecture": "Common Table Expressions - 1",
     "duration": "21:53"
    },
    {
     "section": "Advanced SQL",
     "lecture": "Common Table Expressions - 2",
     "duration": "17:47"
    },
    {
     "section": "Advanced SQL",
     "lecture": "Recursive Common Table Expressions",
     "duration": "14:23"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "SQL Order of Execution",
     "duration": "8:54"
    },
    {
     "section": "SQL Basics Questions",
     "lecture": "Questions Set - 1",
     "duration": "≈14:00"
    },
    {
     "section": "SQL Basics Questions",
     "lecture": "Questions Set - 2",
     "duration": "19:29"
    },
    {
     "section": "SQL Basics Questions",
     "lecture": "Questions Set - 4 (Joins)",
     "duration": "29:38"
    }
   ],
   "udemyMin": 139,
   "applied": [
    "Scalar subquery: every order with its % difference from the overall average order value.",
    "Derived table: customers whose lifetime spend is above the average customer's spend. How many are there?",
    "Correlated subquery: each customer's largest order. Rewrite it with GROUP BY + JOIN and compare the execution time.",
    "EXISTS: customers who bought both Electronics and Beauty products.",
    "Multiple CTEs: cte_rev (monthly revenue by region) → cte_tgt (targets) → final: months in which all four regions missed target.",
    "Recursive CTE: employee org chart with level number and a path such as \"Kavita Rao > Sanjay Kapoor > …\".",
    "Recursive date spine: generate every date from 1 Jan to 30 Jun 2026 (OPTION (MAXRECURSION 200)) and LEFT JOIN orders to list days with no orders.",
    "Refactor: take your longest Day 8 query and rewrite it as named CTEs with a comment per step."
   ],
   "workbook": [
    {
     "id": "SQL-B13",
     "level": "Beginner",
     "ref": "Unit 06 · Original D3",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SQL-I28",
     "level": "Intermediate",
     "ref": "Unit 06 · Original D1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SQL-I29",
     "level": "Intermediate",
     "ref": "Unit 06 · Original D2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SQL-I31",
     "level": "Intermediate",
     "ref": "Unit 06 · Original S3",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "SQL-I32",
     "level": "Intermediate",
     "ref": "Unit 06 · Original S4",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "SQL-I33",
     "level": "Intermediate",
     "ref": "Unit 06 · Original C3",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "SQL-I03",
     "level": "Intermediate",
     "ref": "Unit 01 · Original Q16",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    }
   ]
  },
  {
   "n": 10,
   "weekday": "Wednesday",
   "week": 2,
   "title": "SQL: Window Functions (Ranking, LAG/LEAD, Running Totals)",
   "total": 495,
   "type": "study",
   "subject": "SQL",
   "blocks": [
    {
     "label": "Handbook reading + notes",
     "min": 90
    },
    {
     "label": "Udemy lectures (code along)",
     "min": 114
    },
    {
     "label": "Applied Practice (UrbanCart)",
     "min": 120
    },
    {
     "label": "Workbook questions",
     "min": 126
    },
    {
     "label": "Interview drill",
     "min": 30
    },
    {
     "label": "Review: Study Tracker, error log, bookmarks",
     "min": 15
    }
   ],
   "why": "Window functions separate beginner from job-ready SQL. Ranking, deduplication, period-over-period growth and running totals all depend on them.",
   "done": "Your Pareto sentence is written with the real percentage.",
   "drill": "Classic interview puzzle (15 min): customers who ordered on 3 or more consecutive days. Then explain ROW_NUMBER vs RANK vs DENSE_RANK with a tie example.",
   "handbook": [
    {
     "book": "SQL for Data Analysts",
     "topics": [
      "7.1 What are window functions and OVER clause",
      "7.2 PARTITION BY to define window groups",
      "7.3 ORDER BY inside OVER for row ordering",
      "7.4 ROW_NUMBER for unique sequential ranking",
      "7.5 RANK and DENSE_RANK: handling ties",
      "7.6 NTILE for bucketing rows into groups",
      "7.7 LAG to access previous row values",
      "7.8 LEAD to access next row values",
      "7.9 FIRST_VALUE and LAST_VALUE in a window",
      "7.10 Running totals & moving averages (ROWS BETWEEN)"
     ]
    }
   ],
   "udemy": [
    {
     "section": "SQL Functions",
     "lecture": "Rank, Dense Rank & Row Number Window Functions - 1",
     "duration": "11:34"
    },
    {
     "section": "SQL Functions",
     "lecture": "Rank, Dense Rank & Row Number Window Functions - 2",
     "duration": "12:04"
    },
    {
     "section": "SQL Functions",
     "lecture": "Window Functions - Lead Function",
     "duration": "14:57"
    },
    {
     "section": "SQL Functions",
     "lecture": "Window Functions - Lag Function",
     "duration": "9:21"
    },
    {
     "section": "SQL Functions",
     "lecture": "First_Value() Window Function",
     "duration": "11:55"
    },
    {
     "section": "SQL Functions",
     "lecture": "Last_Value() Window Function",
     "duration": "14:21"
    },
    {
     "section": "SQL Important Interview Questions",
     "lecture": "Reportee & Manager Question",
     "duration": "13:23"
    },
    {
     "section": "SQL Important Interview Questions",
     "lecture": "Deleting Duplicates Q1",
     "duration": "11:03"
    },
    {
     "section": "SQL Important Interview Questions",
     "lecture": "Deleting Duplicates Q2",
     "duration": "15:14"
    }
   ],
   "udemyMin": 114,
   "applied": [
    "Deduplicate orders_raw with ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY order_id). Delete rn > 1 in a copy; you must end with 12,821 rows.",
    "For every customer: first order date, latest order date, order sequence number, and days since the previous order (LAG + DATEDIFF). Average repurchase gap by channel.",
    "Top 3 products per category by revenue using DENSE_RANK. Show what changes with RANK and ROW_NUMBER when there are ties.",
    "Month-over-month revenue growth % with LAG; for 2026 months also YoY % against the same month in 2025.",
    "Running total of 2026 revenue, and a 7-day moving average of daily revenue (ROWS BETWEEN 6 PRECEDING AND CURRENT ROW).",
    "NTILE(4) on customer lifetime spend; revenue share of each quartile. Write the Pareto line: \"The top 25% of customers drive __% of revenue.\"",
    "Each region's share of monthly revenue with SUM() OVER (PARTITION BY month)."
   ],
   "workbook": [
    {
     "id": "SQL-B14",
     "level": "Beginner",
     "ref": "Unit 07 · Original D1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SQL-I34",
     "level": "Intermediate",
     "ref": "Unit 07 · Original D2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SQL-I35",
     "level": "Intermediate",
     "ref": "Unit 07 · Original D3",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SQL-I36",
     "level": "Intermediate",
     "ref": "Unit 07 · Original S2",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "SQL-I38",
     "level": "Intermediate",
     "ref": "Unit 07 · Original S4",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "SQL-I39",
     "level": "Intermediate",
     "ref": "Unit 07 · Original C1",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "SQL-I40",
     "level": "Intermediate",
     "ref": "Unit 07 · Original C2",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "SQL-I41",
     "level": "Intermediate",
     "ref": "Unit 07 · Original C4",
     "type": "Coding",
     "min": 20,
     "stretch": false
    }
   ]
  },
  {
   "n": 11,
   "weekday": "Thursday",
   "week": 2,
   "title": "SQL: Dates & Strings, Views, Star Schema, Indexes + Excel ← SQL",
   "total": 510,
   "type": "study",
   "subject": "SQL",
   "blocks": [
    {
     "label": "Handbook reading + notes",
     "min": 95
    },
    {
     "label": "Udemy lectures (code along)",
     "min": 137
    },
    {
     "label": "Applied Practice (UrbanCart)",
     "min": 120
    },
    {
     "label": "Workbook questions",
     "min": 113
    },
    {
     "label": "Interview drill",
     "min": 30
    },
    {
     "label": "Review: Study Tracker, error log, bookmarks",
     "min": 15
    }
   ],
   "why": "Date and text logic is where reports break. Views and a clear schema make your work reusable, and connecting Excel to SQL is something many teams do daily.",
   "done": "After Refresh, the Excel pivot shows the test order you inserted in SQL.",
   "drill": "Explain a star schema to a non-technical manager in 60 seconds. Then: \"View vs table vs CTE — when do you use each?\"",
   "handbook": [
    {
     "book": "SQL for Data Analysts",
     "topics": [
      "8.3 Date data types and current date functions",
      "8.4 EXTRACT, DATEDIFF, and DATE_TRUNC",
      "8.5 String manipulation: CONCAT, SUBSTRING, TRIM",
      "8.6 String searching: CHARINDEX, LIKE, REGEX",
      "8.7 Splitting and replacing strings",
      "8.8 Building dynamic labels and categories",
      "8.10 Formatting data for final reports",
      "9.1 How indexes work (Clustered vs Non-clustered)",
      "9.3 Identifying full table scans vs index seeks",
      "9.4 SARGable vs non-SARGable conditions",
      "10.1 Creating, replacing & dropping Views",
      "10.6 Normalization (1NF, 2NF, 3NF)",
      "10.8 Star schema: fact & dimension tables",
      "10.9 Entity-Relationship (ER) diagrams"
     ]
    }
   ],
   "udemy": [
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "SQL Datatypes",
     "duration": "9:18"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "SQL Create Table",
     "duration": "12:27"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "Inserting Records into All Columns of the Table",
     "duration": "≈7:20"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "Inserting Records into Certain Columns in a Table",
     "duration": "6:24"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "Primary & Foreign Key Concept",
     "duration": "9:01"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "Primary Key Constraint",
     "duration": "12:49"
    },
    {
     "section": "Microsoft SQL Server Basics",
     "lecture": "Foreign Key Constraint",
     "duration": "11:21"
    },
    {
     "section": "Advanced SQL",
     "lecture": "Views in MS SQL Server",
     "duration": "12:43"
    },
    {
     "section": "Advanced SQL",
     "lecture": "Indexes in MS SQL Server",
     "duration": "9:10"
    },
    {
     "section": "Advanced SQL",
     "lecture": "Clustered Index",
     "duration": "7:44"
    },
    {
     "section": "Advanced SQL",
     "lecture": "Non Clustered Index",
     "duration": "≈4:10"
    },
    {
     "section": "Excel Activity (Importing Data From SQL Server)",
     "lecture": "Importing Data to SQL Server",
     "duration": "5:04"
    },
    {
     "section": "Excel Activity (Importing Data From SQL Server)",
     "lecture": "Importing Data to Excel From SQL Server",
     "duration": "5:15"
    },
    {
     "section": "Excel Activity (Importing Data From SQL Server)",
     "lecture": "Data Understanding & Creating the Pivot Table",
     "duration": "4:45"
    },
    {
     "section": "Excel Activity (Importing Data From SQL Server)",
     "lecture": "Adding Category Slicer",
     "duration": "4:24"
    },
    {
     "section": "Excel Activity (Importing Data From SQL Server)",
     "lecture": "Adding Other Slicers & Formatting Slicers & Pivot Table",
     "duration": "9:48"
    },
    {
     "section": "Excel Activity (Importing Data From SQL Server)",
     "lecture": "Refreshing the Data",
     "duration": "≈5:30"
    }
   ],
   "udemyMin": 137,
   "applied": [
    "Dates: orders by weekday name (DATENAME) and hour band (from order_time); days from signup to first order (DATEDIFF); cohort month = month of each customer's first order.",
    "Strings: email domain (SUBSTRING + CHARINDEX); first name (LEFT + CHARINDEX); a label like \"Mumbai | Consumer | Meta Ads\" with CONCAT_WS; clean phone numbers from a customers_messy staging table with a REPLACE chain + RIGHT(…,10).",
    "Create views vw_order_fact (orders + customer attributes) and vw_monthly_kpi (month, orders, customers, revenue, AOV, return rate).",
    "Star schema: draw fact_order_items with dim_customer, dim_product and dim_date (paper or draw.io). Write the grain in one sentence. Add PRIMARY KEY and FOREIGN KEY constraints to your tables.",
    "Index: SET STATISTICS IO ON; filter orders by one customer_id; note logical reads; create a nonclustered index on customer_id; run again and compare.",
    "SARGable rewrite: WHERE YEAR(order_date) = 2025 → a date range. Compare the execution plans.",
    "Connect Excel to vw_monthly_kpi (Data → Get Data → From SQL Server), build a pivot with a slicer, insert one test order in SQL and refresh Excel."
   ],
   "workbook": [
    {
     "id": "SQL-I43",
     "level": "Intermediate",
     "ref": "Unit 08 · Original D3",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SQL-I45",
     "level": "Intermediate",
     "ref": "Unit 08 · Original S1",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "SQL-I46",
     "level": "Intermediate",
     "ref": "Unit 08 · Original S2",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "SQL-I47",
     "level": "Intermediate",
     "ref": "Unit 08 · Original S3",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "SQL-I48",
     "level": "Intermediate",
     "ref": "Unit 08 · Original C2",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "SQL-I50",
     "level": "Intermediate",
     "ref": "Unit 09 · Original D2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SQL-I53",
     "level": "Intermediate",
     "ref": "Unit 10 · Original D1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SQL-I56",
     "level": "Intermediate",
     "ref": "Unit 10 · Original D4",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    }
   ]
  },
  {
   "n": 12,
   "weekday": "Friday",
   "week": 2,
   "title": "Python Fundamentals in Google Colab",
   "total": 483,
   "type": "study",
   "subject": "Python",
   "blocks": [
    {
     "label": "Handbook reading + notes",
     "min": 90
    },
    {
     "label": "Udemy lectures (code along)",
     "min": 122
    },
    {
     "label": "Applied Practice (UrbanCart)",
     "min": 120
    },
    {
     "label": "Workbook questions",
     "min": 106
    },
    {
     "label": "Interview drill",
     "min": 30
    },
    {
     "label": "Review: Study Tracker, error log, bookmarks",
     "min": 15
    }
   ],
   "why": "Python is the analyst's automation tool. Today is pure logic — variables, types, conditions and loops — applied to UrbanCart rows so it feels like analysis, not school.",
   "done": "Your loop counts for status match SQL exactly.",
   "drill": "Explain mutable vs immutable, == vs is, and why 0.1 + 0.2 != 0.3 matters for money (use round() or Decimal).",
   "udemy_note": "Anaconda/VS Code installation (22 min) is optional — Google Colab is enough for this plan.",
   "handbook": [
    {
     "book": "Python for Data Analyst",
     "topics": [
      "1.1 Variables, Constants, and PEP 8 Naming Conventions",
      "1.2 Primitive Data Types: String, Integer, Float, Boolean",
      "1.3 String Manipulation: f-strings, .strip(), .split(), .replace()",
      "1.4 Type Casting and Checking (type(), isinstance())",
      "1.5 Mathematical Operators & Order of Operations",
      "1.6 Logical Operators (and, or, not) and Membership (in)",
      "1.7 Conditional Logic: if, elif, else",
      "1.8 Comparison Operators for Data Filtering",
      "2.1 Lists: Slicing, appending, and list methods",
      "2.4 For Loops: Iterating through lists and dictionaries",
      "2.5 While Loops: Logic-based iteration"
     ]
    }
   ],
   "udemy": [
    {
     "section": "Getting Started With Python",
     "lecture": "Getting Started With Google Colab",
     "duration": "7:04"
    },
    {
     "section": "Complete Python With Important Libraries",
     "lecture": "Python Basics-Syntax And Semantics",
     "duration": "20:17"
    },
    {
     "section": "Complete Python With Important Libraries",
     "lecture": "Variables In Python",
     "duration": "18:55"
    },
    {
     "section": "Complete Python With Important Libraries",
     "lecture": "Basic Data Types In Python",
     "duration": "9:52"
    },
    {
     "section": "Complete Python With Important Libraries",
     "lecture": "Operators In Python",
     "duration": "16:17"
    },
    {
     "section": "Complete Python With Important Libraries",
     "lecture": "Conditional Statements (if elif else)",
     "duration": "21:03"
    },
    {
     "section": "Complete Python With Important Libraries",
     "lecture": "Loops in Python",
     "duration": "28:03"
    }
   ],
   "udemyMin": 122,
   "applied": [
    "Read orders.csv with the csv module (csv.DictReader) — no pandas today. Count rows and convert net_amount to float.",
    "With a loop and a dictionary of counters: orders per status and revenue per payment method. Compare with your Day 6 SQL output.",
    "Band every order (Small / Medium / Large / Premium) with if/elif/else and count orders per band.",
    "Clean 10 messy names from customers_messy: strip(), title(), and \" \".join(name.split()) to collapse double spaces. Write a phone cleaner with replace() and slicing.",
    "Find the largest order and its order_id with a loop (do not use max()).",
    "Type traps: float(\"1,234.50\") fails — fix it; remove \"₹\"; show why int(\"12.0\") raises an error.",
    "While loop: at 3% monthly growth from June 2026 revenue, how many months until revenue doubles?"
   ],
   "workbook": [
    {
     "id": "PY-B01",
     "level": "Beginner",
     "ref": "Ch 01 · Original Q2 (Section A — Descriptive)",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "PY-B02",
     "level": "Beginner",
     "ref": "Ch 01 · Original Q3 (Section A — Descriptive)",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "PY-B03",
     "level": "Beginner",
     "ref": "Ch 01 · Original Q4 (Section A — Descriptive)",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "PY-B04",
     "level": "Beginner",
     "ref": "Ch 01 · Original Q1 (Section B — Scenario-Based Descriptive)",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "PY-B05",
     "level": "Beginner",
     "ref": "Ch 01 · Original Q1 (Section C — Coding)",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "PY-I01",
     "level": "Intermediate",
     "ref": "Ch 01 · Original Q3 (Section B — Scenario-Based Descriptive)",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "PY-I02",
     "level": "Intermediate",
     "ref": "Ch 01 · Original Q3 (Section C — Coding)",
     "type": "Coding",
     "min": 20,
     "stretch": false
    }
   ]
  },
  {
   "n": 13,
   "weekday": "Saturday",
   "week": 2,
   "title": "Python: Lists, Dictionaries, Functions & Error Handling",
   "total": 505,
   "type": "study",
   "subject": "Python",
   "blocks": [
    {
     "label": "Handbook reading + notes",
     "min": 90
    },
    {
     "label": "Udemy lectures (code along)",
     "min": 135
    },
    {
     "label": "Applied Practice (UrbanCart)",
     "min": 120
    },
    {
     "label": "Workbook questions",
     "min": 115
    },
    {
     "label": "Interview drill",
     "min": 30
    },
    {
     "label": "Review: Study Tracker, error log, bookmarks",
     "min": 15
    }
   ],
   "why": "APIs, JSON and most data you receive arrive as lists of dictionaries. Functions and try/except turn one-off code into reusable, safe tools.",
   "done": "The set-intersection count equals the SQL INTERSECT count.",
   "drill": "Live-code in 10 minutes: word-frequency counter for product names. Then explain *args and **kwargs with one example each.",
   "handbook": [
    {
     "book": "Python for Data Analyst",
     "topics": [
      "2.2 Dictionaries: Key-value pairs for JSON-like data",
      "2.3 Sets & Tuples: Unique values and immutability",
      "2.6 List Comprehensions: Writing \"Pythonic\" one-liners for data transformation",
      "2.7 Dictionary Comprehensions: Transforming mapping data",
      "2.8 Nested structures: Lists of dictionaries (the standard API format)",
      "3.1 Defining Functions: def, arguments, and return",
      "3.2 Positional vs. Keyword arguments",
      "3.3 Lambda Functions: Anonymous functions for quick data mapping",
      "3.4 Scope: Local vs. Global variables",
      "3.5 Error Handling: try, except, finally to prevent script crashes",
      "3.6 Importing modules (import math, import os)",
      "3.7 Understanding __name__ == \"__main__\"",
      "3.8 Documentation: Writing Docstrings for collaborative code"
     ]
    }
   ],
   "udemy": [
    {
     "section": "Complete Python With Important Libraries",
     "lecture": "List And List Comprehension In Python",
     "duration": "37:07"
    },
    {
     "section": "Complete Python With Important Libraries",
     "lecture": "Dictionaries In Python",
     "duration": "38:19"
    },
    {
     "section": "Complete Python With Important Libraries",
     "lecture": "Getting Started With Functions",
     "duration": "24:21"
    },
    {
     "section": "Complete Python With Important Libraries",
     "lecture": "Lambda functions",
     "duration": "9:44"
    },
    {
     "section": "Complete Python With Important Libraries",
     "lecture": "Exception Handling With Try Except Else Finally",
     "duration": "25:00"
    }
   ],
   "udemyMin": 135,
   "applied": [
    "Load orders as a list of dicts. List comprehension: Delivered orders above ₹5,000.",
    "Revenue by payment method with dict.get(); then a dict comprehension for AOV per method.",
    "Manual join: build a customers dict keyed by customer_id and enrich each order with region. Revenue by region must match SQL.",
    "Functions with docstrings: clean_phone(p); value_band(amount, bands=…) with keyword arguments; safe_float(x, default=None) using try/except.",
    "lambda: sort customers by total spend and print the top 10.",
    "Sets: customers who ordered in both 2025 and 2026 (set intersection). The count must equal your Day 8 INTERSECT result.",
    "Save your functions in utils.py (%%writefile in Colab) and import them in a new cell."
   ],
   "workbook": [
    {
     "id": "PY-B06",
     "level": "Beginner",
     "ref": "Ch 02 · Original D1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "PY-B07",
     "level": "Beginner",
     "ref": "Ch 02 · Original D2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "PY-B08",
     "level": "Beginner",
     "ref": "Ch 02 · Original S1",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "PY-B09",
     "level": "Beginner",
     "ref": "Ch 03 · Original D1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "PY-I05",
     "level": "Intermediate",
     "ref": "Ch 02 · Original D4",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "PY-I07",
     "level": "Intermediate",
     "ref": "Ch 02 · Original C4",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "PY-I08",
     "level": "Intermediate",
     "ref": "Ch 03 · Original D3",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "PY-I10",
     "level": "Intermediate",
     "ref": "Ch 03 · Original C3",
     "type": "Coding",
     "min": 20,
     "stretch": false
    }
   ]
  },
  {
   "n": 14,
   "weekday": "Sunday",
   "week": 2,
   "title": "Week 2 Revision (SQL advanced + Python basics)",
   "total": 180,
   "type": "sunday",
   "subject": "Revision",
   "blocks": [
    {
     "label": "Redo every \"Needs Practice\" Workbook question from this week (closed book)",
     "min": 45
    },
    {
     "label": "Weekly self-test (timed, closed book) — 6 tasks below",
     "min": 60
    },
    {
     "label": "Update your one-page cheat sheets",
     "min": 45
    },
    {
     "label": "Error-log review, re-watch at most 1 bookmarked lecture, plan next week",
     "min": 30
    }
   ],
   "sun_focus": "JOINs, CTEs, window functions, views; Python data structures and functions.",
   "selfTest": [
    "SQL: customers who ordered in 2025 but not in 2026 — two different methods.",
    "SQL: top 2 products per category by revenue, keeping ties.",
    "SQL: month-over-month revenue growth % for 2026.",
    "SQL: each employee with manager name and org level (recursive CTE).",
    "Python: a function that takes a list of order dicts and returns revenue per region.",
    "Explain the JOIN fan-out problem in three lines."
   ]
  },
  {
   "n": 15,
   "weekday": "Monday",
   "week": 3,
   "title": "pandas: Load, Inspect, Clean, Merge & GroupBy",
   "total": 507,
   "type": "study",
   "subject": "Python",
   "blocks": [
    {
     "label": "Handbook reading + notes",
     "min": 120
    },
    {
     "label": "Udemy lectures (code along)",
     "min": 126
    },
    {
     "label": "Applied Practice (UrbanCart)",
     "min": 120
    },
    {
     "label": "Workbook questions",
     "min": 96
    },
    {
     "label": "Interview drill",
     "min": 30
    },
    {
     "label": "Review: Study Tracker, error log, bookmarks",
     "min": 15
    }
   ],
   "why": "pandas is where Excel, SQL and Python meet. Today you redo your Excel and SQL work in code — the fastest way to see that the logic is the same everywhere.",
   "done": "Your pandas October-2025 Delivered revenue matches SQL to the rupee.",
   "drill": "\"How do you handle missing values?\" Answer with a framework: why is it missing → how much → impact on the metric → drop, impute or flag → document it.",
   "handbook": [
    {
     "book": "Python for Data Analyst",
     "topics": [
      "4.1 The ndarray: Why it's faster than Python lists",
      "4.3 Vectorization: Performing math on entire columns without loops",
      "4.6 Slicing and Masking: Filtering data using Boolean arrays",
      "4.7 Aggregations: np.sum(), np.mean(), np.std(), np.median()",
      "5.1 Series vs. DataFrames: The 1D and 2D structures",
      "5.2 Data I/O: Reading and writing CSV, Excel, and JSON",
      "5.3 Inspection: .head(), .info(), .describe(), .shape",
      "5.4 Indexing: Selecting data with .loc (labels) and .iloc (positions)",
      "5.5 Conditional Filtering: Selecting rows based on multiple criteria",
      "5.6 Column Operations: Renaming, dropping, and creating new features",
      "5.7 Sorting: .sort_values() and .sort_index()",
      "5.8 Setting and Resetting Indexes",
      "6.1 Merging: pd.merge() (Inner, Left, Right, Outer joins)",
      "6.2 Concatenation: pd.concat() (Stacking data vertically or horizontally)",
      "6.3 Groupby: Split-Apply-Combine logic",
      "6.4 Aggregation: .agg(['mean', 'sum', 'count'])",
      "6.5 Pivot Tables and Cross-tabulations (pd.pivot_table())",
      "7.1 Identifying and handling Missing Data: .isnull(), .dropna(), .fillna()",
      "7.2 Imputation strategies: Mean, Median, and Mode vs. Forward-fill",
      "7.3 Data Type Conversion: .astype() and pd.to_datetime()",
      "7.4 Handling Duplicates: .duplicated() and .drop_duplicates()",
      "7.5 String Cleaning in DataFrames: .str accessor methods",
      "7.6 Outlier Detection: Z-score and IQR (Interquartile Range) methods"
     ]
    }
   ],
   "udemy": [
    {
     "section": "Data Analysis With Python",
     "lecture": "Numpy In Python",
     "duration": "28:16"
    },
    {
     "section": "Data Analysis With Python",
     "lecture": "Pandas-DataFrame And Series",
     "duration": "29:09"
    },
    {
     "section": "Data Analysis With Python",
     "lecture": "Data Manipulation With Pandas And Numpy",
     "duration": "24:38"
    },
    {
     "section": "Data Analysis With Python",
     "lecture": "Reading Data From Various Data Source Using Pandas",
     "duration": "15:04"
    },
    {
     "section": "Feature Engineering With Python",
     "lecture": "Feature Engineering-Handling Missing Data",
     "duration": "20:13"
    },
    {
     "section": "Feature Engineering With Python",
     "lecture": "Handling Outliers With Python",
     "duration": "8:22"
    }
   ],
   "udemyMin": 126,
   "applied": [
    "Load every CSV with pd.read_csv(…, parse_dates=…). Inspect each with .shape, .info(), .describe() and .isna().sum().",
    "Clean customers_messy in code: .str.strip(), .str.replace(r\"\\s+\", \" \", regex=True), \"\\u00a0\" removal, .str.title(); phones with .str.replace(r\"\\D\", \"\", regex=True).str[-10:]; a city mapping dict.",
    "Mixed dates: do NOT use one parse for all rows — dayfirst=True silently swaps ISO dates. Parse each format with format= and errors=\"coerce\", then combine with .fillna(). Check: 0 unparsed dates.",
    "Drop duplicates on customer_id and assert len(df) == 2000.",
    "orders_raw: clean net_amount to float, drop exact duplicates (expect 12,821 rows), fill blank status with \"Unknown\".",
    "Merges: orders + customers with validate=\"many_to_one\" and indicator=True; order_items + products. Count rows where _merge != \"both\".",
    "GroupBy: monthly revenue, AOV by channel with named aggregation; pivot_table region × month; pd.crosstab(status, device, normalize=\"index\").",
    "Outliers: IQR fences on net_amount; count and flag them (do not delete).",
    "NumPy: compute line margin with a vectorised expression and with a Python loop; compare speed with %timeit."
   ],
   "workbook": [
    {
     "id": "PY-B10",
     "level": "Beginner",
     "ref": "Ch 04 · Original D1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "PY-B12",
     "level": "Beginner",
     "ref": "Ch 05 · Original D1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "PY-B13",
     "level": "Beginner",
     "ref": "Ch 05 · Original D2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "PY-B14",
     "level": "Beginner",
     "ref": "Ch 07 · Original D4",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "PY-I18",
     "level": "Intermediate",
     "ref": "Ch 06 · Original D1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "PY-I19",
     "level": "Intermediate",
     "ref": "Ch 06 · Original D2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "PY-I23",
     "level": "Intermediate",
     "ref": "Ch 07 · Original D1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "PY-I25",
     "level": "Intermediate",
     "ref": "Ch 07 · Original D3",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "PY-I17",
     "level": "Intermediate",
     "ref": "Ch 05 · Original C1",
     "type": "Coding",
     "min": 20,
     "stretch": true
    }
   ]
  },
  {
   "n": 16,
   "weekday": "Tuesday",
   "week": 3,
   "title": "Python: Matplotlib/Seaborn, EDA & Time-Series Basics",
   "total": 490,
   "type": "study",
   "subject": "Python",
   "blocks": [
    {
     "label": "Handbook reading + notes",
     "min": 100
    },
    {
     "label": "Udemy lectures (code along)",
     "min": 118
    },
    {
     "label": "Applied Practice (UrbanCart)",
     "min": 120
    },
    {
     "label": "Workbook questions",
     "min": 107
    },
    {
     "label": "Interview drill",
     "min": 30
    },
    {
     "label": "Review: Study Tracker, error log, bookmarks",
     "min": 15
    }
   ],
   "why": "Charts are how your analysis reaches people. EDA is the habit of looking before concluding. Time-series basics (resample, rolling, shift) power every trend report.",
   "done": "Kernel → Restart and run all completes with no errors.",
   "drill": "The interviewer shows a 3D pie chart with 9 slices. Critique it in 60 seconds and describe the chart you would use instead.",
   "handbook": [
    {
     "book": "Python for Data Analyst",
     "topics": [
      "9.1 The Object-Oriented Interface: fig, ax = plt.subplots()",
      "9.2 Customizing Plots: Titles, Labels, Legends, and Colors",
      "9.3 Basic Plots: Line, Bar, Scatter, and Pie",
      "9.4 Statistical Viz (Seaborn): sns.histplot, sns.kdeplot, sns.boxplot",
      "9.5 Categorical Viz: sns.violinplot, sns.stripplot, sns.countplot",
      "9.7 Relationship Grids: sns.pairplot and sns.heatmap",
      "9.8 Visualization Best Practices: Data-ink ratio and choosing the right chart",
      "11.1 Descriptive Statistics: Central tendency and dispersion",
      "11.2 Skewness and Kurtosis: Understanding distribution shapes",
      "11.3 Correlation: Pearson vs. Spearman coefficients",
      "13.1 Handling Datetime objects: pd.to_datetime() and .dt accessor",
      "13.2 Resampling and Frequency Conversion (.resample('M'), .asfreq())",
      "13.3 Window Functions: Rolling means and Expanding windows",
      "13.4 Time Shifting: .shift() and .diff() for growth rates"
     ]
    }
   ],
   "udemy": [
    {
     "section": "Data Analysis With Python",
     "lecture": "Data Visualization With Matplotlib",
     "duration": "30:35"
    },
    {
     "section": "Data Analysis With Python",
     "lecture": "Data Visualization With Seaborn",
     "duration": "18:47"
    },
    {
     "section": "Exploratory Data Analysis",
     "lecture": "Red Wine Dataset EDA",
     "duration": "23:31"
    },
    {
     "section": "Exploratory Data Analysis",
     "lecture": "Part 1-Data Cleaning Google Playstore Dataset",
     "duration": "26:09"
    },
    {
     "section": "Exploratory Data Analysis",
     "lecture": "Part 2-EDA Google Play Store Dataset",
     "duration": "18:48"
    }
   ],
   "udemyMin": 118,
   "applied": [
    "Monthly revenue line (fig, ax = plt.subplots()) with an annotation on the Diwali peak and a clear action title.",
    "Revenue by category, sorted, with only the top bar highlighted (one accent colour, the rest grey).",
    "Histogram + boxplot of net_amount, also on a log scale. One line on the skew.",
    "Heatmap of order count by weekday × hour.",
    "Scatter of daily Meta Ads spend vs daily orders, with Pearson and Spearman correlation.",
    "Time series: resample daily revenue to weekly and monthly; 7-day rolling mean; MoM % with pct_change(); YoY with shift(12) on monthly data.",
    "Funnel preview: number of sessions reaching each event_type in web_events (bar chart).",
    "A markdown cell \"Top 5 insights\": each one with a number and a so-what."
   ],
   "workbook": [
    {
     "id": "PY-B15",
     "level": "Beginner",
     "ref": "Ch 09 · Original D2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "PY-B17",
     "level": "Beginner",
     "ref": "Ch 11 · Original D1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "PY-I36",
     "level": "Intermediate",
     "ref": "Ch 09 · Original D1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "PY-I37",
     "level": "Intermediate",
     "ref": "Ch 09 · Original D4",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "PY-I39",
     "level": "Intermediate",
     "ref": "Ch 09 · Original S4",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "PY-I40",
     "level": "Intermediate",
     "ref": "Ch 09 · Original C2",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "PY-I54",
     "level": "Intermediate",
     "ref": "Ch 13 · Original D1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "PY-I55",
     "level": "Intermediate",
     "ref": "Ch 13 · Original D2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    }
   ]
  },
  {
   "n": 17,
   "weekday": "Wednesday",
   "week": 3,
   "title": "Power BI: Dashboard Design, Star-Schema Modeling & Power Query",
   "total": 486,
   "type": "study",
   "subject": "Power BI",
   "blocks": [
    {
     "label": "Handbook reading + notes",
     "min": 100
    },
    {
     "label": "Udemy lectures (code along)",
     "min": 116
    },
    {
     "label": "Applied Practice (UrbanCart)",
     "min": 120
    },
    {
     "label": "Workbook questions",
     "min": 105
    },
    {
     "label": "Interview drill",
     "min": 30
    },
    {
     "label": "Review: Study Tracker, error log, bookmarks",
     "min": 15
    }
   ],
   "why": "A good dashboard starts before Power BI opens: who is it for, which decisions, which KPIs. Then a clean star model makes every later DAX measure simple.",
   "done": "Model view shows a clean star: one fact in the centre, three dimensions around it.",
   "drill": "Classify these as fact or dimension and say why: order_id, city, quantity, product_name, discount_pct, signup_date, line_net, segment, device, unit_cost. Then: \"Why is a star schema better than a snowflake for Power BI?\"",
   "handbook": [
    {
     "book": "Business Intelligence & Dashboards",
     "topics": [
      "1.1 Defining KPIs: Lead vs. Lag indicators",
      "1.2 The 5-Second Rule: Information hierarchy in layouts",
      "1.3 Visual Perception: Gestalt principles (Proximity, Similarity, Enclosure)",
      "1.4 Color Theory: Using color for emphasis, not decoration",
      "1.5 Choosing the Right Chart: Comparison vs. Composition vs. Trend",
      "1.6 User Stories: Defining \"Who\" the dashboard is for",
      "1.7 Interactivity Design: Drill-downs vs. Tooltips vs. Page Navigation",
      "1.8 Handling \"Request Bloat\": How to say no to unnecessary charts",
      "2.1 Relational Modeling for BI: Fact tables vs. Dimension tables",
      "2.2 Star Schema vs. Snowflake Schema: Why Star is king for BI",
      "2.3 Primary Keys and Foreign Keys in a BI context",
      "2.4 Cardinality: One-to-Many vs. Many-to-Many relationships",
      "2.5 Normalization vs. Denormalization for performance",
      "2.6 Handling Slowly Changing Dimensions (SCD Type 1 and Type 2)",
      "2.7 Designing a \"Date Table\" (The backbone of all time-analysis)",
      "3.1 Get Data: Connecting to SQL, Excel, and Web",
      "3.2 Power Query (M Language) for BI-specific cleaning",
      "3.3 Building the Relationship View: Active vs. Inactive relationships"
     ]
    }
   ],
   "udemy": [
    {
     "section": "Power BI Course Introduction",
     "lecture": "Microsoft Power BI Course Introduction",
     "duration": "10:58"
    },
    {
     "section": "Introduction to Power BI",
     "lecture": "General Workflow Power BI",
     "duration": "4:12"
    },
    {
     "section": "Introduction to Power BI",
     "lecture": "Downloading & Installing Power BI Desktop",
     "duration": "5:15"
    },
    {
     "section": "Power Query Editor (Power BI)",
     "lecture": "Detecting Data Types in Power BI Desktop",
     "duration": "15:02"
    },
    {
     "section": "Power Query Editor (Power BI)",
     "lecture": "Data Profiling",
     "duration": "10:01"
    },
    {
     "section": "Power Query Editor (Power BI)",
     "lecture": "Column Distribution Example",
     "duration": "4:56"
    },
    {
     "section": "Power Query Editor (Power BI)",
     "lecture": "Appending Queries",
     "duration": "9:19"
    },
    {
     "section": "Power Query Editor (Power BI)",
     "lecture": "Merge Inner Join",
     "duration": "14:54"
    },
    {
     "section": "Power Query Editor (Power BI)",
     "lecture": "Left Outer Join",
     "duration": "13:25"
    },
    {
     "section": "Power Query Editor (Power BI)",
     "lecture": "Group By in Power Query Editor",
     "duration": "7:02"
    },
    {
     "section": "Power Query Editor (Power BI)",
     "lecture": "Pivot, Unpivot & Transpose",
     "duration": "10:01"
    },
    {
     "section": "Power Query Editor (Power BI)",
     "lecture": "Add/Transform Columns",
     "duration": "10:49"
    }
   ],
   "udemyMin": 116,
   "applied": [
    "Write a one-page dashboard brief: user = Head of Sales; 3 business questions; 5 KPIs labelled lead or lag; refresh frequency.",
    "Load the CSVs into Power BI. In Power Query: set types, trim text, remove duplicates; keep only needed columns.",
    "Build fact_sales at order-line grain (order_item_id, order_id, product_id, customer_id, order_date, status, device, payment_method, quantity, unit_price, discount_pct, line_gross, line_net, line_cost) by merging order_items with orders.",
    "Build dim_customer, dim_product and a Date table (Year, Quarter, Month, Month No, Weekday, Is Weekend). Mark it as the date table.",
    "Relationships: one-to-many, single direction, from each dimension to fact_sales. No many-to-many, no bidirectional filters.",
    "Wireframe the report on paper (Z-pattern: KPIs top, trend middle, breakdowns bottom) before adding any visual."
   ],
   "workbook": [
    {
     "id": "BI-B01",
     "level": "Beginner",
     "ref": "Unit 01 · Section A, Original Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "BI-B02",
     "level": "Beginner",
     "ref": "Unit 01 · Section A, Original Q3",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "BI-B03",
     "level": "Beginner",
     "ref": "Unit 01 · Section B, Original Q3",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "BI-B04",
     "level": "Beginner",
     "ref": "Unit 02 · Section A, Original Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "BI-I01",
     "level": "Intermediate",
     "ref": "Unit 01 · Section A, Original Q2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "BI-I03",
     "level": "Intermediate",
     "ref": "Unit 01 · Section B, Original Q2",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "BI-I06",
     "level": "Intermediate",
     "ref": "Unit 02 · Section A, Original Q3",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "BI-I09",
     "level": "Intermediate",
     "ref": "Unit 02 · Section B, Original Q2",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    }
   ]
  },
  {
   "n": 18,
   "weekday": "Thursday",
   "week": 3,
   "title": "Power BI: Visuals + DAX Part 1 (Measures & CALCULATE)",
   "total": 470,
   "type": "study",
   "subject": "Power BI",
   "blocks": [
    {
     "label": "Handbook reading + notes",
     "min": 90
    },
    {
     "label": "Udemy lectures (code along)",
     "min": 125
    },
    {
     "label": "Applied Practice (UrbanCart)",
     "min": 120
    },
    {
     "label": "Workbook questions",
     "min": 90
    },
    {
     "label": "Interview drill",
     "min": 30
    },
    {
     "label": "Review: Study Tracker, error log, bookmarks",
     "min": 15
    }
   ],
   "why": "Measures are the language of Power BI. Get CALCULATE and filter context right and most report questions become easy.",
   "done": "Power BI numbers match SQL to the rupee.",
   "drill": "Explain row context vs filter context using one of your own measures. Then: \"Calculated column or measure for Return Rate %? Why?\"",
   "handbook": [
    {
     "book": "Business Intelligence & Dashboards",
     "topics": [
      "3.4 Creating basic visuals: Cards, Tables, and Matrixes",
      "3.5 Slicers and Syncing Slicers across pages",
      "3.6 Using the \"Selection Pane\" for conditional layouts",
      "4.1 Calculated Columns vs. Measures: When to use which",
      "4.2 The \"Golden Rule\": Row Context vs. Filter Context",
      "4.3 CALCULATE(): The most powerful function in Power BI"
     ]
    }
   ],
   "udemy": [
    {
     "section": "Data Visualization (Power BI)",
     "lecture": "Creating a Bar Chart",
     "duration": "8:13"
    },
    {
     "section": "Data Visualization (Power BI)",
     "lecture": "Creating a Column Chart",
     "duration": "5:40"
    },
    {
     "section": "Data Visualization (Power BI)",
     "lecture": "Creating a Line & Stacked Column Chart",
     "duration": "16:11"
    },
    {
     "section": "Data Visualization (Power BI)",
     "lecture": "Creating a Scatter Plot",
     "duration": "8:05"
    },
    {
     "section": "Data Visualization (Power BI)",
     "lecture": "Creating a Table & Matrix Visual",
     "duration": "9:56"
    },
    {
     "section": "Data Visualization (Power BI)",
     "lecture": "Formatting Table & Matrix Visual",
     "duration": "9:48"
    },
    {
     "section": "Data Visualization (Power BI)",
     "lecture": "Gauge chart & KPI Visual",
     "duration": "14:45"
    },
    {
     "section": "DAX",
     "lecture": "DAX Lecture 1",
     "duration": "26:07"
    },
    {
     "section": "DAX",
     "lecture": "DAX Lecture 2",
     "duration": "26:27"
    }
   ],
   "udemyMin": 125,
   "applied": [
    "Core measures: Total Revenue = SUM(fact_sales[line_net]); Orders = DISTINCTCOUNT(order_id); Customers; AOV = DIVIDE([Total Revenue],[Orders]); Gross Margin %; Return Rate % = DIVIDE(CALCULATE([Orders], status = \"Returned\"), [Orders]).",
    "Create a margin calculated column and a margin measure. Write one note on when each is right.",
    "CALCULATE patterns: Revenue Delivered; Revenue All Regions with ALL(dim_customer[region]); Region Share % = DIVIDE([Total Revenue],[Revenue All Regions]).",
    "Page 1 \"Overview\": 4 KPI cards, revenue by month line, revenue by region bar, category × region matrix with conditional formatting, synced slicers.",
    "Add a date-hierarchy drill-down or a tooltip page.",
    "Check the cards against your SQL vw_monthly_kpi for one month."
   ],
   "workbook": [
    {
     "id": "BI-B05",
     "level": "Beginner",
     "ref": "Unit 03 · Section A, Original Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "BI-B06",
     "level": "Beginner",
     "ref": "Unit 03 · Section A, Original Q2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "BI-I12",
     "level": "Intermediate",
     "ref": "Unit 03 · Section A, Original Q3",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "BI-I13",
     "level": "Intermediate",
     "ref": "Unit 03 · Section A, Original Q4",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "BI-I14",
     "level": "Intermediate",
     "ref": "Unit 03 · Section B, Original Q1",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "BI-I15",
     "level": "Intermediate",
     "ref": "Unit 03 · Section B, Original Q2",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "BI-I18",
     "level": "Intermediate",
     "ref": "Unit 04 · Section A, Original Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    }
   ]
  },
  {
   "n": 19,
   "weekday": "Friday",
   "week": 3,
   "title": "Power BI: DAX Part 2 (Time Intelligence, Iterators) + Service & RLS",
   "total": 475,
   "type": "study",
   "subject": "Power BI",
   "blocks": [
    {
     "label": "Handbook reading + notes",
     "min": 90
    },
    {
     "label": "Udemy lectures (code along)",
     "min": 118
    },
    {
     "label": "Applied Practice (UrbanCart)",
     "min": 120
    },
    {
     "label": "Workbook questions",
     "min": 102
    },
    {
     "label": "Interview drill",
     "min": 30
    },
    {
     "label": "Review: Study Tracker, error log, bookmarks",
     "min": 15
    }
   ],
   "why": "Year-on-year and year-to-date are the most requested numbers in any business review. Publishing and security show you can ship, not just build.",
   "done": "\"View as West Manager\" shows only West numbers.",
   "drill": "\"Revenue LY shows blank in my visual — give 3 reasons.\" (no marked date table, inactive relationship, wrong date column or filter context).",
   "handbook": [
    {
     "book": "Business Intelligence & Dashboards",
     "topics": [
      "4.4 Time Intelligence: SAMEPERIODLASTYEAR, YTD, MTD",
      "4.5 Iterator Functions: SUMX, AVERAGEX, RANKX",
      "4.6 Variables (VAR) for readability and performance",
      "5.1 Publishing Workspaces: My Workspace vs. Pro Workspaces",
      "5.2 Gateway Configuration: Setting up automatic data refreshes",
      "5.3 Creating Power BI \"Apps\" for end-users",
      "5.4 Row-Level Security (RLS): Static vs. Dynamic",
      "5.5 Creating Dashboards vs. Reports (The technical difference)",
      "5.6 Usage Metrics: Seeing who actually uses your reports",
      "10.1 Building a \"Data Dictionary\" for stakeholders",
      "10.2 Metric Consistency: Ensuring \"Revenue\" means the same thing everywhere"
     ]
    }
   ],
   "udemy": [
    {
     "section": "DAX",
     "lecture": "DAX Lecture 3",
     "duration": "34:19"
    },
    {
     "section": "DAX",
     "lecture": "DAX Lecture 4",
     "duration": "14:04"
    },
    {
     "section": "DAX",
     "lecture": "DAX Lecture 5",
     "duration": "16:54"
    },
    {
     "section": "DAX",
     "lecture": "DAX Lecture 6",
     "duration": "13:52"
    },
    {
     "section": "DAX",
     "lecture": "Learning DAX with AI Tools",
     "duration": "8:40"
    },
    {
     "section": "DAX",
     "lecture": "Rectifying Incorrect DAX Expressions with AI Tools",
     "duration": "7:25"
    },
    {
     "section": "Miscellaneous Section Power BI",
     "lecture": "SQL + Power BI Scenario based question - 1",
     "duration": "11:37"
    },
    {
     "section": "Miscellaneous Section Power BI",
     "lecture": "Power BI Scenario Based Question - 2",
     "duration": "10:57"
    }
   ],
   "udemyMin": 118,
   "applied": [
    "Time intelligence: Revenue YTD, Revenue MTD, Revenue LY (SAMEPERIODLASTYEAR), YoY %, rolling 3-month average.",
    "Iterators: SUMX revenue = quantity × unit_price × (1 − discount); RANKX for products; AVERAGEX of customer spend.",
    "Rewrite YoY % with VAR … RETURN and add a comment line in the measure.",
    "Page 2 \"Customers & Channels\": channel table (revenue, customers, AOV); New vs Returning customers measure (based on first order date).",
    "Publish to Power BI Service if you have a work/school account (otherwise skip publishing and still build the role). Create a static RLS role \"West Manager\" with [region] = \"West\" and test with \"View as\".",
    "Data dictionary: 10 measures with name, business definition, DAX, owner and last-checked date."
   ],
   "workbook": [
    {
     "id": "BI-I10",
     "level": "Intermediate",
     "ref": "Unit 02 · Section B, Original Q4",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "BI-I19",
     "level": "Intermediate",
     "ref": "Unit 04 · Section A, Original Q2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "BI-I20",
     "level": "Intermediate",
     "ref": "Unit 04 · Section A, Original Q3",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "BI-I21",
     "level": "Intermediate",
     "ref": "Unit 04 · Section A, Original Q4",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "BI-B07",
     "level": "Beginner",
     "ref": "Unit 05 · Section A, Original Q4",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "BI-I24",
     "level": "Intermediate",
     "ref": "Unit 05 · Section A, Original Q3",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "BI-I25",
     "level": "Intermediate",
     "ref": "Unit 05 · Section B, Original Q2",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "BI-B14",
     "level": "Beginner",
     "ref": "Unit 10 · Section A, Original Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    }
   ]
  },
  {
   "n": 20,
   "weekday": "Saturday",
   "week": 3,
   "title": "Statistics: Descriptive Statistics & Probability from Data",
   "total": 484,
   "type": "study",
   "subject": "Statistics",
   "blocks": [
    {
     "label": "Handbook reading + notes",
     "min": 90
    },
    {
     "label": "Udemy lectures (code along)",
     "min": 137
    },
    {
     "label": "Applied Practice (UrbanCart)",
     "min": 120
    },
    {
     "label": "Workbook questions",
     "min": 92
    },
    {
     "label": "Interview drill",
     "min": 30
    },
    {
     "label": "Review: Study Tracker, error log, bookmarks",
     "min": 15
    }
   ],
   "why": "Statistics is how you defend a number. Today: describe a distribution properly and compute probabilities directly from business data.",
   "done": "A one-paragraph \"Order value profile\" written for a manager, with no jargon.",
   "drill": "Explain standard deviation to a marketing manager with a rupee example. Then: \"Average salary vs median salary — which one goes in the hiring report?\"",
   "handbook": [
    {
     "book": "Mathematics & Statistics for DA",
     "topics": [
      "1.1 Mean, Median & Mode",
      "1.3 Measures of Spread: Range & Interquartile Range",
      "1.4 Variance & Standard Deviation",
      "1.5 Skewness & Kurtosis",
      "1.6 Percentiles, Quartiles & Deciles",
      "1.7 Z-scores & Standardisation",
      "1.8 Histograms & Box Plots",
      "2.1 Sample Spaces & Events",
      "2.4 Addition & Multiplication Rules",
      "2.5 Conditional Probability P(A|B)",
      "2.6 Law of Total Probability",
      "2.9 Expected Value E(X) & Variance Var(X)"
     ]
    }
   ],
   "udemy": [
    {
     "section": "Getting Started With Statistics",
     "lecture": "Introduction To Statistics",
     "duration": "10:06"
    },
    {
     "section": "Getting Started With Statistics",
     "lecture": "Population And Sample Data",
     "duration": "15:59"
    },
    {
     "section": "Descriptive Statistics",
     "lecture": "Measure Of Central Tendency (Mean, Median And Mode)",
     "duration": "25:20"
    },
    {
     "section": "Descriptive Statistics",
     "lecture": "Measures Of Dispersion (Range, Variance, Standard Deviation)",
     "duration": "23:05"
    },
    {
     "section": "Descriptive Statistics",
     "lecture": "Why Sample Variance is divided by n-1",
     "duration": "8:27"
    },
    {
     "section": "Descriptive Statistics",
     "lecture": "Percentiles And Quartiles",
     "duration": "10:47"
    },
    {
     "section": "Descriptive Statistics",
     "lecture": "5 Number Summary",
     "duration": "18:03"
    },
    {
     "section": "Descriptive Statistics",
     "lecture": "Histogram And Skewness",
     "duration": "25:15"
    }
   ],
   "udemyMin": 137,
   "applied": [
    "net_amount: mean, median, mode, 10% trimmed mean (scipy.stats.trim_mean), standard deviation, coefficient of variation — overall and by category.",
    "Z-scores of daily revenue. Flag |z| > 3 days and explain which dates they are and why.",
    "P50, P90 and P99 of order value. Propose a \"big order\" threshold for the operations team.",
    "From data: P(Returned), P(Returned | Fashion), P(Fashion | Returned). Check that Bayes' rule ties them together.",
    "Expected value: revenue per session = P(purchase) × AOV, using web_events and orders. What happens to it if conversion rises by 1 percentage point?",
    "Contingency table device × status with row percentages. Which device has the highest return rate?"
   ],
   "workbook": [
    {
     "id": "ST-B01",
     "level": "Beginner",
     "ref": "Ch 01 · Q3",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "ST-B02",
     "level": "Beginner",
     "ref": "Ch 01 · Q5",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "ST-B03",
     "level": "Beginner",
     "ref": "Ch 02 · Q2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "ST-I01",
     "level": "Intermediate",
     "ref": "Ch 01 · Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "ST-I02",
     "level": "Intermediate",
     "ref": "Ch 01 · Q2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "ST-I05",
     "level": "Intermediate",
     "ref": "Ch 01 · Q13",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "ST-I06",
     "level": "Intermediate",
     "ref": "Ch 02 · Q6",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    }
   ]
  },
  {
   "n": 21,
   "weekday": "Sunday",
   "week": 3,
   "title": "Week 3 Revision (pandas, Power BI, descriptive statistics)",
   "total": 180,
   "type": "sunday",
   "subject": "Revision",
   "blocks": [
    {
     "label": "Redo every \"Needs Practice\" Workbook question from this week (closed book)",
     "min": 45
    },
    {
     "label": "Weekly self-test (timed, closed book) — 6 tasks below",
     "min": 60
    },
    {
     "label": "Update your one-page cheat sheets",
     "min": 45
    },
    {
     "label": "Error-log review, re-watch at most 1 bookmarked lecture, plan next week",
     "min": 30
    }
   ],
   "sun_focus": "pandas wrangling, visualisation, Power BI model + DAX, descriptive statistics.",
   "selfTest": [
    "pandas: monthly revenue and MoM % from orders.",
    "pandas: merge orders and customers with validate and indicator; count unmatched rows.",
    "DAX: write Return Rate % and Revenue LY.",
    "DAX: explain why quantity × price needs SUMX and not SUM.",
    "Statistics: compute the P90 order value and explain it in one sentence.",
    "Critique one chart from your Day 16 notebook and improve it."
   ]
  },
  {
   "n": 22,
   "weekday": "Monday",
   "week": 4,
   "title": "Statistics: Distributions, Sampling, CLT & Hypothesis Basics",
   "total": 480,
   "type": "study",
   "subject": "Statistics",
   "blocks": [
    {
     "label": "Handbook reading + notes",
     "min": 100
    },
    {
     "label": "Udemy lectures (code along)",
     "min": 131
    },
    {
     "label": "Applied Practice (UrbanCart)",
     "min": 120
    },
    {
     "label": "Workbook questions",
     "min": 84
    },
    {
     "label": "Interview drill",
     "min": 30
    },
    {
     "label": "Review: Study Tracker, error log, bookmarks",
     "min": 15
    }
   ],
   "why": "A/B tests and confidence intervals rest on a few ideas: distributions, sampling and the Central Limit Theorem. You will see them in simulations, not just formulas.",
   "done": "The CLT plot plus one sentence on what it means for A/B testing.",
   "drill": "Explain a p-value in plain words without saying \"the probability that the null is true\". Then: Type I vs Type II error with a fraud-detection example.",
   "handbook": [
    {
     "book": "Mathematics & Statistics for DA",
     "topics": [
      "3.1 Bernoulli & Binomial Distributions",
      "3.2 Poisson & Geometric Distributions",
      "3.6 Student's t-Distribution",
      "4.1 Definition & Parameters (μ, σ)",
      "4.2 Standard Normal Distribution Z~N(0,1)",
      "4.3 Empirical Rule (68-95-99.7)",
      "4.5 Z-score Interpretation",
      "5.1 Law of Large Numbers (Weak & Strong)",
      "5.2 Sampling Distributions",
      "5.3 Standard Error (SE)",
      "5.5 CLT Formal Statement",
      "5.8 CLT for Proportions",
      "6.1 Null & Alternative Hypotheses (H₀, H₁)",
      "6.2 Type I Error (α) — False Positive",
      "6.3 Type II Error (β) — False Negative",
      "6.4 Power (1−β) & p-value"
     ]
    }
   ],
   "udemy": [
    {
     "section": "Getting Started With Statistics",
     "lecture": "Types Of Sampling Techniques",
     "duration": "23:01"
    },
    {
     "section": "Probability Distribution Function And Types Of Distribution",
     "lecture": "Pdf, PMF, CDF",
     "duration": "31:33"
    },
    {
     "section": "Probability Distribution Function And Types Of Distribution",
     "lecture": "Binomial Distribution",
     "duration": "16:33"
    },
    {
     "section": "Probability Distribution Function And Types Of Distribution",
     "lecture": "Normal or Gaussian Distribution",
     "duration": "14:53"
    },
    {
     "section": "Probability Distribution Function And Types Of Distribution",
     "lecture": "Standard Normal Distribution",
     "duration": "14:30"
    },
    {
     "section": "Probability Distribution Function And Types Of Distribution",
     "lecture": "Central Limit Theorem",
     "duration": "10:52"
    },
    {
     "section": "Inferential Stats And Hypothesis Testing",
     "lecture": "Hypothesis Testing And Mechanism",
     "duration": "7:19"
    },
    {
     "section": "Inferential Stats And Hypothesis Testing",
     "lecture": "P value And Hypothesis Testing",
     "duration": "12:08"
    }
   ],
   "udemyMin": 131,
   "applied": [
    "Binomial: at a 10% conversion rate, what is P(15 or more conversions from 100 visitors)? Use scipy.stats.binom and a 10,000-run simulation.",
    "Poisson: estimate λ = average daily orders in Jan–Jun 2026. P(a day with fewer than 20 orders)? Compare with how often it actually happened.",
    "Normal? Histogram + QQ plot of net_amount, then of log(net_amount).",
    "CLT simulation: 1,000 samples of size 30 and of size 100 from net_amount; plot the sample means; compare the empirical spread with s/√n.",
    "Sampling: a simple random sample and a region-stratified sample of 200 customers. Compare the region mix with the population.",
    "Write H₀ and H₁ for 3 business questions (e.g., \"Android AOV differs from iOS AOV\")."
   ],
   "workbook": [
    {
     "id": "ST-B04",
     "level": "Beginner",
     "ref": "Ch 04 · Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "ST-B10",
     "level": "Beginner",
     "ref": "Ch 10 · Descriptive Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "ST-I08",
     "level": "Intermediate",
     "ref": "Ch 03 · Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "ST-I09",
     "level": "Intermediate",
     "ref": "Ch 03 · Q2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "ST-I10",
     "level": "Intermediate",
     "ref": "Ch 04 · Q7",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "ST-I11",
     "level": "Intermediate",
     "ref": "Ch 05 · Q4",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "ST-I13",
     "level": "Intermediate",
     "ref": "Ch 06 · Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    }
   ]
  },
  {
   "n": 23,
   "weekday": "Tuesday",
   "week": 4,
   "title": "Statistics: Tests, Confidence Intervals, A/B Testing & Regression",
   "total": 494,
   "type": "study",
   "subject": "Statistics",
   "blocks": [
    {
     "label": "Handbook reading + notes",
     "min": 110
    },
    {
     "label": "Udemy lectures (code along)",
     "min": 120
    },
    {
     "label": "Applied Practice (UrbanCart)",
     "min": 120
    },
    {
     "label": "Workbook questions",
     "min": 99
    },
    {
     "label": "Interview drill",
     "min": 30
    },
    {
     "label": "Review: Study Tracker, error log, bookmarks",
     "min": 15
    }
   ],
   "why": "\"Did the change work?\" is the most valuable question an analyst answers. Today you run a full A/B analysis, including the parts most beginners skip: power and practical significance.",
   "done": "The A/B memo is written and states clearly whether you would ship.",
   "drill": "\"The A/B test shows p = 0.04 after 3 days. The PM wants to ship today. What do you say?\"",
   "handbook": [
    {
     "book": "Mathematics & Statistics for DA",
     "topics": [
      "6.5 One-Sample z-test & t-test",
      "6.6 Independent & Paired Samples t-test",
      "6.7 Chi-Square Goodness of Fit & Independence",
      "6.8 Cohen's d & Effect Size",
      "7.1 Point vs Interval Estimation",
      "7.2 Correct Interpretation of CIs",
      "7.3 Margin of Error",
      "7.4 CI for Population Mean (z-interval)",
      "7.5 CI for Population Mean (t-interval)",
      "7.6 CI for Proportion",
      "8.1 Randomised Controlled Experiments",
      "8.2 Control vs Treatment Groups & Randomisation",
      "8.3 Minimum Detectable Effect (MDE)",
      "8.4 Sample Size Calculation & Experiment Duration",
      "8.5 Statistical Significance in A/B Tests",
      "8.6 The Peeking Problem",
      "9.1 Pearson, Spearman & Kendall Correlation",
      "9.2 Partial Correlation & Correlation vs Causation",
      "9.3 OLS — Ordinary Least Squares",
      "9.4 R-squared & Adjusted R-squared"
     ]
    }
   ],
   "udemy": [
    {
     "section": "Inferential Stats And Hypothesis Testing",
     "lecture": "Z test Hypothesis Testing",
     "duration": "27:02"
    },
    {
     "section": "Inferential Stats And Hypothesis Testing",
     "lecture": "Student t Distribution",
     "duration": "5:19"
    },
    {
     "section": "Inferential Stats And Hypothesis Testing",
     "lecture": "T stats With T Test and Hypothesis Testing",
     "duration": "10:39"
    },
    {
     "section": "Inferential Stats And Hypothesis Testing",
     "lecture": "Z test vs T test",
     "duration": "3:37"
    },
    {
     "section": "Inferential Stats And Hypothesis Testing",
     "lecture": "Type 1 And Type 2 Error",
     "duration": "5:00"
    },
    {
     "section": "Inferential Stats And Hypothesis Testing",
     "lecture": "Confidence Interval And Margin Of Error",
     "duration": "8:21"
    },
    {
     "section": "Inferential Stats And Hypothesis Testing",
     "lecture": "What is Chi Square Test",
     "duration": "8:19"
    },
    {
     "section": "Inferential Stats And Hypothesis Testing",
     "lecture": "Chi Square Goodness Of Fit",
     "duration": "12:03"
    },
    {
     "section": "Descriptive Statistics",
     "lecture": "Covariance And Correlation",
     "duration": "39:17"
    }
   ],
   "udemyMin": 120,
   "applied": [
    "ab_test.csv: conversion rate per variant; two-proportion z-test (statsmodels proportions_ztest) and a 95% CI for the difference.",
    "Practical significance: relative lift %, extra conversions and revenue per 10,000 users. Then compute the sample size needed per group to detect a 1-point lift (10% → 11%) with 80% power. Was this test big enough?",
    "Peeking: simulate an A/A test checked \"daily\" for 14 days and count how often p < 0.05 appears at least once. What does that say about stopping early?",
    "Welch t-test: revenue per converted user, A vs B.",
    "Chi-square test of independence: device × converted.",
    "Regression: daily orders ~ Meta spend + Google spend (statsmodels OLS). Interpret the coefficients and R². Add a festive-month dummy (Oct–Nov) and watch the spend coefficients change — that is confounding.",
    "Write a 5-line A/B decision memo: result, confidence interval, risk, recommendation, next step."
   ],
   "workbook": [
    {
     "id": "ST-B05",
     "level": "Beginner",
     "ref": "Ch 07 · Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "ST-B06",
     "level": "Beginner",
     "ref": "Ch 08 · Q2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "ST-B07",
     "level": "Beginner",
     "ref": "Ch 09 · Descriptive Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "ST-B08",
     "level": "Beginner",
     "ref": "Ch 09 · Descriptive Q3",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "ST-B09",
     "level": "Beginner",
     "ref": "Ch 09 · Scenario Q1",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "ST-I14",
     "level": "Intermediate",
     "ref": "Ch 06 · Q4",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "ST-I16",
     "level": "Intermediate",
     "ref": "Ch 07 · Q6",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "ST-I18",
     "level": "Intermediate",
     "ref": "Ch 08 · Q5",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    }
   ]
  },
  {
   "n": 24,
   "weekday": "Wednesday",
   "week": 4,
   "title": "Business & Product Analytics: Framing, Funnel, Root Cause, Cohorts, RFM",
   "total": 454,
   "type": "study",
   "subject": "Business",
   "blocks": [
    {
     "label": "Handbook reading + notes",
     "min": 110
    },
    {
     "label": "Udemy lectures (code along)",
     "min": 17
    },
    {
     "label": "Applied Practice (UrbanCart)",
     "min": 180
    },
    {
     "label": "Workbook questions",
     "min": 102
    },
    {
     "label": "Interview drill",
     "min": 30
    },
    {
     "label": "Review: Study Tracker, error log, bookmarks",
     "min": 15
    }
   ],
   "why": "Interviews for DA roles test thinking as much as tools: framing a vague question, finding why a metric dropped, and reading cohorts. This day is built from the handbook's problem-framing unit and domain tracks plus authored cases.",
   "done": "The RCA one-pager names the segment, the step and the ₹ impact.",
   "drill": "Two guesstimates, structure first (10 minutes each): (1) daily UPI payments at one large Mumbai mall; (2) daily app-cab trips in Bengaluru. Say your assumptions out loud and sanity-check the final number.",
   "udemy_note": "The course has no dedicated product-analytics section, so Applied Practice is longer today.",
   "handbook": [
    {
     "book": "Storytelling, Communication & Domain Knowledge",
     "topics": [
      "1.1 The \"5 Whys\" Technique: Digging past the surface request to find the true business pain",
      "1.2 Converting Business Problems into Data",
      "1.3 Defining Success Metrics: Setting clear KPIs before the analysis begins",
      "1.4 Stakeholder Interviewing: How to run a discovery session",
      "1.5 Identifying Constraints: Data availability, time sensitivity, and budget",
      "Unit 6 Track A (E-Commerce & Retail)",
      "Unit 6 Track B (SaaS & Subscription)",
      "Unit 6 Track C (Marketing & Growth)"
     ]
    }
   ],
   "udemy": [
    {
     "section": "Tableau",
     "lecture": "Work of a Data Analyst (Story Telling)",
     "duration": "16:40"
    }
   ],
   "udemyMin": 17,
   "applied": [
    "Funnel (web_events): sessions reaching each step, step-to-step conversion and overall conversion, by device and channel, by week.",
    "Root-cause case: \"Purchases dropped in the week of 11 May 2026.\" Break it down: overall → by device → by funnel step → by channel. Find where the drop sits and estimate the lost revenue (₹).",
    "Write the RCA one-pager: what happened, where, since when, impact, most likely cause, what you would check next, who to inform.",
    "Cohort retention: group customers by first-order month; % still ordering in months 1–6 after; draw the triangle as a heatmap.",
    "RFM: score customers 1–5 on recency, frequency and monetary value as of 30 Jun 2026; label Champions, Loyal, At Risk, Hibernating; size and revenue share of each.",
    "Unit economics: CAC proxy = monthly Meta (or Google) spend ÷ new customers from that channel that month. Compare with average first-6-month gross margin per customer."
   ],
   "workbook": [
    {
     "id": "SC-B01",
     "level": "Beginner",
     "ref": "Unit 01 · Section A · Original Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SC-B02",
     "level": "Beginner",
     "ref": "Unit 01 · Section A · Original Q2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SC-B03",
     "level": "Beginner",
     "ref": "Unit 01 · Section A · Original Q4",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SC-I01",
     "level": "Intermediate",
     "ref": "Unit 01 · Section A · Original Q3",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SC-I04",
     "level": "Intermediate",
     "ref": "Unit 01 · Section B · Original Q3",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "SC-I07",
     "level": "Intermediate",
     "ref": "Unit 01 · Section D · Original Q1",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "SC-I28",
     "level": "Intermediate",
     "ref": "Unit 06 · Section A · Original Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SC-I29",
     "level": "Intermediate",
     "ref": "Unit 06 · Section A · Original Q2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    }
   ]
  },
  {
   "n": 25,
   "weekday": "Thursday",
   "week": 4,
   "title": "Storytelling, Stakeholder Communication & AI-Era Essentials",
   "total": 484,
   "type": "study",
   "subject": "Storytelling + AI",
   "blocks": [
    {
     "label": "Handbook reading + notes",
     "min": 120
    },
    {
     "label": "Udemy lectures (code along)",
     "min": 103
    },
    {
     "label": "Applied Practice (UrbanCart)",
     "min": 120
    },
    {
     "label": "Workbook questions",
     "min": 96
    },
    {
     "label": "Interview drill",
     "min": 30
    },
    {
     "label": "Review: Study Tracker, error log, bookmarks",
     "min": 15
    }
   ],
   "why": "An insight nobody understands has zero value. Today you turn your RCA into a short story, and learn to use AI safely: as a fast first draft that you always verify.",
   "done": "Deck + prompt + verification log saved in day25.",
   "drill": "Present your 5 slides in 4 minutes. Then handle two Q&A questions: \"How sure are you?\" and \"Isn't this just seasonality?\"",
   "handbook": [
    {
     "book": "Storytelling, Communication & Domain Knowledge",
     "topics": [
      "2.1 The ABT Framework: \"And, But, Therefore\" for quick data summaries",
      "2.2 The SCQA Framework: Situation, Complication, Question, Answer",
      "2.5 The \"Actionable Ending\": Ensuring every story ends with a clear \"Next Step.\"",
      "3.1 Preattentive Attributes: Using color, size, and orientation to guide the eye",
      "3.2 Eliminating \"Chart Junk\": Maximizing the data-to-ink ratio",
      "3.3 The \"Blink Test\": Can a stakeholder understand the slide in 5 seconds?",
      "3.4 Effective Annotation: Using callouts and titles to tell the user what to think",
      "4.1 Translating Tech-to-English: Explaining P-values or Co-efficients to a Marketing Manager",
      "4.2 Handling \"Bad News\": How to present data that shows a project failed",
      "4.3 Managing The Q&A: What to do when you don't know the answer",
      "4.4 Adapting to the Audience: Presenting to C-Suite vs. Peer Analysts",
      "4.5 The \"Executive Summary\" Pitch: Delivering a 2-minute \"Elevator Version\" of your 40-page report",
      "5.2 The Executive Summary: Writing the one-pager everyone actually reads",
      "5.4 Data Ethics & Transparency: Disclosing data limitations and biases",
      "5.5 Professional Slack/Email Communication: How to share a quick insight without a full deck"
     ]
    },
    {
     "book": "AI-Era Analytics",
     "topics": [
      "1.1 The Analytical Persona: Crafting prompts that force the AI to act as a Senior Data Scientist",
      "1.2 Chain-of-Thought (CoT) Prompting: Forcing LLMs to explain their logic step-by-step to reduce math errors",
      "1.3 Few-Shot Learning: Providing examples of your schema and \"Gold Standard\" SQL to improve AI output",
      "1.4 Delimiters & Structured Output: Getting AI to return data in specific formats (JSON, Markdown, Python dictionaries)",
      "1.5 Iterative Debugging: How to talk back to an AI when it gives you a hallucinated column name",
      "2.2 Refactoring & Optimization: Using AI to turn \"spaghetti SQL\" into clean, SARGable queries",
      "2.4 The \"Rubber Duck\" Method: Using LLMs to explain complex legacy code you inherited",
      "3.2 Automated Insight Discovery: Using AI to find anomalies or correlations you might have missed",
      "3.4 Synthetic Data Generation: Creating \"fake but realistic\" datasets for privacy-safe testing",
      "6.1 The Hallucination Trap: Strategies for \"Verifying the Bot\" (The \"Always Be Checking\" rule)",
      "6.2 Data Privacy: Understanding PII (Personally Identifiable Information) and safe LLM usage",
      "6.5 The \"Human in the Loop\": Why AI provides the draft, but the Analyst provides the decision"
     ]
    }
   ],
   "udemy": [
    {
     "section": "Prompt Engineering & GenAI for Data Analytics",
     "lecture": "What is AI",
     "duration": "2:41"
    },
    {
     "section": "Prompt Engineering & GenAI for Data Analytics",
     "lecture": "What is Generative AI",
     "duration": "7:44"
    },
    {
     "section": "Prompt Engineering & GenAI for Data Analytics",
     "lecture": "What is Prompt Engineering",
     "duration": "13:18"
    },
    {
     "section": "Prompt Engineering & GenAI for Data Analytics",
     "lecture": "Key Principles of Prompting",
     "duration": "5:51"
    },
    {
     "section": "Prompt Engineering & GenAI for Data Analytics",
     "lecture": "Zero-, One- & Few-Shot Prompting",
     "duration": "2:56"
    },
    {
     "section": "Prompt Engineering & GenAI for Data Analytics",
     "lecture": "Chain-of-Thought Prompting",
     "duration": "2:38"
    },
    {
     "section": "Prompt Engineering & GenAI for Data Analytics",
     "lecture": "Role Prompting",
     "duration": "3:28"
    },
    {
     "section": "Prompt Engineering & GenAI for Data Analytics",
     "lecture": "Common Prompting Pitfalls",
     "duration": "2:44"
    },
    {
     "section": "Prompt Engineering & GenAI for Data Analytics",
     "lecture": "Ethical Considerations",
     "duration": "5:45"
    },
    {
     "section": "Prompt Engineering & GenAI for Data Analytics",
     "lecture": "Learning SQL Basics with AI",
     "duration": "12:05"
    },
    {
     "section": "Prompt Engineering & GenAI for Data Analytics",
     "lecture": "Rectifying SQL Queries with AI",
     "duration": "5:11"
    },
    {
     "section": "Prompt Engineering & GenAI for Data Analytics",
     "lecture": "SQL Scenario-Based Question with AI",
     "duration": "16:48"
    },
    {
     "section": "Prompt Engineering & GenAI for Data Analytics",
     "lecture": "Correcting Python Code with AI",
     "duration": "5:41"
    },
    {
     "section": "Prompt Engineering & GenAI for Data Analytics",
     "lecture": "Data Profiling with pandas using AI",
     "duration": "16:03"
    }
   ],
   "udemyMin": 103,
   "applied": [
    "Turn the Day 24 RCA into 5 slides using SCQA: title slide with the headline insight; 3 evidence slides with action titles (\"Android payments failed 11–17 May\"); 1 recommendation slide.",
    "Write an ABT summary (And–But–Therefore) in 3 sentences. Record a 2-minute elevator pitch on your phone, listen back and remove filler words.",
    "Write a 5-line Slack/email update to the Head of Product with the insight, impact, ask and deadline.",
    "AI prompt: give an AI assistant a persona plus the UrbanCart table schemas (column names only, never data) and one example query (few-shot). Ask for SQL for \"repeat purchase rate by acquisition channel\". Run it, compare with your own query and log every mistake it made.",
    "Verification checklist (keep it): column names exist; numbers re-computed independently; sanity range; spot-check 5 rows by hand.",
    "PII: list which UrbanCart columns are personal data (name, email, phone) and how you would mask or drop them before using any external AI tool."
   ],
   "workbook": [
    {
     "id": "SC-B04",
     "level": "Beginner",
     "ref": "Unit 02 · Section A · Original Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SC-B05",
     "level": "Beginner",
     "ref": "Unit 02 · Section A · Original Q2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SC-B06",
     "level": "Beginner",
     "ref": "Unit 02 · Section A · Original Q4",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SC-B09",
     "level": "Beginner",
     "ref": "Unit 04 · Section A · Original Q3",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SC-I20",
     "level": "Intermediate",
     "ref": "Unit 04 · Section A · Original Q2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "AI-B01",
     "level": "Beginner",
     "ref": "Unit 01 · Original Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "AI-B12",
     "level": "Beginner",
     "ref": "Unit 06 · Original Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "AI-I01",
     "level": "Intermediate",
     "ref": "Unit 01 · Original Q3",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    }
   ]
  },
  {
   "n": 26,
   "weekday": "Friday",
   "week": 4,
   "title": "Data Engineering Essentials for Analysts + Tableau Quick-Start",
   "total": 449,
   "type": "study",
   "subject": "DE + Tableau",
   "blocks": [
    {
     "label": "Handbook reading + notes",
     "min": 110
    },
    {
     "label": "Udemy lectures (code along)",
     "min": 75
    },
    {
     "label": "Applied Practice (UrbanCart)",
     "min": 120
    },
    {
     "label": "Workbook questions",
     "min": 99
    },
    {
     "label": "Interview drill",
     "min": 30
    },
    {
     "label": "Review: Study Tracker, error log, bookmarks",
     "min": 15
    }
   ],
   "why": "Analysts do not build pipelines, but they must understand where data comes from and how to test it. A short Tableau start makes you comfortable with the second most common BI tool.",
   "done": "All 6 data-quality checks run; every failure is explained.",
   "drill": "\"The CFO says this morning's dashboard is wrong. What do you check first, second, third?\" (freshness → row counts → schema/column changes → filters/definitions → recent code changes).",
   "handbook": [
    {
     "book": "Data Engineering Fundamentals",
     "topics": [
      "1.1 ETL vs. ELT: Why modern cloud stacks prefer Extract-Load-Transform",
      "1.2 Batch vs. Real-time processing: When to use which",
      "1.6 File-based Ingestion: Handling CSV, Parquet, and Avro files",
      "2.1 Data Warehouse: Structured storage for BI (BigQuery, Snowflake)",
      "2.2 Data Lake: Unstructured storage for raw data (AWS S3, Google Cloud Storage)",
      "2.5 Storage Formats: Row-based (CSV) vs. Columnar (Parquet) performance",
      "4.1 The dbt Workflow: Developing, Testing, and Documenting",
      "4.4 Version Control: Basics of Git (Commit, Push, Pull Request) for analysts",
      "4.6 Lineage: Understanding how data flows from Raw to Product tables",
      "6.1 Star Schema: Fact tables and Dimension tables",
      "6.2 Slowly Changing Dimensions (SCD)",
      "7.1 Data Validation: Using dbt tests for Uniqueness and Not-Null constraints",
      "7.2 Freshness Alerts: Detecting when data hasn't been updated in 24 hours",
      "7.4 Anomalies: Detecting sudden spikes or drops in record counts"
     ]
    },
    {
     "book": "Business Intelligence & Dashboards",
     "topics": [
      "6.1 Connecting to data: Live vs. Extract (Performance trade-offs)",
      "6.2 Blue Pills vs. Green Pills: Dimensions vs. Measures",
      "6.3 Discrete vs. Continuous data logic",
      "6.4 Building the \"Worksheet\": Marks Card, Shelves, and Pages"
     ]
    }
   ],
   "udemy": [
    {
     "section": "Tableau",
     "lecture": "Downloading & Installing Tableau Public",
     "duration": "4:15"
    },
    {
     "section": "Tableau",
     "lecture": "Loading Data into Tableau Public",
     "duration": "7:05"
    },
    {
     "section": "Tableau",
     "lecture": "Creating Column & Bar Chart",
     "duration": "8:42"
    },
    {
     "section": "Tableau",
     "lecture": "Saving Your Work to Tableau Public",
     "duration": "6:17"
    },
    {
     "section": "Tableau",
     "lecture": "Creating a Line Chart",
     "duration": "7:43"
    },
    {
     "section": "Tableau",
     "lecture": "Filters Shelf in Tableau 1",
     "duration": "5:29"
    },
    {
     "section": "Tableau",
     "lecture": "Filters Shelf in Tableau 2",
     "duration": "8:46"
    },
    {
     "section": "Tableau",
     "lecture": "Symbol & Filled Map",
     "duration": "9:36"
    },
    {
     "section": "Tableau",
     "lecture": "Sets in Tableau",
     "duration": "7:23"
    },
    {
     "section": "Tableau",
     "lecture": "Parameters in Tableau",
     "duration": "6:01"
    },
    {
     "section": "Creating GITHUB Account & uploading Power BI Projects",
     "lecture": "Creating the GITHUB Account",
     "duration": "3:34"
    }
   ],
   "udemyMin": 75,
   "applied": [
    "Draw the UrbanCart data flow: source app → raw CSV → staging tables → clean views → Power BI. Label where Extract, Load and Transform happen and how often (daily batch).",
    "Write 6 data-quality tests in SQL: unique order_id; no NULL customer_id; status only in the allowed list; every order_items.order_id exists in orders; freshness (latest order_date); daily row-count anomaly (today vs 28-day average ± 3 standard deviations).",
    "In Colab, save orders as CSV and as Parquet. Compare file size and read time.",
    "Git basics: create a GitHub account and a repository \"da30-practice\"; commit your SQL files and notebooks with clear messages (synthetic data only).",
    "Tableau Public: connect orders + customers; bar by region, line by month, map by city, one filter and a Top-N parameter. Write 3 notes comparing it with Power BI."
   ],
   "workbook": [
    {
     "id": "DE-B01",
     "level": "Beginner",
     "ref": "Unit 01 · Descriptive — Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "DE-B02",
     "level": "Beginner",
     "ref": "Unit 01 · Descriptive — Q2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "DE-B06",
     "level": "Beginner",
     "ref": "Unit 02 · Descriptive — Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "DE-B09",
     "level": "Beginner",
     "ref": "Unit 04 · Descriptive — Q2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "DE-B12",
     "level": "Beginner",
     "ref": "Unit 07 · Descriptive — Q2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "BI-B08",
     "level": "Beginner",
     "ref": "Unit 06 · Section A, Original Q1",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "BI-B09",
     "level": "Beginner",
     "ref": "Unit 06 · Section A, Original Q2",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "BI-B10",
     "level": "Beginner",
     "ref": "Unit 06 · Section B, Original Q2",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    }
   ]
  },
  {
   "n": 27,
   "weekday": "Saturday",
   "week": 4,
   "title": "Final Assessment 1 — Excel + SQL (timed)",
   "total": 434,
   "type": "assessment",
   "subject": "Assessment",
   "blocks": [
    {
     "label": "Warm-up: re-read your cheat sheets",
     "min": 30
    },
    {
     "label": "Timed test (closed book) — Parts A, B, C",
     "min": 180
    },
    {
     "label": "Self-grade with handbooks + Solutions book",
     "min": 90
    },
    {
     "label": "Fix weak areas: redo every lost-mark task",
     "min": 75
    },
    {
     "label": "Udemy: SQL interview prep with AI (2 lectures)",
     "min": 14
    },
    {
     "label": "Interview drill",
     "min": 30
    },
    {
     "label": "Error log + Study Tracker",
     "min": 15
    }
   ],
   "why": "A timed, closed-book test on unseen questions shows what you can really do under interview pressure.",
   "drill": "Explain your B3 query out loud as if to an interviewer: business meaning first, then each step.",
   "scoring": "Score each task 0 / 0.5 / 1. Part A = 4 marks, Part B = 8 marks, Part C = 4 marks (16 total). 13+ = strong (5.5 track), 10–12.5 = on track (5.0), 8–9.5 = 4.5 — revise Days 5–11 on Sunday.",
   "udemy": [
    {
     "section": "Prompt Engineering & GenAI for Data Analytics",
     "lecture": "SQL Interview Preparation with AI - Set 1",
     "duration": "9:14"
    },
    {
     "section": "Prompt Engineering & GenAI for Data Analytics",
     "lecture": "SQL Interview Preparation with AI - Set 2",
     "duration": "4:28"
    }
   ],
   "udemyMin": 14,
   "test": [
    {
     "part": "Part A — Excel (50 min)",
     "tasks": [
      "A1. From customers_messy, produce a clean unique customer list with standard city names and 10-digit phones (formulas or Power Query).",
      "A2. Pivot: Return Rate % by category × device; name the 3 worst cells.",
      "A3. Add a value band (approximate-match lookup) and the monthly regional target (two-way lookup) to every order.",
      "A4. A KPI block for Q1 2026 vs Q1 2025: revenue, orders, AOV, return rate, with up/down arrows via conditional formatting."
     ]
    },
    {
     "part": "Part B — SQL (85 min)",
     "tasks": [
      "B1. Monthly Delivered revenue, orders and AOV for 2026.",
      "B2. Top 3 cities per region by revenue (window function).",
      "B3. \"At-risk\" customers: 3 or more orders, but last order more than 90 days before 30 Jun 2026.",
      "B4. Category with the highest return rate in Jan–Jun 2026, counting only categories with at least 200 orders.",
      "B5. Month-over-month growth %, with a flag for months that declined.",
      "B6. Employees who earn more than their manager, with the manager's name.",
      "B7. Repeat purchase rate by acquisition_channel (customers with 2+ orders ÷ customers with 1+ order).",
      "B8. In orders_raw, find duplicated order_ids and keep one row per order."
     ]
    },
    {
     "part": "Part C — Unseen Workbook questions (45 min)",
     "tasks": [
      "Answer the first 4 Workbook questions listed below. Do the other 4 in the \"Fix weak areas\" block."
     ]
    }
   ],
   "workbook": [
    {
     "id": "XL-I06",
     "level": "Intermediate",
     "ref": "Unit 01 · Interviewer Q9",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "SQL-I04",
     "level": "Intermediate",
     "ref": "Unit 01 · Original Q20",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "SQL-I15",
     "level": "Intermediate",
     "ref": "Unit 03 · Original Q17",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "SQL-I19",
     "level": "Intermediate",
     "ref": "Unit 04 · Original Q11",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "XL-I19",
     "level": "Intermediate",
     "ref": "Unit 04 · Interviewer Q5",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "XL-I33",
     "level": "Intermediate",
     "ref": "Unit 07 · Interviewer Q10",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "SQL-I27",
     "level": "Intermediate",
     "ref": "Unit 05 · Original C2",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "SQL-I37",
     "level": "Intermediate",
     "ref": "Unit 07 · Original S3",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    }
   ]
  },
  {
   "n": 28,
   "weekday": "Sunday",
   "week": 4,
   "title": "Week 4 Revision (assessment review)",
   "total": 180,
   "type": "sunday",
   "subject": "Revision",
   "blocks": [
    {
     "label": "Redo every \"Needs Practice\" Workbook question from this week (closed book)",
     "min": 45
    },
    {
     "label": "Weekly self-test (timed, closed book) — 6 tasks below",
     "min": 60
    },
    {
     "label": "Update your one-page cheat sheets",
     "min": 45
    },
    {
     "label": "Error-log review, re-watch at most 1 bookmarked lecture, plan next week",
     "min": 30
    }
   ],
   "sun_focus": "Every lost mark from Final Assessment 1 + preparation for Assessment 2.",
   "selfTest": [
    "Redo every Part A/B task where you scored 0 or 0.5 — closed book.",
    "Statistics: explain the A/B result from Day 23 (lift, CI, power) in 4 lines.",
    "Business: the 4 checks you run when a metric drops (segment, step, time, definition).",
    "Python: re-run your Day 15 cleaning notebook from scratch without looking at it.",
    "DAX: Revenue YTD and YoY % from memory.",
    "Storytelling: rewrite one slide title from Day 25 as a sharper action title."
   ]
  },
  {
   "n": 29,
   "weekday": "Monday",
   "week": 5,
   "title": "Final Assessment 2 — Python + Power BI + Statistics + Mock Interview",
   "total": 433,
   "type": "assessment",
   "subject": "Assessment",
   "blocks": [
    {
     "label": "Timed test (open handbook, no AI) — Parts C–F",
     "min": 165
    },
    {
     "label": "Self-grade + fix",
     "min": 75
    },
    {
     "label": "Udemy: Python interview prep with AI (2 lectures)",
     "min": 13
    },
    {
     "label": "Mock interview (60 min) + 15 min self-review",
     "min": 75
    },
    {
     "label": "Rewrite your 3 weakest interview answers",
     "min": 30
    },
    {
     "label": "Unseen Workbook questions (remaining 4)",
     "min": 60
    },
    {
     "label": "Error log + Study Tracker",
     "min": 15
    }
   ],
   "why": "The second test covers the analysis and BI half of the job, followed by a full mock interview.",
   "drill": "Mock interview with a friend, mentor or a recorded self-interview, using Appendix E: 10 min intro + \"walk me through an analysis\", 20 min live SQL (2 questions), 10 min metric-drop case, 10 min guesstimate, 10 min behavioural.",
   "scoring": "C1–C2 = 2 marks each, D1 = 2, E1 = 2, Part F = 4 (12 total). 10+ = strong (5.5 track), 8–9.5 = on track (5.0), 6–7.5 = 4.5.",
   "udemy": [
    {
     "section": "Prompt Engineering & GenAI for Data Analytics",
     "lecture": "Python Interview Preparation with AI - Set 1",
     "duration": "7:22"
    },
    {
     "section": "Prompt Engineering & GenAI for Data Analytics",
     "lecture": "Python Interview Preparation with AI - Set 2",
     "duration": "6:01"
    }
   ],
   "udemyMin": 13,
   "test": [
    {
     "part": "Part C — pandas (60 min)",
     "tasks": [
      "C1. Clean orders_raw (types, duplicates, blanks), plot monthly Delivered revenue and write 3 insights.",
      "C2. Cohort retention table for 2025 first-order cohorts, months 0–6."
     ]
    },
    {
     "part": "Part D — Statistics (35 min)",
     "tasks": [
      "D1. Is Android AOV different from iOS AOV? State H₀/H₁, run the test, give a 95% CI and a plain-language conclusion."
     ]
    },
    {
     "part": "Part E — Power BI (50 min)",
     "tasks": [
      "E1. New page \"Returns\": Return Rate % measure, by category and by month, YoY change, device slicer, and two action titles."
     ]
    },
    {
     "part": "Part F — Unseen Workbook questions (20 min)",
     "tasks": [
      "Answer the first 4 questions listed below."
     ]
    }
   ],
   "workbook": [
    {
     "id": "PY-I16",
     "level": "Intermediate",
     "ref": "Ch 05 · Original S2",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "PY-I22",
     "level": "Intermediate",
     "ref": "Ch 06 · Original S2",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "BI-I05",
     "level": "Intermediate",
     "ref": "Unit 01 · Section D, Original Q1",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "ST-I15",
     "level": "Intermediate",
     "ref": "Ch 06 · Q7",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "PY-I30",
     "level": "Intermediate",
     "ref": "Ch 07 · Original C3",
     "type": "Coding",
     "min": 20,
     "stretch": false
    },
    {
     "id": "BI-I16",
     "level": "Intermediate",
     "ref": "Unit 03 · Section B, Original Q3",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "ST-I19",
     "level": "Intermediate",
     "ref": "Ch 08 · Q7",
     "type": "Descriptive",
     "min": 12,
     "stretch": false
    },
    {
     "id": "SC-I09",
     "level": "Intermediate",
     "ref": "Unit 02 · Section B · Original Q1",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    }
   ]
  },
  {
   "n": 30,
   "weekday": "Tuesday",
   "week": 5,
   "title": "Targeted Revision + Readiness Calibration",
   "total": 450,
   "type": "assessment",
   "subject": "Wrap-up",
   "blocks": [
    {
     "label": "Readiness self-assessment (Section 6 checklist)",
     "min": 60
    },
    {
     "label": "Targeted fix #1: weakest skill — redo \"Needs Practice\" questions + one Applied task",
     "min": 105
    },
    {
     "label": "Targeted fix #2: second-weakest skill — same method",
     "min": 105
    },
    {
     "label": "Capstone mini-case: \"Monday 7:30 AM anomaly\" (questions below)",
     "min": 75
    },
    {
     "label": "Consolidate cheat sheets (Excel, SQL, pandas, DAX, Statistics)",
     "min": 45
    },
    {
     "label": "Write your next-30-day plan",
     "min": 30
    },
    {
     "label": "Interview drill",
     "min": 30
    }
   ],
   "why": "Close the gaps that the two assessments revealed, measure where you stand on the 10-point scale, and decide the next 30 days.",
   "drill": "Record your final 2-minute \"Tell me about yourself + one analysis you are proud of\" answer. Compare it with your Day 1 cleaning story — the difference is your progress.",
   "workbook": [
    {
     "id": "SC-I27",
     "level": "Intermediate",
     "ref": "Unit 05 · Section B · Original Q4",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "SC-I05",
     "level": "Intermediate",
     "ref": "Unit 01 · Section B · Original Q4",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "DE-I29",
     "level": "Intermediate",
     "ref": "Unit 05 · Scenario — Q1",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    },
    {
     "id": "AI-I30",
     "level": "Intermediate",
     "ref": "Unit 06 · Original Q5",
     "type": "Scenario",
     "min": 15,
     "stretch": false
    }
   ]
  }
 ]
};
