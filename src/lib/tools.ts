export type Tool = {
  slug: string;
  name: string;
  short: string;
  description: string;
  category: string;
};

export const tools: Tool[] = [
  {
    slug: "qr-code-generator",
    name: "QR Code Generator",
    short: "Turn any link or text into a QR code",
    description:
      "Generate a downloadable QR code from a URL or plain text, instantly, in your browser.",
    category: "Utility",
  },
  {
    slug: "image-kb-compressor",
    name: "Compress Image to Exact KB",
    short: "Compress a photo to 20, 50, 100 KB or any target size",
    description:
      "Free image compressor that targets an exact file size like 20 KB, 50 KB or 100 KB for forms and uploads. Works entirely in your browser, nothing is uploaded.",
    category: "Utility",
  },
  {
    slug: "lesson-time-planner",
    name: "Lesson Time Planner",
    short: "Plan a class period in minutes per segment",
    description:
      "Free lesson time planner. Break a class period into segments with minutes for each, check it fits your period length, and scale to fit automatically.",
    category: "Utility",
  },
  {
    slug: "percent-to-grade-converter",
    name: "Percent to Letter Grade Converter",
    short: "Convert a percent score to a letter grade on any scale",
    description:
      "Free percent to letter grade converter with a fully customizable scale. Edit every threshold to match your school's grading system, or use a built-in preset.",
    category: "Student",
  },
  {
    slug: "project-quote-estimator",
    name: "Project Quote Estimator",
    short: "Turn tasks, hours and a rate into a client-ready quote",
    description:
      "Free project quote estimator. Break a project into tasks with hours and rates, add a buffer for revisions, and get a client-ready quote with deposit split.",
    category: "Utility",
  },
  {
    slug: "daraz-profit-calculator",
    name: "Daraz Seller Commission and Profit Calculator",
    short: "Calculate your real profit per unit after Daraz fees",
    description:
      "Free Daraz seller profit calculator. Enter your selling price, cost, commission and fees to see your real payout and profit per unit in PKR.",
    category: "Utility",
  },
  {
    slug: "invoice-late-fee-calculator",
    name: "Invoice Due Date and Late Fee Calculator",
    short: "Find the due date and calculate late fees owed",
    description:
      "Free invoice due date and late fee calculator. Enter payment terms to find the due date, check if an invoice is overdue, and calculate the exact late fee owed.",
    category: "Utility",
  },
  {
    slug: "timezone-overlap-finder",
    name: "Timezone Overlap Finder",
    short: "Find overlapping working hours between two timezones",
    description:
      "Free timezone overlap finder. Enter working hours for two timezones to find the exact window when both teams are online, adjusted for daylight saving automatically.",
    category: "Utility",
  },
  {
    slug: "meeting-cost-calculator",
    name: "Meeting Cost Calculator",
    short: "See the real cost of a meeting based on salaries",
    description:
      "Free meeting cost calculator. Enter attendee salaries to see the real cost per minute and hour, plus a live timer that counts the cost as your meeting runs.",
    category: "Utility",
  },
  {
    slug: "fiverr-fee-calculator",
    name: "Fiverr Fee Calculator",
    short: "See your net earnings in PKR after Fiverr fees",
    description:
      "Free Fiverr fee calculator. See exactly how much you take home in PKR after Fiverr's 20% seller fee and withdrawal fees. Find out what to charge for a target amount.",
    category: "Utility",
  },
  {
    slug: "engagement-rate-calculator",
    name: "Engagement Rate Calculator",
    short: "Calculate engagement by followers, reach or impressions",
    description:
      "Free engagement rate calculator. Calculate engagement by followers, reach or impressions from likes, comments, shares and saves. See how your rate compares.",
    category: "Utility",
  },
  {
    slug: "hashtag-counter",
    name: "Hashtag Counter and Platform Limits",
    short: "Check your hashtags against every platform's limit",
    description:
      "Free hashtag counter that checks your post against Instagram, TikTok, X, YouTube, LinkedIn, Pinterest, Facebook and Threads limits in one place.",
    category: "Utility",
  },
  {
    slug: "youtube-counter",
    name: "YouTube Title and Description Checker",
    short: "Check YouTube title and description limits with preview",
    description:
      "Free YouTube title and description checker. Check character limits, hashtag count, and preview exactly where your title and description get cut off.",
    category: "Utility",
  },
  {
    slug: "pinterest-counter",
    name: "Pinterest Pin Title and Description Checker",
    short: "Check Pinterest title and description limits",
    description:
      "Free Pinterest pin title and description checker. Check character limits, hashtag count, and preview how your pin looks before it gets cut off in the grid.",
    category: "Utility",
  },
  {
    slug: "instagram-counter",
    name: "Instagram Bio and Caption Counter",
    short: "Check Instagram character limits and hashtag count",
    description:
      "Free Instagram bio and caption counter. Check character limits, hashtag count, and see exactly what gets cut off before the more button. Unlimited free, no account needed.",
    category: "Utility",
  },
  {
    slug: "freelance-rate-calculator",
    name: "Freelance Writer Rate Calculator",
    short: "Turn hourly rate, per-word rate and platform fees into real numbers",
    description:
      "Free freelance rate calculator. Turn your hourly rate into a project quote, convert per-word rates to hourly equivalents, and see your take-home after platform fees.",
    category: "Utility",
  },
  {
    slug: "word-to-page-calculator",
    name: "Word Count to Page Count Calculator",
    short: "Convert words to pages or pages to words",
    description:
      "Free word count to page count calculator. Convert words to pages or pages to words for any font, size and spacing. Unlimited free, no account needed.",
    category: "Utility",
  },
  {
    slug: "class-rank-calculator",
    name: "Class Rank and Percentile Calculator",
    short: "Convert rank to percentile or find the rank you need",
    description:
      "Free class rank and percentile calculator. Convert rank to percentile, find the rank needed for a target percentile, or paste class scores to see exactly where you stand.",
    category: "Student",
  },
  {
    slug: "book-finish-date-calculator",
    name: "Book Finish Date Calculator",
    short: "Find the day you will finish your book",
    description:
      "Free book finish date calculator. Enter your pages and reading speed to see when you will finish, milestone dates, and the pages per day you need to hit a deadline.",
    category: "Utility",
  },
  {
    slug: "honours-cgpa-calculator",
    name: "Honours CGPA Calculator",
    short: "Calculate your honours GPA and CGPA by year",
    description:
      "Free honours CGPA calculator for National University Bangladesh. Add courses by year, see your GPA and CGPA, and find the GPA you need in the remaining credits.",
    category: "Student",
  },
  {
    slug: "attendance-calculator",
    name: "Attendance Calculator",
    short: "See how many classes you can miss",
    description:
      "Free attendance calculator. Find your attendance percentage, how many classes you can miss and how many you must attend to reach your required percentage, for every subject.",
    category: "Student",
  },
  {
    slug: "kcse-mean-grade-calculator",
    name: "KCSE Mean Grade Calculator",
    short: "Calculate your KCSE mean grade and points",
    description:
      "Free KCSE mean grade and points calculator. Enter your subject grades to see aggregate points out of 84, your mean grade and the points needed for your target.",
    category: "Student",
  },
  {
    slug: "jamb-aggregate-calculator",
    name: "JAMB Aggregate Calculator",
    short: "Calculate your JAMB UTME and Post UTME aggregate",
    description:
      "Free JAMB aggregate calculator for UTME, Post UTME and O'Level scores, with preset formulas and custom weights. Find the score you need for your target.",
    category: "Student",
  },
  {
    slug: "fast-aggregate-calculator",
    name: "FAST Aggregate Calculator",
    short: "Calculate your FAST NUCES merit aggregate",
    description:
      "Free FAST NUCES aggregate calculator for CS, Engineering and BBA programs using the official 10% Matric, 40% FSc and 50% entry test formula.",
    category: "Student",
  },
  {
    slug: "gpa-calculator",
    name: "GPA Calculator",
    short: "Calculate GPA and plan future grades",
    description:
      "Calculate your grade point average from courses and credits, with a custom grade scale and a planner for the GPA you need in future courses.",
    category: "Student",
  },
  {
    slug: "giki-aggregate-calculator",
    name: "GIKI Aggregate Calculator",
    short: "Calculate your GIKI merit aggregate",
    description:
      "Free GIKI aggregate calculator using the official 15% Matric and 85% entry test formula. Find the test marks you need for your target aggregate.",
    category: "Student",
  },
  {
    slug: "nust-aggregate-calculator",
    name: "NUST Aggregate Calculator",
    short: "Calculate your NUST NET merit aggregate",
    description:
      "Free NUST aggregate calculator using the official 10% Matric, 15% FSc Part I and 75% NET formula. Find the NET marks you need for your target aggregate.",
    category: "Student",
  },
  {
    slug: "final-grade-calculator",
    name: "Final Grade Calculator",
    short: "Find the score you need on what's left",
    description:
      "Enter your completed grades and their weights to find exactly what score you need on your remaining work to hit your target grade.",
    category: "Student",
  },
  {
    slug: "study-plan-spreader",
    name: "Study Plan Spreader",
    short: "Turn deadlines into a daily study schedule",
    description:
      "Add your assignments, exams, and their deadlines to get a realistic day-by-day study plan that spreads the work evenly and flags overload.",
    category: "Student",
  },
  {
    slug: "mdcat-aggregate-calculator",
    name: "MDCAT Aggregate Calculator",
    short: "Calculate your MDCAT merit aggregate instantly",
    description:
      "Free MDCAT aggregate calculator using the official PMDC formula: 10% Matric, 40% FSc, 50% MDCAT. Check MBBS and BDS pass marks and find the score you need.",
    category: "Student",
  },
  {
    slug: "task-splitter",
    name: "Group Project Task Splitter",
    short: "Fairly split tasks across group members",
    description:
      "List your tasks with an effort score and your group members, and get a fair, balanced split with imbalance flagged automatically.",
    category: "Student",
  },
  {
    slug: "keyword-density-checker",
    name: "Keyword Density Checker",
    short: "Check keyword frequency in your content",
    description:
      "Paste your content to see how often each word and phrase appears, with keyword stuffing flagged automatically.",
    category: "SEO",
  },
  {
    slug: "readability-checker",
    name: "Readability Score Checker",
    short: "Check grade level and sentence complexity",
    description:
      "Paste your writing to get a reading ease score, grade level, passive voice percentage, and complex sentences highlighted.",
    category: "SEO",
  },
  {
    slug: "meta-description-generator",
    name: "AI Meta Description Generator",
    short: "Generate SEO meta descriptions with AI",
    description:
      "Paste your blog content to get 4 AI-generated, SEO-optimized meta description options in the ideal length range.",
    category: "SEO",
  },
  {
    slug: "blog-title-generator",
    name: "AI Blog Title Generator",
    short: "Generate SEO blog titles with AI",
    description:
      "Enter a topic or keyword to get 10 AI-generated, SEO-friendly blog title options from different angles.",
    category: "SEO",
  },
  {
    slug: "ai-blog-generator",
    name: "AI Blog Generator",
    short: "Generate a full blog draft with AI",
    description:
      "Enter a topic and word count, choose from two AI-generated outlines, and get a full blog post draft to edit and publish.",
    category: "SEO",
  },
];

export function getTool(slug: string) {
  return tools.find((t) => t.slug === slug);
}
