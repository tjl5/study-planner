/*
  STUDY PLAN DATA — the only file that changes when the plan is updated.

  Rules for editing (see README.md):
  - Never change or reuse an existing `id`. Progress is saved against ids.
  - To drop a task, delete it (its old tick is ignored). To reword it, keep the id.
  - New tasks need new unique ids, e.g. "347-08-p4".
  - type: "learn" | "practice" | "review"
  - difficulty: "easy" | "medium" | "hard"
  - date: "YYYY-MM-DD" (Bahrain calendar day the task is planned for)
  - guess: true marks something not confirmed by the slides or spec.
  - Bump `version` and add a line to `changelog` on every update.
*/
window.PLAN = {
  version: 1,
  updated: "2026-12-07",
  timezone: "Asia/Bahrain",
  changelog: [
    "v1 (Dec 7): First plan. ITCS347 weighted to practice from Brute Force on; ITCS333 weighted to JS functions, events and PHP; ITCS316, ITCS396 and MKT261 use spaced recall rounds."
  ],

  courses: [
    /* ───────────────────────── ITCS316 ───────────────────────── */
    {
      id: "316",
      code: "ITCS316",
      name: "Human-Computer Interaction",
      exam: "2026-12-26T11:30:00+03:00",
      color: "#7c5cff",
      focus: "Retention is the weak spot. Learn once, then recall from a blank page twice. Lists (goals, heuristics, principles) get flashcards.",
      chapters: [
        { id: "316-01", title: "Ch 1 · What is Interaction Design?", difficulty: "medium", tasks: [
          { id: "316-01-l1", type: "learn", date: "2026-12-08", text: "Read slides: good vs poor design, birth of HCI, UX, usability goals and UX goals" },
          { id: "316-01-p1", type: "practice", date: "2026-12-08", text: "Flashcards: the 6 usability goals (effectiveness, efficiency, safety, utility, learnability, memorability) with their question for each" },
          { id: "316-01-p2", type: "practice", date: "2026-12-21", guess: true, text: "Learnability measures and other lists seen in past exams (fill in once past finals are uploaded)" },
          { id: "316-01-r1", type: "review", date: "2026-12-10", text: "Recall round 1: write every usability and UX goal from memory, then check" },
          { id: "316-01-r2", type: "review", date: "2026-12-17", text: "Recall round 2: explain design principles (visibility, feedback, constraints, consistency, affordance) with an example each" }
        ]},
        { id: "316-02", title: "Ch 2 · Conceptualizing Interaction", difficulty: "medium", tasks: [
          { id: "316-02-l1", type: "learn", date: "2026-12-10", text: "Read slides: conceptual models, interface metaphors, interaction types, paradigms/theories/models/frameworks" },
          { id: "316-02-p1", type: "practice", date: "2026-12-12", text: "Classify 10 everyday apps by interaction type (instructing, conversing, manipulating, exploring, responding)" },
          { id: "316-02-r1", type: "review", date: "2026-12-12", text: "Recall round 1: list the parts of a conceptual model and the interaction types" },
          { id: "316-02-r2", type: "review", date: "2026-12-18", text: "Recall round 2: blank-page summary of Ch 2" }
        ]},
        { id: "316-03", title: "Ch 3 · Cognitive Aspects", difficulty: "medium", tasks: [
          { id: "316-03-l1", type: "learn", date: "2026-12-12", text: "Read slides: cognitive processes (attention, perception, memory, learning, reading/speaking/listening, problem solving) and frameworks" },
          { id: "316-03-p1", type: "practice", date: "2026-12-14", text: "For each cognitive process, write one design implication from the slides" },
          { id: "316-03-r1", type: "review", date: "2026-12-14", text: "Recall round 1: cognitive processes and frameworks (mental models, gulfs, distributed/external/embodied cognition)" },
          { id: "316-03-r2", type: "review", date: "2026-12-20", text: "Recall round 2: blank-page summary of Ch 3" }
        ]},
        { id: "316-04", title: "Ch 4 · Social Interaction", difficulty: "easy", tasks: [
          { id: "316-04-l1", type: "learn", date: "2026-12-14", text: "Read slides: social interaction, collaboration and social media participation" },
          { id: "316-04-r1", type: "review", date: "2026-12-16", text: "Recall round 1: key concepts and types of social interaction" },
          { id: "316-04-r2", type: "review", date: "2026-12-21", text: "Recall round 2: blank-page summary of Ch 4" }
        ]},
        { id: "316-05", title: "Ch 5 · Emotional Interaction", difficulty: "easy", tasks: [
          { id: "316-05-l1", type: "learn", date: "2026-12-15", text: "Read slides: emotions and UX, Ortony and Norman models, expressive and friendly interfaces, persuasive tech, anthropomorphism" },
          { id: "316-05-r1", type: "review", date: "2026-12-17", text: "Recall round 1: Norman's visceral / behavioral / reflective levels with examples" },
          { id: "316-05-r2", type: "review", date: "2026-12-21", text: "Recall round 2: blank-page summary of Ch 5" }
        ]},
        { id: "316-06", title: "Ch 6 · Interfaces", difficulty: "medium", tasks: [
          { id: "316-06-l1", type: "learn", date: "2026-12-16", text: "Read slides: interface types and 'which interface?'" },
          { id: "316-06-p1", type: "practice", date: "2026-12-18", text: "Make a table: interface type, one example, one design concern" },
          { id: "316-06-r1", type: "review", date: "2026-12-18", text: "Recall round 1: list every interface type from memory" },
          { id: "316-06-r2", type: "review", date: "2026-12-22", text: "Recall round 2: blank-page summary of Ch 6" }
        ]},
        { id: "316-11", title: "Ch 11 · Design, Prototyping & Construction", difficulty: "medium", tasks: [
          { id: "316-11-l1", type: "learn", date: "2026-12-18", text: "Read slides: low vs high fidelity prototypes, conceptual vs concrete design, scenarios, construction" },
          { id: "316-11-p1", type: "practice", date: "2026-12-20", text: "Compare low- and high-fidelity prototyping: advantages and disadvantages table" },
          { id: "316-11-r1", type: "review", date: "2026-12-20", text: "Recall round 1: prototyping types and when to use each" },
          { id: "316-11-r2", type: "review", date: "2026-12-23", text: "Recall round 2: blank-page summary of Ch 11" }
        ]},
        { id: "316-15", title: "Ch 15 · Evaluation: Inspections, Analytics & Models", difficulty: "medium", tasks: [
          { id: "316-15-l1", type: "learn", date: "2026-12-19", text: "Read slides: heuristic evaluation, Nielsen's 10 heuristics, walkthroughs, analytics, models" },
          { id: "316-15-p1", type: "practice", date: "2026-12-22", text: "Do a quick heuristic evaluation of an app you use and name the heuristic for each problem" },
          { id: "316-15-r1", type: "review", date: "2026-12-21", text: "Recall round 1: write all 10 Nielsen heuristics in order" },
          { id: "316-15-r2", type: "review", date: "2026-12-23", text: "Recall round 2: heuristics plus the stages of a heuristic evaluation" }
        ]},
        { id: "316-vd", title: "Visual Design", difficulty: "easy", tasks: [
          { id: "316-vd-l1", type: "learn", date: "2026-12-09", text: "Read slides: typography, layout, space, images, color" },
          { id: "316-vd-r1", type: "review", date: "2026-12-16", text: "Recall round 1: visual design principles and terms" }
        ]},
        { id: "316-ex", title: "Exam prep", difficulty: "medium", tasks: [
          { id: "316-ex-p1", type: "practice", date: "2026-12-23", text: "Mock exam (ask Claude for one) under timed conditions" },
          { id: "316-ex-r1", type: "review", date: "2026-12-24", text: "Final recall sweep: Ch 1, 2, 3" },
          { id: "316-ex-r2", type: "review", date: "2026-12-24", text: "Final recall sweep: Ch 4, 5, 6" },
          { id: "316-ex-r3", type: "review", date: "2026-12-25", text: "Final recall sweep: Ch 11, 15, Visual Design" },
          { id: "316-ex-r4", type: "review", date: "2026-12-25", text: "Go through the cheat sheet and all flashcard lists once more" },
          { id: "316-ex-r5", type: "review", date: "2026-12-26", text: "Morning: 30-minute cheat sheet skim only" }
        ]}
      ]
    },

    /* ───────────────────────── ITCS333 ───────────────────────── */
    {
      id: "333",
      code: "ITCS333",
      name: "Internet Software Development",
      exam: "2026-12-27T08:30:00+03:00",
      color: "#2f7dff",
      focus: "Writing JS functions, events beyond click, and PHP are the weak spots, so they get the most practice. HTML/CSS is a light review. Ch 17 and 18 are optional and not examined.",
      chapters: [
        { id: "333-08", title: "Ch 8 · JavaScript 1: Language Fundamentals", difficulty: "hard", tasks: [
          { id: "333-08-l1", type: "learn", date: "2026-12-07", text: "Functions: declarations vs expressions vs arrow functions, parameters, return values, scope" },
          { id: "333-08-l2", type: "learn", date: "2026-12-08", text: "Arrays and objects, loops, and array methods (forEach, map, filter, find, reduce)" },
          { id: "333-08-p1", type: "practice", date: "2026-12-09", text: "Write 10 small functions from scratch (sum, max, reverse string, count vowels, filter evens...)" },
          { id: "333-08-p2", type: "practice", date: "2026-12-12", text: "Output-tracing drill: predict what 10 JS snippets print" },
          { id: "333-08-r1", type: "review", date: "2026-12-22", text: "Recall: syntax cheat sheet for functions, arrays, objects" }
        ]},
        { id: "333-09", title: "Ch 9 · JavaScript 2: DOM & Events", difficulty: "hard", tasks: [
          { id: "333-09-l1", type: "learn", date: "2026-12-09", text: "DOM: querySelector(All), createElement, appendChild, textContent vs innerHTML, classList, style" },
          { id: "333-09-l2", type: "learn", date: "2026-12-10", text: "Events beyond click: submit, input/change, keydown, mouseover, load/DOMContentLoaded, the event object, preventDefault, delegation" },
          { id: "333-09-p1", type: "practice", date: "2026-12-11", text: "Build a form with live validation (input + submit events)" },
          { id: "333-09-p2", type: "practice", date: "2026-12-13", text: "Build a mini to-do list: add, delete, toggle with event delegation" },
          { id: "333-09-r1", type: "review", date: "2026-12-23", text: "Recall: list every event type and DOM method from memory" }
        ]},
        { id: "333-10", title: "Ch 10 · JavaScript 3: Additional Features", difficulty: "hard", tasks: [
          { id: "333-10-l1", type: "learn", date: "2026-12-12", text: "Destructuring, spread, classes, modules, JSON, fetch, promises, async/await" },
          { id: "333-10-p1", type: "practice", date: "2026-12-14", text: "Fetch JSON from an API and render it into the page" },
          { id: "333-10-r1", type: "review", date: "2026-12-24", text: "Recall: async/await and fetch pattern written from memory" }
        ]},
        { id: "333-12", title: "Ch 12 · Server-Side Development 1: PHP", difficulty: "hard", tasks: [
          { id: "333-12-l1", type: "learn", date: "2026-12-13", text: "PHP basics: tags, echo, variables, strings and concatenation, arrays (indexed and associative), loops, functions" },
          { id: "333-12-l2", type: "learn", date: "2026-12-14", text: "$_GET, $_POST, isset, form handling, include/require" },
          { id: "333-12-p1", type: "practice", date: "2026-12-15", text: "Write 8 PHP snippets (loops over arrays, functions, string building)" },
          { id: "333-12-p2", type: "practice", date: "2026-12-16", text: "Build an HTML form that posts to a PHP page which validates and echoes the data" },
          { id: "333-12-p3", type: "practice", date: "2026-12-19", text: "PHP output-tracing questions (ask Claude for a set)" },
          { id: "333-12-r1", type: "review", date: "2026-12-24", text: "Recall: PHP syntax cheat sheet from memory" }
        ]},
        { id: "333-14", title: "Ch 14 · Working with Databases", difficulty: "hard", tasks: [
          { id: "333-14-l1", type: "learn", date: "2026-12-16", text: "SQL: SELECT/WHERE/ORDER BY, INSERT, UPDATE, DELETE, JOIN" },
          { id: "333-14-l2", type: "learn", date: "2026-12-17", text: "PDO: connect, prepared statements, bindValue, fetch; NoSQL basics" },
          { id: "333-14-p1", type: "practice", date: "2026-12-18", text: "Write PDO code to list, insert and search records safely" },
          { id: "333-14-r1", type: "review", date: "2026-12-25", text: "Recall: PDO steps in order, written from memory" }
        ]},
        { id: "333-15", title: "Ch 15 · Managing State", difficulty: "medium", tasks: [
          { id: "333-15-l1", type: "learn", date: "2026-12-17", text: "Query strings, hidden fields, cookies vs sessions, caching" },
          { id: "333-15-p1", type: "practice", date: "2026-12-18", text: "Write setcookie and session_start / $_SESSION code (login counter, cart)" },
          { id: "333-15-r1", type: "review", date: "2026-12-25", text: "Recall: cookies vs sessions comparison table" }
        ]},
        { id: "333-16", title: "Ch 16 · Security", difficulty: "medium", tasks: [
          { id: "333-16-l1", type: "learn", date: "2026-12-19", text: "Authentication, password hashing, HTTPS, SQL injection, XSS, CSRF, best practices" },
          { id: "333-16-r1", type: "review", date: "2026-12-25", text: "Recall: each threat with how to prevent it" }
        ]},
        { id: "333-02", title: "Ch 2 · How the Web Works", difficulty: "medium", tasks: [
          { id: "333-02-l1", type: "learn", date: "2026-12-15", text: "HTTP request/response, methods, status codes, DNS, URL parts, browsers and servers" },
          { id: "333-02-r1", type: "review", date: "2026-12-23", text: "Recall: status code families and the DNS lookup steps" }
        ]},
        { id: "333-01", title: "Ch 1 · Introduction to Web Development", difficulty: "easy", tasks: [
          { id: "333-01-l1", type: "learn", date: "2026-12-15", text: "Skim: internet history, client-server model, where code runs" },
          { id: "333-01-r1", type: "review", date: "2026-12-23", text: "Recall: key terms" }
        ]},
        { id: "333-03", title: "Ch 3 · HTML 1", difficulty: "easy", tasks: [
          { id: "333-03-r1", type: "review", date: "2026-12-21", text: "Skim: semantic elements and the mistakes you usually make" }
        ]},
        { id: "333-04", title: "Ch 4 · CSS 1: Selectors & Styling", difficulty: "easy", tasks: [
          { id: "333-04-p1", type: "practice", date: "2026-12-10", text: "Specificity and cascade quiz (ask Claude)" },
          { id: "333-04-r1", type: "review", date: "2026-12-21", text: "Skim: selectors, box model, units" }
        ]},
        { id: "333-05", title: "Ch 5 · HTML 2: Tables & Forms", difficulty: "easy", tasks: [
          { id: "333-05-r1", type: "review", date: "2026-12-07", text: "Skim: table markup, form controls, GET vs POST" }
        ]},
        { id: "333-07", title: "Ch 7 · CSS 2: Layout", difficulty: "medium", tasks: [
          { id: "333-07-p1", type: "practice", date: "2026-12-22", text: "Build a small page layout with flexbox and one with grid" },
          { id: "333-07-r1", type: "review", date: "2026-12-22", text: "Recall: positioning, flexbox and grid properties" }
        ]},
        { id: "333-ex", title: "Exam prep", difficulty: "medium", tasks: [
          { id: "333-ex-p1", type: "practice", date: "2026-12-20", text: "Mock exam 1 (JS + PHP heavy), timed" },
          { id: "333-ex-p2", type: "practice", date: "2026-12-24", text: "Mock exam 2 (full course), timed" },
          { id: "333-ex-r1", type: "review", date: "2026-12-26", text: "Evening after ITCS316: cheat sheet run-through and redo mock mistakes" }
        ]}
      ]
    },

    /* ───────────────────────── ITCS396 ───────────────────────── */
    {
      id: "396",
      code: "ITCS396",
      name: "Professional Issues & Ethics",
      exam: "2026-12-27T14:30:00+03:00",
      color: "#13a89e",
      focus: "Retention is the weak spot, reasoning is a strength. Learn, then recall twice, and practise case questions. Law names and numbers get flashcards.",
      chapters: [
        { id: "396-01", title: "Ch 1 · The Internet and Ethical Values", difficulty: "medium", tasks: [
          { id: "396-01-l1", type: "learn", date: "2026-12-09", text: "Read slides: ethics vs morals, ethical theories, Lessig's four constraints (law, norms, market, architecture)" },
          { id: "396-01-p1", type: "practice", date: "2026-12-11", text: "Analyse 3 short cases using utilitarianism, deontology and virtue ethics" },
          { id: "396-01-r1", type: "review", date: "2026-12-11", text: "Recall round 1: theories and four constraints from memory" },
          { id: "396-01-r2", type: "review", date: "2026-12-20", text: "Recall round 2: blank-page summary of Ch 1" }
        ]},
        { id: "396-02", title: "Ch 2 · Professionalism & Responsibility", difficulty: "medium", tasks: [
          { id: "396-02-l1", type: "learn", date: "2026-12-11", text: "Read slides: what a profession is, codes of conduct (ACM, IEEE), accountability, responsibility" },
          { id: "396-02-r1", type: "review", date: "2026-12-13", text: "Recall round 1: characteristics of a profession and code of ethics principles" },
          { id: "396-02-r2", type: "review", date: "2026-12-21", text: "Recall round 2: blank-page summary of Ch 2" }
        ]},
        { id: "396-03", title: "Ch 3 · Cybercrime & Cybercrime Laws", difficulty: "hard", tasks: [
          { id: "396-03-l1", type: "learn", date: "2026-12-13", text: "Read slides: categories of cybercrime, Bahrain IT crimes law and related laws" },
          { id: "396-03-p1", type: "practice", date: "2026-12-15", text: "Flashcards: law numbers and years (e.g. Law 60 of 2014, Law 16 of 2014, Law 2 of 2017) and what each covers" },
          { id: "396-03-r1", type: "review", date: "2026-12-15", text: "Recall round 1: cybercrime categories with examples" },
          { id: "396-03-r2", type: "review", date: "2026-12-22", text: "Recall round 2: blank-page summary of Ch 3" }
        ]},
        { id: "396-04", title: "Ch 4 · Privacy, Anonymity & Data Protection", difficulty: "medium", tasks: [
          { id: "396-04-l1", type: "learn", date: "2026-12-15", text: "Read slides: privacy concepts, anonymity, data protection" },
          { id: "396-04-r1", type: "review", date: "2026-12-17", text: "Recall round 1: privacy definitions and threats" },
          { id: "396-04-r2", type: "review", date: "2026-12-22", text: "Recall round 2: blank-page summary of Ch 4" }
        ]},
        { id: "396-05", title: "Ch 5 · Data Protection Laws", difficulty: "hard", tasks: [
          { id: "396-05-l1", type: "learn", date: "2026-12-17", text: "Read slides: GDPR principles and rights, Bahrain PDPL (Law 30 of 2018), Data Embassy Law (Law 56 of 2018)" },
          { id: "396-05-p1", type: "practice", date: "2026-12-19", text: "Flashcards: GDPR principles, data subject rights, PDPL key points" },
          { id: "396-05-r1", type: "review", date: "2026-12-19", text: "Recall round 1: GDPR vs PDPL comparison" },
          { id: "396-05-r2", type: "review", date: "2026-12-23", text: "Recall round 2: blank-page summary of Ch 5" }
        ]},
        { id: "396-06", title: "Ch 6 · Intellectual Property Rights", difficulty: "medium", tasks: [
          { id: "396-06-l1", type: "learn", date: "2026-12-18", text: "Read slides: copyright, patents, trademarks, trade secrets, fair use" },
          { id: "396-06-p1", type: "practice", date: "2026-12-20", text: "Case drill: decide which IP protection fits each scenario" },
          { id: "396-06-r1", type: "review", date: "2026-12-20", text: "Recall round 1: the 4 IP types with duration and examples" },
          { id: "396-06-r2", type: "review", date: "2026-12-23", text: "Recall round 2: blank-page summary of Ch 6" }
        ]},
        { id: "396-07", title: "Ch 7 · AI Ethics & Risks", difficulty: "medium", tasks: [
          { id: "396-07-l1", type: "learn", date: "2026-12-19", text: "Read slides: AI definitions, ethical issues, risks" },
          { id: "396-07-r1", type: "review", date: "2026-12-21", text: "Recall round 1: AI ethical principles and risks" },
          { id: "396-07-r2", type: "review", date: "2026-12-24", text: "Recall round 2: blank-page summary of Ch 7" }
        ]},
        { id: "396-08", title: "Ch 8 · AI Legislation & Policies", difficulty: "medium", tasks: [
          { id: "396-08-l1", type: "learn", date: "2026-12-20", text: "Read slides: EU AI Act and its risk levels (unacceptable, high, limited, minimal), other AI policies" },
          { id: "396-08-r1", type: "review", date: "2026-12-22", text: "Recall round 1: the 4 risk levels with an example each" },
          { id: "396-08-r2", type: "review", date: "2026-12-24", text: "Recall round 2: blank-page summary of Ch 8" }
        ]},
        { id: "396-ex", title: "Exam prep", difficulty: "medium", tasks: [
          { id: "396-ex-p1", type: "practice", date: "2026-12-24", text: "Mock exam (ask Claude), timed" },
          { id: "396-ex-r1", type: "review", date: "2026-12-25", text: "All law and regulation flashcards in one pass" },
          { id: "396-ex-r2", type: "review", date: "2026-12-26", text: "Evening after ITCS316: cheat sheet run-through" },
          { id: "396-ex-r3", type: "review", date: "2026-12-27", text: "Between ITCS333 and ITCS396: skim the cheat sheet only" }
        ]}
      ]
    },

    /* ───────────────────────── ITCS347 ───────────────────────── */
    {
      id: "347",
      code: "ITCS347",
      name: "Design & Analysis of Algorithms",
      exam: "2026-12-30T11:30:00+03:00",
      color: "#f08a24",
      focus: "Everything from Brute Force on needs many solved problems. Early practice keeps it warm before the Dec 27 to 29 push.",
      chapters: [
        { id: "347-03", title: "Ch 3 · Brute Force & Exhaustive Search", difficulty: "medium", tasks: [
          { id: "347-03-l1", type: "learn", date: "2026-12-08", text: "Re-read: selection sort, bubble sort, sequential search, string matching, closest pair, exhaustive search (TSP, knapsack, assignment)" },
          { id: "347-03-p1", type: "practice", date: "2026-12-10", text: "Trace selection and bubble sort on 3 arrays and count comparisons and swaps" },
          { id: "347-03-p2", type: "practice", date: "2026-12-12", text: "Brute-force string matching traces plus 2 exhaustive search problems" },
          { id: "347-03-r1", type: "review", date: "2026-12-28", text: "Review: efficiency of every brute-force algorithm" }
        ]},
        { id: "347-05", title: "Ch 5 · Divide & Conquer", difficulty: "hard", tasks: [
          { id: "347-05-l1", type: "learn", date: "2026-12-11", text: "Re-read: master theorem, merge sort, quicksort partitioning, binary search, exponentiation" },
          { id: "347-05-p1", type: "practice", date: "2026-12-13", text: "Trace merge sort and quicksort (partition steps) on 2 arrays each" },
          { id: "347-05-p2", type: "practice", date: "2026-12-14", text: "10 master theorem problems plus binary search traces" },
          { id: "347-05-p3", type: "practice", date: "2026-12-19", text: "Tutorial questions on Ch 5 again, without notes" },
          { id: "347-05-r1", type: "review", date: "2026-12-28", text: "Review: recurrences and best/worst cases of each D&C algorithm" }
        ]},
        { id: "347-06", title: "Ch 6 · Transform & Conquer (Heaps)", difficulty: "hard", tasks: [
          { id: "347-06-l1", type: "learn", date: "2026-12-16", text: "Learn: presorting, heap properties, insert, delete, bottom-up vs top-down build, heapsort" },
          { id: "347-06-p1", type: "practice", date: "2026-12-18", text: "Build heaps both ways for 2 arrays and do heapsort traces" },
          { id: "347-06-p2", type: "practice", date: "2026-12-28", text: "Heap insert and delete drills plus presorting problems" },
          { id: "347-06-r1", type: "review", date: "2026-12-29", text: "Review: heap operation complexities" }
        ]},
        { id: "347-09", title: "Ch 9 · Greedy Technique", difficulty: "hard", tasks: [
          { id: "347-09-l1", type: "learn", date: "2026-12-17", text: "Learn: Prim's and Kruskal's MST" },
          { id: "347-09-l2", type: "learn", date: "2026-12-27", text: "Evening after exams: Dijkstra's shortest paths" },
          { id: "347-09-p1", type: "practice", date: "2026-12-27", text: "Run Prim and Kruskal by hand on 2 graphs" },
          { id: "347-09-p2", type: "practice", date: "2026-12-28", text: "Run Dijkstra by hand on 3 graphs and show the table" },
          { id: "347-09-r1", type: "review", date: "2026-12-29", text: "Review: when greedy works, complexities of Prim, Kruskal, Dijkstra" }
        ]},
        { id: "347-08", title: "Ch 8 · Dynamic Programming", difficulty: "hard", tasks: [
          { id: "347-08-l1", type: "learn", date: "2026-12-19", text: "Learn: DP idea plus basic problems (coin row, change making, coin collecting)" },
          { id: "347-08-l2", type: "learn", date: "2026-12-28", text: "Learn: 0/1 knapsack table and memory functions" },
          { id: "347-08-p1", type: "practice", date: "2026-12-28", text: "Fill 3 DP tables for the basic problems" },
          { id: "347-08-p2", type: "practice", date: "2026-12-29", text: "Solve 3 knapsack instances, including item backtracking" },
          { id: "347-08-p3", type: "practice", date: "2026-12-29", guess: true, text: "Optional: Floyd's all-pairs shortest paths (only if it was covered in class)" },
          { id: "347-08-r1", type: "review", date: "2026-12-29", text: "Review: DP recurrences for each problem" }
        ]},
        { id: "347-02", title: "Ch 0–2 · Asymptotics & Analysis (midterm material)", difficulty: "easy", tasks: [
          { id: "347-02-r1", type: "review", date: "2026-12-27", text: "Skim: notations, limit rule, efficiency classes, summation formulas" },
          { id: "347-02-p1", type: "practice", date: "2026-12-28", text: "Warm-up: 5 recurrence relations and 2 non-recursive analyses" }
        ]},
        { id: "347-01", title: "Ch 1 · Intro to Design & Analysis", difficulty: "easy", tasks: [
          { id: "347-01-r1", type: "review", date: "2026-12-28", text: "Skim: problem-solving steps and important problem types" }
        ]},
        { id: "347-ex", title: "Exam prep", difficulty: "hard", tasks: [
          { id: "347-ex-p1", type: "practice", date: "2026-12-29", text: "Redo Tutorials 5, 6 and 7 without notes" },
          { id: "347-ex-p2", type: "practice", date: "2026-12-29", text: "Mock exam (ask Claude), timed" },
          { id: "347-ex-r1", type: "review", date: "2026-12-30", text: "Morning: formula and complexity sheet skim only" }
        ]}
      ]
    },

    /* ───────────────────────── MKT261 ───────────────────────── */
    {
      id: "261",
      code: "MKT261",
      name: "Marketing Management",
      exam: "2026-12-31T14:30:00+03:00",
      color: "#e2487d",
      focus: "Easy to understand, hard to retain. Read each chapter early and make a one-page summary, do one mid-way recall, then two recall rounds before the exam.",
      chapters: [
        { id: "261-01", title: "Ch 1 · Creating Customer Value & Engagement", difficulty: "easy", tasks: [
          { id: "261-01-l1", type: "learn", date: "2026-12-09", text: "Read and make a one-page summary: marketing process, 5 core concepts, marketing orientations" },
          { id: "261-01-r1", type: "review", date: "2026-12-30", text: "Recall round 1: blank-page summary" },
          { id: "261-01-r2", type: "review", date: "2026-12-31", text: "Recall round 2: lists only (5 orientations, core concepts)" }
        ]},
        { id: "261-03", title: "Ch 3 · Analyzing the Marketing Environment", difficulty: "easy", tasks: [
          { id: "261-03-l1", type: "learn", date: "2026-12-11", text: "Read and summarise: micro vs macro environment forces" },
          { id: "261-03-r1", type: "review", date: "2026-12-30", text: "Recall round 1: blank-page summary" },
          { id: "261-03-r2", type: "review", date: "2026-12-31", text: "Recall round 2: the actors and forces lists" }
        ]},
        { id: "261-07", title: "Ch 7 · Customer Value-Driven Strategy (STP)", difficulty: "medium", tasks: [
          { id: "261-07-l1", type: "learn", date: "2026-12-13", text: "Read and summarise: segmentation bases, targeting strategies, differentiation, positioning" },
          { id: "261-07-r1", type: "review", date: "2026-12-30", text: "Recall round 1: blank-page summary" },
          { id: "261-07-r2", type: "review", date: "2026-12-31", text: "Recall round 2: segmentation bases and targeting levels" }
        ]},
        { id: "261-08", title: "Ch 8 · Products, Services & Brands", difficulty: "medium", tasks: [
          { id: "261-08-l1", type: "learn", date: "2026-12-15", text: "Read and summarise: product levels and classes, product decisions, 4 service characteristics, branding" },
          { id: "261-08-r1", type: "review", date: "2026-12-30", text: "Recall round 1: blank-page summary" },
          { id: "261-08-r2", type: "review", date: "2026-12-31", text: "Recall round 2: classifications and service characteristics" }
        ]},
        { id: "261-09", title: "Ch 9 · New Products & the Product Life Cycle", difficulty: "medium", tasks: [
          { id: "261-09-l1", type: "learn", date: "2026-12-17", text: "Read and summarise: new product development steps, PLC stages and strategies" },
          { id: "261-09-r1", type: "review", date: "2026-12-30", text: "Recall round 1: blank-page summary" },
          { id: "261-09-r2", type: "review", date: "2026-12-31", text: "Recall round 2: NPD steps in order and PLC stages" }
        ]},
        { id: "261-10", title: "Ch 10 · Pricing", difficulty: "medium", tasks: [
          { id: "261-10-l1", type: "learn", date: "2026-12-19", text: "Read and summarise: pricing strategies and factors" },
          { id: "261-10-r1", type: "review", date: "2026-12-30", text: "Recall round 1: blank-page summary" },
          { id: "261-10-r2", type: "review", date: "2026-12-31", text: "Recall round 2: pricing strategies list" }
        ]},
        { id: "261-12", title: "Ch 12 · Marketing Channels", difficulty: "easy", tasks: [
          { id: "261-12-l1", type: "learn", date: "2026-12-10", text: "Read and summarise: channel functions, channel organisation, channel alternatives" },
          { id: "261-12-r1", type: "review", date: "2026-12-30", text: "Recall round 1: blank-page summary" },
          { id: "261-12-r2", type: "review", date: "2026-12-31", text: "Recall round 2: channel levels and system types" }
        ]},
        { id: "261-14", title: "Ch 14 · Integrated Marketing Communications", difficulty: "easy", tasks: [
          { id: "261-14-l1", type: "learn", date: "2026-12-08", text: "Read and summarise: promotion mix tools, IMC, communication process" },
          { id: "261-14-r1", type: "review", date: "2026-12-30", text: "Recall round 1: blank-page summary" },
          { id: "261-14-r2", type: "review", date: "2026-12-31", text: "Recall round 2: promotion mix tools" }
        ]},
        { id: "261-ex", title: "Exam prep", difficulty: "medium", tasks: [
          { id: "261-ex-r1", type: "review", date: "2026-12-22", text: "Mid-way recall: Ch 1, 3, 7, 8 from your summaries (20 minutes)" },
          { id: "261-ex-p1", type: "practice", date: "2026-12-30", text: "Mock exam (ask Claude), timed" },
          { id: "261-ex-r2", type: "review", date: "2026-12-31", text: "Morning: cheat sheet skim only" }
        ]}
      ]
    }
  ]
};
