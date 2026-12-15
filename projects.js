// projects.js: edit this file to add or change your portfolio work!
//
// each folder (projects + hardware) is a list of "files". every file opens a case study.
// text goes inside "double quotes", so apostrophes like didn't are fine.
// (to use a double quote inside the text, write \" instead)
//
// fields:
//   id             unique slug, no spaces
//   title          project name
//   file           the fake filename shown in the folder (e.g. "bloom.fig")
//   summary        one-liner shown on the card and at the top of the case study
//   status         "completed" or "in progress" (in progress gets a pulsing yellow dot)
//   award          optional, shows a 🏆 ribbon
//   cover          path to an image, or "" to use the colour + emoji
//   coverPosition  which part of the cover to keep when it's cropped, e.g. "top" or "30% 78%"
//   color          background colour behind the cover / emoji
//   emoji          little icon on the card when there's no cover
//   meta           { any label: "value" } shown as a little info grid, in the order you write them
//   figma          a figma prototype link (figma.com/proto/...), embedded in the window ("" to hide)
//   demo           optional: a working web build shown inside a phone mockup you can tap, scroll and drag
//                  { src: "demos/<id>/",              the built app (see tools/shared-pet-demo/build.sh)
//                    title, intro, note,              iframe title, text above and below the task list
//                    storagePrefix: "...",            localStorage prefix the app uses ("restart demo" clears it)
//                    tasks: [{ text, done }] }        little to-do list that ticks itself off. done can be
//                                                     { key: "name" } or { key: ["a", "b"] } (a saved value is set),
//                                                     { key, field } (a field of a saved object is set) or
//                                                     { text: "..." } (that text is on the phone screen)
//   links          [{ label, url }] extra buttons (figma, github, video, etc.)
//   sections       [{ heading, body, images: [{ src, caption }], stack }] the case study
//                  body can include simple html (<b>, <a>, <br>, <ul><li>)
//                  stack: true shows the images one under another (good for wide images)
//   gallery        ["img/...", { src: "img/...", caption: "..." }] extra images at the end
//
// images live in img/projects/<project-id>/ (export ~1600px wide as .webp with squoosh.app)

