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
  version: 3,
  updated: "2026-12-17",
  timezone: "Asia/Bahrain",
  changelog: [
    "v1 (Dec 7): First plan. ITCS347 weighted to practice from Brute Force on; ITCS333 weighted to JS functions, events and PHP; ITCS316, ITCS396 and MKT261 use spaced recall rounds.",
    "v2 (Dec 17): Rescheduled everything into Dec 17 to 31 since nothing was ticked yet. Each task shows a rough time. ITCS316, ITCS333 and ITCS396 are learned by Dec 24, ITCS347 gets Dec 27 evening to Dec 29, MKT261 gets Dec 28 to 31. 20 overlapping tasks were merged or dropped.",
    "v3 (Dec 17): ITCS316 Ch 1 learned with Claude and rated easy (2/5). History is not examined. The past-exam lists task now targets usability-goal measures, and the mock must include a measures question."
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
        { id: "316-01", title: "Ch 1 · What is Interaction Design?", difficulty: "easy", tasks: [
          { id: "316-01-l1", type: "learn", date: "2026-12-17", text: "Read slides: good vs poor design, UX, usability goals and UX goals (HCI history is not examined) · ~60 min" },
          { id: "316-01-p1", type: "practice", date: "2026-12-17", text: "Flashcards: the 6 usability goals with their question, the ID definition word for word, and the 17 desirable UX goals (weak group: engaging, challenging, motivating, cognitively stimulating, provocative) · ~15 min" },
          { id: "316-01-p2", type: "practice", date: "2026-12-21", text: "Past-exam style: measures for each usability goal (3+ measures each). Write the Vacation Planning 'Easy to learn' answer: measures, fulfilled or failed with examples, one question · ~25 min" },
          { id: "316-01-r1", type: "review", date: "2026-12-19", text: "Recall round 1: write every usability goal, all 17 desirable and 10 undesirable UX goals, and the ID definition from memory, then check · ~20 min" },
          { id: "316-01-r2", type: "review", date: "2026-12-22", text: "Recall round 2: explain design principles (visibility, feedback, constraints, consistency, affordance) with an example each · ~20 min" }
        ]},
        { id: "316-02", title: "Ch 2 · Conceptualizing Interaction", difficulty: "medium", tasks: [
          { id: "316-02-l1", type: "learn", date: "2026-12-18", text: "Read slides: conceptual models, interface metaphors, interaction types, paradigms/theories/models/frameworks · ~60 min" },
          { id: "316-02-r1", type: "review", date: "2026-12-20", text: "Recall round 1: parts of a conceptual model and the 5 interaction types, with an app example for each · ~15 min" },
          { id: "316-02-r2", type: "review", date: "2026-12-23", text: "Recall round 2: blank-page summary of Ch 2 · ~15 min" }
        ]},
        { id: "316-03", title: "Ch 3 · Cognitive Aspects", difficulty: "medium", tasks: [
          { id: "316-03-l1", type: "learn", date: "2026-12-19", text: "Read slides: cognitive processes (attention, perception, memory, learning, reading/speaking/listening, problem solving) and frameworks · ~75 min" },
          { id: "316-03-r1", type: "review", date: "2026-12-21", text: "Recall round 1: cognitive processes with one design implication each, and the frameworks (mental models, gulfs, distributed/external/embodied cognition) · ~20 min" },
          { id: "316-03-r2", type: "review", date: "2026-12-24", text: "Recall round 2: blank-page summary of Ch 3 · ~20 min" }
        ]},
        { id: "316-04", title: "Ch 4 · Social Interaction", difficulty: "easy", tasks: [
          { id: "316-04-l1", type: "learn", date: "2026-12-20", text: "Read slides: social interaction, collaboration and social media participation · ~40 min" },
          { id: "316-04-r1", type: "review", date: "2026-12-22", text: "Recall round 1: key concepts and types of social interaction · ~15 min" }
        ]},
        { id: "316-05", title: "Ch 5 · Emotional Interaction", difficulty: "easy", tasks: [
          { id: "316-05-l1", type: "learn", date: "2026-12-20", text: "Read slides: emotions and UX, Ortony and Norman models, expressive and friendly interfaces, persuasive tech, anthropomorphism · ~45 min" },
          { id: "316-05-r1", type: "review", date: "2026-12-22", text: "Recall round 1: Norman's visceral / behavioral / reflective levels with examples · ~15 min" }
        ]},
        { id: "316-06", title: "Ch 6 · Interfaces", difficulty: "medium", tasks: [
          { id: "316-06-l1", type: "learn", date: "2026-12-21", text: "Read slides: interface types and 'which interface?' · ~60 min" },
          { id: "316-06-r1", type: "review", date: "2026-12-23", text: "Recall round 1: list every interface type from memory with one example and one design concern each · ~15 min" },
          { id: "316-06-r2", type: "review", date: "2026-12-24", text: "Recall round 2: blank-page summary of Ch 6 · ~15 min" }
        ]},
        { id: "316-11", title: "Ch 11 · Design, Prototyping & Construction", difficulty: "medium", tasks: [
          { id: "316-11-l1", type: "learn", date: "2026-12-22", text: "Read slides: low vs high fidelity prototypes, conceptual vs concrete design, scenarios, construction · ~60 min" },
          { id: "316-11-p1", type: "practice", date: "2026-12-23", text: "Compare low- and high-fidelity prototyping: advantages and disadvantages table · ~25 min" },
          { id: "316-11-r1", type: "review", date: "2026-12-24", text: "Recall round 1: prototyping types and when to use each · ~15 min" },
          { id: "316-11-r2", type: "review", date: "2026-12-25", text: "Recall round 2: blank-page summary of Ch 11 · ~15 min" }
        ]},
        { id: "316-15", title: "Ch 15 · Evaluation: Inspections, Analytics & Models", difficulty: "medium", tasks: [
          { id: "316-15-l1", type: "learn", date: "2026-12-23", text: "Read slides: heuristic evaluation, Nielsen's 10 heuristics, walkthroughs, analytics, models · ~60 min" },
          { id: "316-15-p1", type: "practice", date: "2026-12-24", text: "Do a quick heuristic evaluation of an app you use and name the heuristic for each problem · ~30 min" },
          { id: "316-15-r1", type: "review", date: "2026-12-24", text: "Recall round 1: write all 10 Nielsen heuristics in order · ~15 min" },
          { id: "316-15-r2", type: "review", date: "2026-12-25", text: "Recall round 2: heuristics plus the stages of a heuristic evaluation · ~20 min" }
        ]},
        { id: "316-vd", title: "Visual Design", difficulty: "easy", tasks: [
          { id: "316-vd-l1", type: "learn", date: "2026-12-18", text: "Read slides: typography, layout, space, images, color · ~45 min" },
          { id: "316-vd-r1", type: "review", date: "2026-12-20", text: "Recall round 1: visual design principles and terms · ~15 min" }
        ]},
        { id: "316-ex", title: "Exam prep", difficulty: "medium", tasks: [
          { id: "316-ex-p1", type: "practice", date: "2026-12-25", text: "Mock exam (ask Claude for one, in the past paper's scenario format, including a usability-goal measures question) under timed conditions · ~120 min" },
          { id: "316-ex-r1", type: "review", date: "2026-12-25", text: "Final recall sweep: Ch 1, 2, 3 (goals, principles, conceptual models, cognition) plus the usability-goal flashcards · ~30 min" },
          { id: "316-ex-r2", type: "review", date: "2026-12-25", text: "Final recall sweep: Ch 4, 5, 6 (social, emotional, interface types) · ~30 min" },
          { id: "316-ex-r3", type: "review", date: "2026-12-25", text: "Final recall sweep: Ch 11, 15, Visual Design, then the cheat sheet and every flashcard list once · ~30 min" },
          { id: "316-ex-r5", type: "review", date: "2026-12-26", text: "Exam morning: cheat sheet and memorised lists skim only · ~30 min" }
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
          { id: "333-08-l1", type: "learn", date: "2026-12-17", text: "Functions: declarations vs expressions vs arrow functions, parameters, return values, scope · ~60 min" },
          { id: "333-08-l2", type: "learn", date: "2026-12-18", text: "Arrays and objects, loops, and array methods (forEach, map, filter, find, reduce) · ~75 min" },
          { id: "333-08-p1", type: "practice", date: "2026-12-18", text: "Write 10 small functions from scratch (sum, max, reverse string, count vowels, filter evens...) · ~90 min" },
          { id: "333-08-p2", type: "practice", date: "2026-12-21", text: "Output-tracing drill: predict what 10 JS snippets print · ~30 min" },
          { id: "333-08-r1", type: "review", date: "2026-12-26", text: "Recall: syntax cheat sheet for functions, arrays, objects · ~15 min" }
        ]},
        { id: "333-09", title: "Ch 9 · JavaScript 2: DOM & Events", difficulty: "hard", tasks: [
          { id: "333-09-l1", type: "learn", date: "2026-12-19", text: "DOM: querySelector(All), createElement, appendChild, textContent vs innerHTML, classList, style · ~60 min" },
          { id: "333-09-l2", type: "learn", date: "2026-12-19", text: "Events beyond click: submit, input/change, keydown, mouseover, load/DOMContentLoaded, the event object, preventDefault, delegation · ~75 min" },
          { id: "333-09-p1", type: "practice", date: "2026-12-20", text: "Build a form with live validation (input + submit events) · ~75 min" },
          { id: "333-09-p2", type: "practice", date: "2026-12-23", text: "Build a mini to-do list: add, delete, toggle with event delegation · ~60 min" },
          { id: "333-09-r1", type: "review", date: "2026-12-26", text: "Recall: list every event type and DOM method from memory · ~15 min" }
        ]},
        { id: "333-10", title: "Ch 10 · JavaScript 3: Additional Features", difficulty: "hard", tasks: [
          { id: "333-10-l1", type: "learn", date: "2026-12-23", text: "Destructuring, spread, classes, modules, JSON, fetch, promises, async/await. Write one fetch + render example yourself · ~60 min" },
          { id: "333-10-r1", type: "review", date: "2026-12-26", text: "Recall: async/await and fetch pattern written from memory · ~10 min" }
        ]},
        { id: "333-12", title: "Ch 12 · Server-Side Development 1: PHP", difficulty: "hard", tasks: [
          { id: "333-12-l1", type: "learn", date: "2026-12-20", text: "PHP basics: tags, echo, variables, strings and concatenation, arrays (indexed and associative), loops, functions · ~75 min" },
          { id: "333-12-l2", type: "learn", date: "2026-12-21", text: "$_GET, $_POST, isset, form handling, include/require · ~60 min" },
          { id: "333-12-p1", type: "practice", date: "2026-12-21", text: "Write 8 PHP snippets (loops over arrays, functions, string building) · ~75 min" },
          { id: "333-12-p2", type: "practice", date: "2026-12-22", text: "Build an HTML form that posts to a PHP page which validates and echoes the data · ~75 min" },
          { id: "333-12-p3", type: "practice", date: "2026-12-24", text: "PHP output-tracing questions (ask Claude for a set) · ~45 min" },
          { id: "333-12-r1", type: "review", date: "2026-12-26", text: "Recall: PHP syntax cheat sheet from memory · ~15 min" }
        ]},
        { id: "333-14", title: "Ch 14 · Working with Databases", difficulty: "hard", tasks: [
          { id: "333-14-l1", type: "learn", date: "2026-12-22", text: "SQL: SELECT/WHERE/ORDER BY, INSERT, UPDATE, DELETE, JOIN · ~60 min" },
          { id: "333-14-l2", type: "learn", date: "2026-12-23", text: "PDO: connect, prepared statements, bindValue, fetch; NoSQL basics · ~60 min" },
          { id: "333-14-p1", type: "practice", date: "2026-12-23", text: "Write PDO code to list, insert and search records safely · ~60 min" },
          { id: "333-14-r1", type: "review", date: "2026-12-26", text: "Recall: PDO steps in order, written from memory · ~10 min" }
        ]},
        { id: "333-15", title: "Ch 15 · Managing State", difficulty: "medium", tasks: [
          { id: "333-15-l1", type: "learn", date: "2026-12-24", text: "Query strings, hidden fields, cookies vs sessions, caching · ~45 min" },
          { id: "333-15-p1", type: "practice", date: "2026-12-24", text: "Write setcookie and session_start / $_SESSION code (login counter, cart) · ~45 min" },
          { id: "333-15-r1", type: "review", date: "2026-12-26", text: "Recall: cookies vs sessions comparison table · ~10 min" }
        ]},
        { id: "333-16", title: "Ch 16 · Security", difficulty: "medium", tasks: [
          { id: "333-16-l1", type: "learn", date: "2026-12-24", text: "Authentication, password hashing, HTTPS, SQL injection, XSS, CSRF, best practices · ~45 min" },
          { id: "333-16-r1", type: "review", date: "2026-12-26", text: "Recall: each threat with how to prevent it · ~10 min" }
        ]},
        { id: "333-02", title: "Ch 1 & 2 · Intro & How the Web Works", difficulty: "medium", tasks: [
          { id: "333-02-l1", type: "learn", date: "2026-12-22", text: "HTTP request/response, methods, status codes, DNS, URL parts, browsers and servers (skim Ch 1's client-server terms too) · ~45 min" },
          { id: "333-02-r1", type: "review", date: "2026-12-26", text: "Recall: status code families and the DNS lookup steps · ~10 min" }
        ]},
        { id: "333-03", title: "Ch 3 & 5 · HTML 1 & 2", difficulty: "easy", tasks: [
          { id: "333-03-r1", type: "review", date: "2026-12-26", text: "Skim HTML 1 and 2: semantic elements, tables, form controls, GET vs POST · ~10 min" }
        ]},
        { id: "333-04", title: "Ch 4 & 7 · CSS 1 & 2", difficulty: "easy", tasks: [
          { id: "333-04-r1", type: "review", date: "2026-12-26", text: "Skim CSS 1 and 2: selectors and specificity, box model, units, positioning, flexbox and grid · ~10 min" }
        ]},
        { id: "333-ex", title: "Exam prep", difficulty: "medium", tasks: [
          { id: "333-ex-p2", type: "practice", date: "2026-12-25", text: "Mock exam (full course, JS and PHP heavy), timed. Ask Claude for one · ~120 min" },
          { id: "333-ex-r1", type: "review", date: "2026-12-26", text: "Evening: cheat sheet run-through and redo every mock mistake · ~30 min" }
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
          { id: "396-01-l1", type: "learn", date: "2026-12-17", text: "Read slides: ethics vs morals, ethical theories, Lessig's four constraints (law, norms, market, architecture) · ~45 min" },
          { id: "396-01-r1", type: "review", date: "2026-12-18", text: "Recall round 1: theories and four constraints from memory · ~15 min" },
          { id: "396-01-r2", type: "review", date: "2026-12-24", text: "Recall round 2: blank-page summary of Ch 1 · ~10 min" }
        ]},
        { id: "396-02", title: "Ch 2 · Professionalism & Responsibility", difficulty: "medium", tasks: [
          { id: "396-02-l1", type: "learn", date: "2026-12-18", text: "Read slides: what a profession is, codes of conduct (ACM, IEEE), accountability, responsibility · ~45 min" },
          { id: "396-02-r1", type: "review", date: "2026-12-19", text: "Recall round 1: characteristics of a profession and code of ethics principles · ~15 min" },
          { id: "396-02-r2", type: "review", date: "2026-12-24", text: "Recall round 2: blank-page summary of Ch 2 · ~10 min" }
        ]},
        { id: "396-03", title: "Ch 3 · Cybercrime & Cybercrime Laws", difficulty: "hard", tasks: [
          { id: "396-03-l1", type: "learn", date: "2026-12-19", text: "Read slides: categories of cybercrime, Bahrain IT crimes law and related laws · ~60 min" },
          { id: "396-03-p1", type: "practice", date: "2026-12-20", text: "Flashcards: law numbers and years (e.g. Law 60 of 2014, Law 16 of 2014, Law 2 of 2017) and what each covers · ~30 min" },
          { id: "396-03-r1", type: "review", date: "2026-12-21", text: "Recall round 1: cybercrime categories with examples · ~15 min" },
          { id: "396-03-r2", type: "review", date: "2026-12-24", text: "Recall round 2: blank-page summary of Ch 3 · ~15 min" }
        ]},
        { id: "396-04", title: "Ch 4 · Privacy, Anonymity & Data Protection", difficulty: "medium", tasks: [
          { id: "396-04-l1", type: "learn", date: "2026-12-20", text: "Read slides: privacy concepts, anonymity, data protection · ~45 min" },
          { id: "396-04-r1", type: "review", date: "2026-12-22", text: "Recall round 1: privacy definitions and threats · ~15 min" },
          { id: "396-04-r2", type: "review", date: "2026-12-24", text: "Recall round 2: blank-page summary of Ch 4 · ~10 min" }
        ]},
        { id: "396-05", title: "Ch 5 · Data Protection Laws", difficulty: "hard", tasks: [
          { id: "396-05-l1", type: "learn", date: "2026-12-21", text: "Read slides: GDPR principles and rights, Bahrain PDPL (Law 30 of 2018), Data Embassy Law (Law 56 of 2018) · ~60 min" },
          { id: "396-05-p1", type: "practice", date: "2026-12-22", text: "Flashcards: GDPR principles, data subject rights, PDPL key points · ~30 min" },
          { id: "396-05-r1", type: "review", date: "2026-12-23", text: "Recall round 1: GDPR vs PDPL comparison · ~15 min" },
          { id: "396-05-r2", type: "review", date: "2026-12-25", text: "Recall round 2: blank-page summary of Ch 5 · ~15 min" }
        ]},
        { id: "396-06", title: "Ch 6 · Intellectual Property Rights", difficulty: "medium", tasks: [
          { id: "396-06-l1", type: "learn", date: "2026-12-22", text: "Read slides: copyright, patents, trademarks, trade secrets, fair use · ~60 min" },
          { id: "396-06-p1", type: "practice", date: "2026-12-24", text: "Case drill: decide which IP protection fits each scenario · ~25 min" },
          { id: "396-06-r1", type: "review", date: "2026-12-24", text: "Recall round 1: the 4 IP types with duration and examples · ~15 min" },
          { id: "396-06-r2", type: "review", date: "2026-12-25", text: "Recall round 2: blank-page summary of Ch 6 · ~10 min" }
        ]},
        { id: "396-07", title: "Ch 7 · AI Ethics & Risks", difficulty: "medium", tasks: [
          { id: "396-07-l1", type: "learn", date: "2026-12-23", text: "Read slides plus your Ch 7 quiz cram guide: AI definitions, ethical issues, risks · ~45 min" },
          { id: "396-07-r1", type: "review", date: "2026-12-25", text: "Recall round 1: AI ethical principles and risks · ~15 min" },
          { id: "396-07-r2", type: "review", date: "2026-12-26", text: "Recall round 2: blank-page summary of Ch 7 · ~10 min" }
        ]},
        { id: "396-08", title: "Ch 8 · AI Legislation & Policies", difficulty: "medium", tasks: [
          { id: "396-08-l1", type: "learn", date: "2026-12-24", text: "Read slides: EU AI Act and its risk levels (unacceptable, high, limited, minimal), other AI policies · ~45 min" },
          { id: "396-08-r1", type: "review", date: "2026-12-25", text: "Recall round 1: the 4 risk levels with an example each · ~15 min" },
          { id: "396-08-r2", type: "review", date: "2026-12-26", text: "Recall round 2: blank-page summary of Ch 8 · ~10 min" }
        ]},
        { id: "396-ex", title: "Exam prep", difficulty: "medium", tasks: [
          { id: "396-ex-p1", type: "practice", date: "2026-12-26", text: "Mock exam (ask Claude), timed · ~60 min" },
          { id: "396-ex-r1", type: "review", date: "2026-12-26", text: "All law and regulation flashcards in one pass · ~20 min" },
          { id: "396-ex-r2", type: "review", date: "2026-12-26", text: "Evening: cheat sheet run-through · ~20 min" },
          { id: "396-ex-r3", type: "review", date: "2026-12-27", text: "Between ITCS333 and ITCS396: skim the cheat sheet and law flashcards only · ~45 min" }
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
      focus: "Everything from Brute Force on needs many solved problems. All of it happens Dec 27 evening to Dec 29, so those two study days are full algorithm days.",
      chapters: [
        { id: "347-03", title: "Ch 3 · Brute Force & Exhaustive Search", difficulty: "medium", tasks: [
          { id: "347-03-l1", type: "learn", date: "2026-12-27", text: "Re-read: selection sort, bubble sort, sequential search, string matching, closest pair, exhaustive search (TSP, knapsack, assignment), with the efficiency of each · ~45 min" },
          { id: "347-03-p1", type: "practice", date: "2026-12-27", text: "Trace selection and bubble sort on 3 arrays and count comparisons and swaps · ~45 min" },
          { id: "347-03-p2", type: "practice", date: "2026-12-28", text: "Brute-force string matching traces plus 2 exhaustive search problems · ~45 min" }
        ]},
        { id: "347-05", title: "Ch 5 · Divide & Conquer", difficulty: "hard", tasks: [
          { id: "347-05-l1", type: "learn", date: "2026-12-28", text: "Re-read: master theorem, merge sort, quicksort partitioning, binary search, exponentiation · ~60 min" },
          { id: "347-05-p1", type: "practice", date: "2026-12-28", text: "Trace merge sort and quicksort (partition steps) on 2 arrays each · ~45 min" },
          { id: "347-05-p2", type: "practice", date: "2026-12-28", text: "10 master theorem problems plus binary search traces · ~60 min" },
          { id: "347-05-r1", type: "review", date: "2026-12-28", text: "Review: recurrences and best/worst cases of each D&C algorithm · ~15 min" }
        ]},
        { id: "347-06", title: "Ch 6 · Transform & Conquer (Heaps)", difficulty: "hard", tasks: [
          { id: "347-06-l1", type: "learn", date: "2026-12-28", text: "Learn: presorting, heap properties, insert, delete, bottom-up vs top-down build, heapsort · ~45 min" },
          { id: "347-06-p1", type: "practice", date: "2026-12-28", text: "Build heaps both ways for 2 arrays and do heapsort traces · ~45 min" },
          { id: "347-06-r1", type: "review", date: "2026-12-28", text: "Review: heap operation complexities · ~10 min" }
        ]},
        { id: "347-09", title: "Ch 9 · Greedy Technique", difficulty: "hard", tasks: [
          { id: "347-09-l1", type: "learn", date: "2026-12-28", text: "Learn: Prim's and Kruskal's MST · ~45 min" },
          { id: "347-09-l2", type: "learn", date: "2026-12-28", text: "Learn: Dijkstra's shortest paths · ~40 min" },
          { id: "347-09-p1", type: "practice", date: "2026-12-28", text: "Run Prim and Kruskal by hand on 2 graphs · ~45 min" },
          { id: "347-09-p2", type: "practice", date: "2026-12-29", text: "Run Dijkstra by hand on 3 graphs and show the table · ~45 min" },
          { id: "347-09-r1", type: "review", date: "2026-12-29", text: "Review: when greedy works, complexities of Prim, Kruskal, Dijkstra · ~10 min" }
        ]},
        { id: "347-08", title: "Ch 8 · Dynamic Programming", difficulty: "hard", tasks: [
          { id: "347-08-l1", type: "learn", date: "2026-12-29", text: "Learn: DP idea plus basic problems (coin row, change making, coin collecting) · ~60 min" },
          { id: "347-08-l2", type: "learn", date: "2026-12-29", text: "Learn: 0/1 knapsack table and memory functions · ~45 min" },
          { id: "347-08-p1", type: "practice", date: "2026-12-29", text: "Fill 3 DP tables for the basic problems · ~60 min" },
          { id: "347-08-p2", type: "practice", date: "2026-12-29", text: "Solve 3 knapsack instances, including item backtracking · ~60 min" },
          { id: "347-08-p3", type: "practice", date: "2026-12-29", guess: true, text: "Optional: Floyd's all-pairs shortest paths (only if it was covered in class) · ~30 min" },
          { id: "347-08-r1", type: "review", date: "2026-12-29", text: "Review: DP recurrences for each problem · ~10 min" }
        ]},
        { id: "347-02", title: "Ch 0–2 · Asymptotics & Analysis (midterm material)", difficulty: "easy", tasks: [
          { id: "347-02-r1", type: "review", date: "2026-12-27", text: "Evening after exams (go easy): skim notations, limit rule, efficiency classes, summation formulas · ~30 min" },
          { id: "347-02-p1", type: "practice", date: "2026-12-27", text: "Warm-up: 5 recurrence relations and 2 non-recursive analyses · ~45 min" }
        ]},
        { id: "347-ex", title: "Exam prep", difficulty: "hard", tasks: [
          { id: "347-ex-p1", type: "practice", date: "2026-12-29", text: "Redo Tutorials 5, 6 and 7 without notes, then check · ~75 min" },
          { id: "347-ex-p2", type: "practice", date: "2026-12-29", text: "Mock exam (ask Claude), timed · ~90 min" },
          { id: "347-ex-r1", type: "review", date: "2026-12-30", text: "Exam morning: formula and complexity sheet skim only · ~30 min" }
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
      focus: "Easy to understand, hard to retain. Ch 1 is read on Dec 28, the rest on the afternoon of Dec 30 after ITCS347. Each chapter gets a one-page summary, a blank-page recall the same evening, and a lists-only recall on exam morning.",
      chapters: [
        { id: "261-01", title: "Ch 1 · Creating Customer Value & Engagement", difficulty: "easy", tasks: [
          { id: "261-01-l1", type: "learn", date: "2026-12-28", text: "Evening break from algorithms: read and make a one-page summary of the marketing process, 5 core concepts, marketing orientations · ~40 min" },
          { id: "261-01-r1", type: "review", date: "2026-12-30", text: "Recall round 1: blank-page summary of Ch 1 · ~10 min" },
          { id: "261-01-r2", type: "review", date: "2026-12-31", text: "Recall round 2: lists only (5 orientations, core concepts) · ~10 min" }
        ]},
        { id: "261-03", title: "Ch 3 · Analyzing the Marketing Environment", difficulty: "easy", tasks: [
          { id: "261-03-l1", type: "learn", date: "2026-12-30", text: "Read and summarise: micro vs macro environment forces · ~40 min" },
          { id: "261-03-r1", type: "review", date: "2026-12-30", text: "Recall round 1: blank-page summary · ~10 min" },
          { id: "261-03-r2", type: "review", date: "2026-12-31", text: "Recall round 2: the actors and forces lists · ~10 min" }
        ]},
        { id: "261-07", title: "Ch 7 · Customer Value-Driven Strategy (STP)", difficulty: "medium", tasks: [
          { id: "261-07-l1", type: "learn", date: "2026-12-30", text: "Read and summarise: segmentation bases, targeting strategies, differentiation, positioning · ~50 min" },
          { id: "261-07-r1", type: "review", date: "2026-12-30", text: "Recall round 1: blank-page summary · ~10 min" },
          { id: "261-07-r2", type: "review", date: "2026-12-31", text: "Recall round 2: segmentation bases and targeting levels · ~10 min" }
        ]},
        { id: "261-08", title: "Ch 8 · Products, Services & Brands", difficulty: "medium", tasks: [
          { id: "261-08-l1", type: "learn", date: "2026-12-30", text: "Read and summarise: product levels and classes, product decisions, 4 service characteristics, branding · ~50 min" },
          { id: "261-08-r1", type: "review", date: "2026-12-30", text: "Recall round 1: blank-page summary · ~10 min" },
          { id: "261-08-r2", type: "review", date: "2026-12-31", text: "Recall round 2: classifications and service characteristics · ~10 min" }
        ]},
        { id: "261-09", title: "Ch 9 · New Products & the Product Life Cycle", difficulty: "medium", tasks: [
          { id: "261-09-l1", type: "learn", date: "2026-12-30", text: "Read and summarise: new product development steps, PLC stages and strategies · ~45 min" },
          { id: "261-09-r1", type: "review", date: "2026-12-30", text: "Recall round 1: blank-page summary · ~10 min" },
          { id: "261-09-r2", type: "review", date: "2026-12-31", text: "Recall round 2: NPD steps in order and PLC stages · ~10 min" }
        ]},
        { id: "261-10", title: "Ch 10 · Pricing", difficulty: "medium", tasks: [
          { id: "261-10-l1", type: "learn", date: "2026-12-30", text: "Read and summarise: pricing strategies and factors · ~45 min" },
          { id: "261-10-r1", type: "review", date: "2026-12-30", text: "Recall round 1: blank-page summary · ~10 min" },
          { id: "261-10-r2", type: "review", date: "2026-12-31", text: "Recall round 2: pricing strategies list · ~10 min" }
        ]},
        { id: "261-12", title: "Ch 12 · Marketing Channels", difficulty: "easy", tasks: [
          { id: "261-12-l1", type: "learn", date: "2026-12-30", text: "Read and summarise: channel functions, channel organisation, channel alternatives · ~40 min" },
          { id: "261-12-r1", type: "review", date: "2026-12-30", text: "Recall round 1: blank-page summary · ~10 min" },
          { id: "261-12-r2", type: "review", date: "2026-12-31", text: "Recall round 2: channel levels and system types · ~10 min" }
        ]},
        { id: "261-14", title: "Ch 14 · Integrated Marketing Communications", difficulty: "easy", tasks: [
          { id: "261-14-l1", type: "learn", date: "2026-12-30", text: "Read and summarise: promotion mix tools, IMC, communication process · ~40 min" },
          { id: "261-14-r1", type: "review", date: "2026-12-30", text: "Recall round 1: blank-page summary of Ch 14 · ~10 min" },
          { id: "261-14-r2", type: "review", date: "2026-12-31", text: "Recall round 2: promotion mix tools · ~10 min" }
        ]},
        { id: "261-ex", title: "Exam prep", difficulty: "medium", tasks: [
          { id: "261-ex-p1", type: "practice", date: "2026-12-31", text: "Morning: short mock exam (ask Claude), timed · ~60 min" },
          { id: "261-ex-r2", type: "review", date: "2026-12-31", text: "Final 20 minutes before leaving: cheat sheet skim only · ~20 min" }
        ]}
      ]
    }
  ]
};
