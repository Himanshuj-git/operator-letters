// Operator Canon — library data
// Source: build-pack/data/01_content_ingestion_manifest.csv
// Every entry links to the official primary source. We index and excerpt; we don't republish.

const THEMES = {
  "capital-allocation": "Capital Allocation",
  "long-termism": "Long-Termism",
  "customer-obsession": "Customer Obsession",
  "culture": "Culture",
  "product-taste": "Product Taste",
  "strategy": "Strategy",
  "risk": "Risk",
  "management": "Management",
  "hiring": "Hiring & Talent",
  "crisis": "Crisis Comms",
  "distribution": "Distribution",
  "incentives": "Incentives",
  "founder-mode": "Founder Mode",
  "markets": "Markets",
  "ai-future": "AI & Future"
};

const LEADERS = [
  {
    name: "Warren Buffett",
    company: "Berkshire Hathaway",
    initials: "WB",
    type: "Shareholder letters",
    line: "Owner orientation, capital allocation, incentives, and long-term compounding.",
    works: "Start with the 1983, 1996, 2008, and 2014 letters.",
    themes: ["capital-allocation", "long-termism", "incentives"],
    url: "https://www.berkshirehathaway.com/letters/letters.html"
  },
  {
    name: "Jeff Bezos",
    company: "Amazon",
    initials: "JB",
    type: "Shareholder letters",
    line: "Customer obsession, high-velocity decisions, invention, and Day 1 thinking.",
    works: "Start with 1997, 2015, 2016, and 2020.",
    themes: ["customer-obsession", "long-termism", "founder-mode"],
    url: "https://ir.aboutamazon.com/annual-reports-proxies-and-shareholder-letters/default.aspx"
  },
  {
    name: "Paul Graham",
    company: "Y Combinator",
    initials: "PG",
    type: "Essays",
    line: "Growth, founders, taste, and doing things that don't scale.",
    works: "Start with Do Things that Don't Scale and Maker's Schedule.",
    themes: ["founder-mode", "product-taste", "markets"],
    url: "https://www.paulgraham.com/articles.html"
  },
  {
    name: "Howard Marks",
    company: "Oaktree Capital",
    initials: "HM",
    type: "Memos",
    line: "Risk, cycles, second-level thinking, and the psychology of markets.",
    works: "Start with The Most Important Thing and Sea Change.",
    themes: ["risk", "markets", "long-termism"],
    url: "https://www.oaktreecapital.com/insights"
  },
  {
    name: "Charlie Munger",
    company: "Berkshire / Wesco",
    initials: "CM",
    type: "Letters & talks",
    line: "Mental models, incentives, ethics, and practical wisdom.",
    works: "Start with The Psychology of Human Misjudgment.",
    themes: ["incentives", "risk", "long-termism"],
    url: "https://www.berkshirehathaway.com/wesco/WescoHome.html"
  },
  {
    name: "Steve Jobs",
    company: "Apple",
    initials: "SJ",
    type: "Speeches & letters",
    line: "Taste, craft, product conviction, and company building.",
    works: "Start with Make Something Wonderful and the 2005 Stanford address.",
    themes: ["product-taste", "founder-mode", "culture"],
    url: "https://book.stevejobsarchive.com/"
  },
  {
    name: "Andy Grove",
    company: "Intel",
    initials: "AG",
    type: "Speeches",
    line: "Management systems, output, and strategic inflection points.",
    works: "Start with the Academy of Management speech.",
    themes: ["management", "strategy", "crisis"],
    url: "https://www.intel.com/pressroom/archive/speeches/ag080998.htm"
  },
  {
    name: "Bill Gates",
    company: "Microsoft",
    initials: "BG",
    type: "Memos & letters",
    line: "Strategy pivots, the Internet Tidal Wave memo, and learning in public.",
    works: "Start with the Internet Tidal Wave memo.",
    themes: ["strategy", "ai-future", "long-termism"],
    url: "https://www.gatesnotes.com/"
  },
  {
    name: "Reed Hastings",
    company: "Netflix",
    initials: "RH",
    type: "Culture memo",
    line: "Talent density, freedom and responsibility, context not control.",
    works: "Start with the current culture memo, then the original deck.",
    themes: ["culture", "hiring", "management"],
    url: "https://jobs.netflix.com/culture"
  },
  {
    name: "Ray Dalio",
    company: "Bridgewater",
    initials: "RD",
    type: "Principles",
    line: "Decision systems, radical transparency, and macro frameworks.",
    works: "Start with Life Principles and Work Principles.",
    themes: ["risk", "management", "markets"],
    url: "https://www.principles.com/"
  },
  {
    name: "Ben Horowitz",
    company: "a16z / Opsware",
    initials: "BH",
    type: "Essays",
    line: "CEO craft, product accountability, and leadership under stress.",
    works: "Start with Good Product Manager / Bad Product Manager.",
    themes: ["management", "crisis", "founder-mode"],
    url: "https://a16z.com/author/ben-horowitz/"
  },
  {
    name: "Marc Andreessen",
    company: "a16z / Netscape",
    initials: "MA",
    type: "Essays",
    line: "Product-market fit, markets, and It's Time to Build.",
    works: "Start with The Only Thing That Matters.",
    themes: ["markets", "strategy", "ai-future"],
    url: "https://pmarchive.com/"
  },
  {
    name: "Larry Page & Sergey Brin",
    company: "Google / Alphabet",
    initials: "G",
    type: "Founder letters",
    line: "The Owner's Manual: long-termism, innovation, and governance.",
    works: "Start with the 2004 IPO letter.",
    themes: ["long-termism", "culture", "strategy"],
    url: "https://abc.xyz/investor/founders-letters/"
  },
  {
    name: "Mark Zuckerberg",
    company: "Meta",
    initials: "MZ",
    type: "Founder letters",
    line: "The Hacker Way: mission, iteration, and social products.",
    works: "Start with the S-1 founder letter.",
    themes: ["founder-mode", "culture", "strategy"],
    url: "https://www.sec.gov/Archives/edgar/data/1326801/000119312512034517/d287954ds1.htm"
  },
  {
    name: "Elon Musk",
    company: "Tesla",
    initials: "EM",
    type: "Master plans",
    line: "Mission sequencing, strategic narrative, and vertical integration.",
    works: "Start with the Secret Master Plan (2006).",
    themes: ["strategy", "founder-mode", "ai-future"],
    url: "https://www.tesla.com/master-plans"
  },
  {
    name: "Jason Fried & DHH",
    company: "Basecamp / 37signals",
    initials: "37",
    type: "Online book",
    line: "Minimalism, constraints, small teams, and the calm company.",
    works: "Start with Getting Real, free online.",
    themes: ["product-taste", "culture", "management"],
    url: "https://basecamp.com/gettingreal"
  },
  {
    name: "Fred Wilson",
    company: "Union Square Ventures",
    initials: "FW",
    type: "Blog archive",
    line: "MBA Mondays: a plain-English business curriculum for operators.",
    works: "Start with What a CEO Does.",
    themes: ["markets", "capital-allocation", "management"],
    url: "https://avc.com/archive/"
  },
  {
    name: "Bill Gurley",
    company: "Benchmark",
    initials: "BG",
    type: "Essays",
    line: "Revenue quality, unit economics, marketplaces, and venture cycles.",
    works: "Start with All Revenue Is Not Created Equal.",
    themes: ["markets", "risk", "distribution"],
    url: "https://abovethecrowd.com/archives/"
  },
  {
    name: "Sam Altman",
    company: "YC / OpenAI",
    initials: "SA",
    type: "Playbook & blog",
    line: "Startups, ambition, AI, and career judgment.",
    works: "Start with the Startup Playbook.",
    themes: ["founder-mode", "ai-future", "markets"],
    url: "https://blog.samaltman.com/archive"
  },
  {
    name: "Naval Ravikant",
    company: "AngelList",
    initials: "NR",
    type: "Almanack & posts",
    line: "Leverage, specific knowledge, and wealth without status games.",
    works: "Start with How to Get Rich (without getting lucky).",
    themes: ["markets", "incentives", "long-termism"],
    url: "https://www.navalmanack.com/"
  },
  {
    name: "Joel Spolsky",
    company: "Fog Creek / Stack Overflow",
    initials: "JS",
    type: "Blog archive",
    line: "Software business, engineering management, and product quality.",
    works: "Start with The Joel Test and the Strategy Letters.",
    themes: ["management", "product-taste", "hiring"],
    url: "https://www.joelonsoftware.com/archives/"
  },
  {
    name: "Brian Chesky",
    company: "Airbnb",
    initials: "BC",
    type: "Letters",
    line: "Crisis communication with empathy; design-led founder mode.",
    works: "Start with the 2020 message to employees.",
    themes: ["crisis", "culture", "founder-mode"],
    url: "https://news.airbnb.com/a-message-from-co-founder-and-ceo-brian-chesky/"
  },
  {
    name: "Stewart Butterfield",
    company: "Slack",
    initials: "SB",
    type: "Internal memo",
    line: "We Don't Sell Saddles Here: sell the transformation, not the software.",
    works: "One memo. Read all of it.",
    themes: ["distribution", "product-taste", "strategy"],
    url: "https://medium.com/@stewart/we-dont-sell-saddles-here-4c59524d650d"
  },
  {
    name: "John C. Bogle",
    company: "Vanguard",
    initials: "JCB",
    type: "Speeches & papers",
    line: "Stewardship, low-cost indexing, and long-term compounding.",
    works: "Start with Enough and The Telltale Chart.",
    themes: ["capital-allocation", "long-termism", "risk"],
    url: "https://boglecenter.net/bogle-archive/"
  },
  {
    name: "Peter Thiel",
    company: "PayPal / Founders Fund",
    initials: "PT",
    type: "Course notes",
    line: "Contrarian strategy, monopoly, distribution, and power laws.",
    works: "Start with CS183: Competition Is for Losers.",
    themes: ["strategy", "markets", "distribution"],
    url: "https://blakemasters.tumblr.com/peter-thiels-cs183-startup"
  }
];