window.PORTFOLIO = {
  projects: [
    {
      id: "shared-pet",
      title: "shared virtual pet",
      file: "shared-pet.app",
      summary: "a wellbeing app where a small group of friends look after one virtual pet by logging meals and workouts. i took it from figma drafts through two rounds of usability testing to a working react native app, which you can try below.",
      status: "completed",
      cover: "img/projects/shared-pet/cover.webp",
      color: "#DFEEFF",
      emoji: "🐱",
      meta: {
        role: "ui/ux designer & developer",
        context: "COMP4511 · ui design & construction",
        team: "solo project",
        tools: "figma, procreate, react native, expo",
      },
      figma: "", // paste the hi-fi figma prototype link here to embed it
      demo: {
        src: "demos/shared-pet/",
        title: "shared virtual pet beta app, running in the browser",
        intro: "this is the real react native beta, running in your browser. tap, scroll and drag like you would on a phone.",
        storagePrefix: "beta-demo:",
        tasks: [
          { text: "name your group, then tap play!", done: { key: "groupName" } },
          { text: "adopt the cat and give it a name", done: { key: "petName" } },
          { text: "tap + and log a meal or workout", done: { key: "activityLog", field: "entries" } },
          { text: "tap use food, then drag the fish onto your pet", done: { key: "activityLog", field: "fishEaten" } },
          { text: "nudge a friend who hasn't fed it yet", done: { text: "You nudged" } },
          { text: "flip a setting in your profile", done: { key: ["awayMode", "reminders", "muteNudges"] } },
        ],
        note: "there's no backend, so friends, chat and the live feed are placeholders. your progress saves in this browser.",
      },
      links: [],
      sections: [
        {
          heading: "the problem",
          body: "people want to eat well and stay active, but habits slip when life gets busy. in my pre-test survey of 10 people, habit consistency during busy periods averaged 2.4/5, and the top reasons for dropping health apps were being too busy and logging being tedious (4 of 10 each). our group research also found people disliked public feeds and leaderboards.",
        },
        {
          heading: "the idea",
          body: "a private group of up to four friends adopts one virtual pet together. logging a meal or workout (no calorie counting) earns a fish, which you drag onto the pet to feed it. a full bowl keeps the group streak going, and you can nudge friends who haven't fed it yet. the pet never dies, it just gets very sad if it's left alone :(",
        },
        {
          heading: "mapping it out in figma",
          stack: true,
          body: "i started with an information architecture diagram and user flows for the core journeys. my tutor said the first drafts were too linear, so i split and simplified them before drawing any screens.",
          images: [
            { src: "img/projects/shared-pet/ia-diagram.webp", caption: "information architecture" },
            { src: "img/projects/shared-pet/user-flows.webp", caption: "user flows: the daily log-and-feed loop (top) and nudging a group member (bottom)" },
          ],
        },
        {
          heading: "paper prototype",
          body: "i drew 10 lo-fi screens on procreate iphone templates, in the same order as the user flow. food and exercise started as separate screens, but i merged them into one so logging stays quick.<br><br>with 5 testers, the home page caused 8 of the 11 errors and only 3 of 5 could explain it. the five icon-only buttons were read in different ways (two people thought the smiley and the house went to the same place), and identical avatars meant nobody could tell who had fed the pet.",
          images: [{ src: "img/projects/shared-pet/paper-prototypes.webp", caption: "lo-fi screens drawn in procreate" }],
        },
        {
          heading: "hi-fi prototype in figma",
          body: "for the hi-fi i chose a soft blue and green palette and drew the pet, bowl and fish in procreate. the cat's face changes as it's fed. fixes from the lo-fi round:<ul><li>the nav bar went from five buttons to three, with one \"+\" for logging</li><li>pet status bars and a mood face in the pet room</li><li>each friend got their own colour, with a dot showing who had fed</li><li>the \"+1 food earned\" popup now links straight to the pet room</li><li>a wardrobe icon replaced the hamburger menu for decorations</li></ul>",
          images: [
            { src: "img/projects/shared-pet/procreate-assets.webp", caption: "pet, bowl and fish drawn in procreate" },
            { src: "img/projects/shared-pet/figma-canvas.webp", caption: "hi-fi frames in figma" },
          ],
        },
        {
          heading: "testing the hi-fi",
          body: "8 testers ran 7 tasks and completed all 56. on the 4 tasks shared with the lo-fi round, errors per tester dropped from 2.2 to 0.75 and completion went from 80% to 100%. what still tripped people up: icon-only buttons, coloured dots that looked like online status, a drag hint they couldn't close, and no first-time guidance.",
        },
        {
          heading: "how the drafts changed",
          stack: true,
          body: "each round of testing fed into the next draft. here are a few screens going from paper to figma to the coded beta.",
          images: [
            { src: "img/projects/shared-pet/home-evolution.webp", caption: "home: paper → hi-fi → beta. the egg became the cat, and the live feed got timestamps" },
            { src: "img/projects/shared-pet/nav-evolution.webp", caption: "nav bar: five icon-only buttons → three, with + to log → the pet home became a house with a heart" },
            { src: "img/projects/shared-pet/group-evolution.webp", caption: "fed status: identical avatars → colours with green and yellow dots, which testers read as online status → a tick for fed and a ! for not fed, so it doesn't rely on colour" },
            { src: "img/projects/shared-pet/petroom-evolution.webp", caption: "pet room: hi-fi → beta. the cat looks surprised while a fish hovers over it, and the bars fill from red to green" },
            { src: "img/projects/shared-pet/popup-contrast.webp", caption: "green text on pale blue failed contrast checks, so it was darkened to meet wcag aa" },
          ],
        },
        {
          heading: "building the beta",
          stack: true,
          body: "i built the beta in react native with expo and expo router. the pet room was the hardest part: drag-to-feed uses PanResponder, and the bowl, mood and status bars are all worked out from the saved log so they never get out of sync. logs, the streak and a daily reset are stored on the device with expo-sqlite, and voiceover users, who can't drag, can double tap to feed instead.<br><br>after speed demos with four classmates, i added:<ul><li>one-time tutorial popups from kiki the bunny</li><li>ticks and alerts for fed status</li><li>a closable feeding hint and a \"fish in bowl\" label</li><li>timestamps on the live feed</li><li>bigger touch targets and wcag aa text contrast</li></ul>",
          images: [
            { src: "img/projects/shared-pet/tutorial-popups.webp", caption: "onboarding popups from kiki, the app's mascot" },
            { src: "img/projects/shared-pet/beta-screens.webp", caption: "the finished beta: onboarding, logging, nudging and settings" },
          ],
        },
        {
          heading: "reflection",
          body: "testing a mobile design on a laptop hid layout and touch problems that people noticed straight away on a phone, so next time i'll test prototypes on a phone from the start. since 5 of 7 testers said the feature set was enough, i spent the beta polishing the core log-and-feed loop instead of adding more.",
        },
      ],
      gallery: [],
    },
    {
      id: "student-hub",
      title: "integrated student hub",
      file: "student-hub.fig",
      summary: "one centralised platform for uni life. course planning, enrolment, automatic timetables, campus navigation and study-room booking, shaped by user research, usability testing and accessibility checks.",
      status: "completed",
      cover: "img/projects/student-hub/cover.webp",
      coverPosition: "top",
      color: "#FFF1C9",
      emoji: "🎓",
      meta: {
        role: "ui/ux designer",
        context: "COMP3511 · human-computer interaction",
        team: "5 designers",
        tools: "figma",
      },
      figma: "", // paste the figma prototype link here to embed it
      links: [],
      sections: [
        {
          heading: "the problem",
          body: "students juggle separate systems for the handbook, enrolment, timetabling, campus maps and room booking. the constant switching wastes time and leads to enrolment and navigation mistakes.",
        },
        {
          heading: "who we designed for",
          body: "<b>mary</b>, a final-year student worried a missing requirement will delay her graduation, and <b>hangjun</b>, a postgrad who wants a clash-free timetable with short gaps. their needs shaped three focus areas: <b>academic confidence</b>, <b>schedule efficiency</b> and <b>campus support</b>.",
          images: [{ src: "img/projects/student-hub/requirements.webp", caption: "each user problem mapped to a design response" }],
        },
        {
          heading: "research",
          body: "a survey of 13 students confirmed that scattered systems were their biggest frustration. they wanted graduation progress tracking, automatic clash-free timetables, and walking routes that show nearby study spaces.",
          images: [{ src: "img/projects/student-hub/questionnaire.webp", caption: "pre-test survey findings" }],
        },
        {
          heading: "ai prototype vs our first prototype",
          body: "we compared an ai-generated prototype with our own first design. the ai version looked cleaner but invented features and gave no feedback after actions. ours was more realistic and accessible, but denser. the final design combined the strengths of both.",
          images: [{ src: "img/projects/student-hub/first-prototype.webp", caption: "our first prototype" }],
        },
        {
          heading: "testing & iteration",
          body: "usability testing with 7 students showed generating a timetable was the hardest task. we logged each issue against usability heuristics and fixed it:<ul><li><b>campus map:</b> clearer route paths and an obvious accessible-routes toggle</li><li><b>class registration:</b> a working clash filter and a \"my timetable\" view</li><li><b>enrolment:</b> clearer status wording (\"not met\") and better contrast</li></ul>",
          images: [
            { src: "img/projects/student-hub/map-solution.webp", caption: "campus map" },
            { src: "img/projects/student-hub/timetable-solution.webp", caption: "class registration" },
            { src: "img/projects/student-hub/enrolment-solution.webp", caption: "enrolment" },
          ],
        },
        {
          heading: "home page redesign",
          body: "two icons looked too alike, so users had to rely on memory. we added text labels and turned the home page into an at-a-glance view of the timetable, degree progress and alerts.",
          images: [{ src: "img/projects/student-hub/home-redesign.webp", caption: "labelled navigation and an overview dashboard" }],
        },
        {
          heading: "designing for accessibility",
          body: "we designed for screen-magnifier, screen-reader and colour-blind users, tested against wcag 2.2. colour never carries meaning on its own: a failed prerequisite shows a status label, an icon, the missing course and how to fix it. contrast testing also caught clash colours that become invisible with colour blindness, which we flagged for the next iteration.",
          images: [
            { src: "img/projects/student-hub/four-signals.webp", caption: "four signals, not one colour" },
            { src: "img/projects/student-hub/colour-testing.webp", caption: "colour-blindness testing" },
          ],
        },
        {
          heading: "reflection",
          body: "taking a prototype through a full user-centred design process taught me to turn test feedback into concrete fixes, and to design for accessibility from the start.",
        },
      ],
      gallery: [],
    },
    {
      id: "tangles",
      title: "tangles",
      file: "tangles.fig",
      summary: "a team-formation platform for devsoc's training program, helping trainees and leads get to know each other and form teams that work well together.",
      status: "in progress",
      cover: "img/projects/tangles/lofi-preferences.webp",
      color: "#DDE8CC",
      emoji: "🧶",
      meta: {
        role: "UI/UX designer & developer",
        context: "devsoc training program",
        team: "unsw devsoc project cycle",
        stack: "react, typescript, tanstack, rust, postgresql",
      },
      figma: "",
      links: [],
      sections: [
        {
          heading: "the problem",
          body: "each term, dozens of trainees and leads are sorted into teams before they know each other. directors rely on forms and vague answers, so team formation is slow and manual.",
        },
        {
          heading: "the solution",
          body: "tangles brings it into one platform. members sign up, build a profile with their goals and interests, and are added to the devsoc discord with the right roles automatically.",
          images: [{ src: "img/projects/tangles/sign-up.webp", caption: "sign-up and profiling flow" }],
        },
        {
          heading: "getting to know your cohort",
          body: "members can browse and filter everyone in their cohort, then rank who they'd like to work with.",
          images: [
            { src: "img/projects/tangles/lofi-members.webp", caption: "browsing the cohort" },
            { src: "img/projects/tangles/lofi-preferences.webp", caption: "ranking preferences" },
          ],
        },
        {
          heading: "matching in two rounds",
          body: "leads are paired up first, then trainees are matched to lead pairs. each team gets a team page and its own discord channel.",
          images: [
            { src: "img/projects/tangles/phase-1.webp", caption: "round 1: leads" },
            { src: "img/projects/tangles/phase-2.webp", caption: "round 2: trainees" },
          ],
        },
        {
          heading: "the directors' cut",
          body: "directors keep the final say. they can swap members between teams, manage the cohort, and choose when each round opens and when results are released.",
          images: [{ src: "img/projects/tangles/directors-cut.webp", caption: "moving a trainee between teams" }],
        },
        {
          heading: "where it's at",
          body: "the lo-fi wireframes are done and we're now building it. hi-fi designs coming soon ✦",
          images: [
            { src: "img/projects/tangles/lofi-my-team.webp", caption: "my team" },
            { src: "img/projects/tangles/lofi-no-team.webp", caption: "empty state before teams are released" },
          ],
        },
      ],
      gallery: [],
    },
  ],

  hardware: [
    {
      id: "glowy",
      title: "glowy",
      file: "glowy.proto",
      summary: "a friendly door-handle sanitiser that uses uv rays and a reactive scanner to reduce the spread of bacteria.",
      status: "completed",
      award: "best design award · buildathon 2025",
      cover: "img/projects/glowy/showcase.webp",
      coverPosition: "30% 78%", // focus the crop on the device
      color: "#EDE3FF",
      emoji: "🐱",
      meta: {
        event: "UNSW Founders × RAMSoc × CSESoc buildathon 2025",
        award: "🏆 best design award",
        tools: "arduino uno, esp32, CAD, bambu studio",
        built: "hardware + code prototype",
      },
      figma: "",
      links: [],
      sections: [
        {
          heading: "the brief",
          body: "design an innovative solution for the UN sustainable development goals (SDG), built as a working hardware and code prototype from the components provided.",
        },
        {
          heading: "meet glowy ^^",
          body: "door handles are touched by everyone, all day. glowy sits on the handle and removes bacteria with uv rays and a reactive scanner, and its pixel cat face makes hygiene tech feel friendly.",
          images: [{ src: "img/projects/glowy/showcase.webp", caption: "glowy at the buildathon showcase" }],
        },
        {
          heading: "how we built it",
          body: "we prototyped the electronics with an <b>arduino uno</b> and <b>esp32</b>, modelled the enclosure in <b>CAD</b>, and prepared it for 3D printing in <b>bambu studio</b>.",
        },
        {
          heading: "outcome",
          body: "glowy supports the SDGs for better health, hygiene and sanitisation in shared spaces, and our team won the <b>best design award</b> 🏆",
        },
      ],
      gallery: [],
    },
  ],
};