const COLLECTIONS = [
  {
    numeral: "I",
    name: "CEO Canon",
    line: "Long-term thinking, culture, communication, and capital — the letters that teach the job no one trains you for.",
    themes: ["Long-Termism", "Culture", "Strategy", "Crisis"]
  },
  {
    numeral: "II",
    name: "Investor Canon",
    line: "Buffett, Munger, Marks, Bogle, and Gurley on risk, cycles, and the price of being early.",
    themes: ["Capital Allocation", "Risk", "Markets"]
  },
  {
    numeral: "III",
    name: "Product Taste Canon",
    line: "Jobs, Bezos, Basecamp, and Slack on craft — and the discipline of saying no.",
    themes: ["Product Taste", "Customer Obsession", "Strategy"]
  },
  {
    numeral: "IV",
    name: "Culture & Talent Canon",
    line: "Netflix, Grove, and Horowitz on talent density, incentives, and how standards actually spread.",
    themes: ["Culture", "Hiring", "Incentives"]
  },
  {
    numeral: "V",
    name: "Startup Operator Canon",
    line: "Graham, Altman, Andreessen, and Thiel on the few things that matter before product-market fit.",
    themes: ["Founder Mode", "Distribution", "Markets"]
  },
  {
    numeral: "VI",
    name: "Crisis Communication Canon",
    line: "Chesky, Grove, and Buffett on saying hard things clearly — while keeping trust intact.",
    themes: ["Crisis", "Culture", "Long-Termism"]
  },
  {
    numeral: "VII",
    name: "Capital Allocation Canon",
    line: "Where the cash goes is the strategy. Buffett, Bogle, and Wilson on proving it.",
    themes: ["Capital Allocation", "Risk", "Long-Termism"]
  }
];
