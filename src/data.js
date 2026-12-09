export const DATA = {
  nav: [
    ['home', 'Home'], ['about', 'About'], ['events', 'Events'], ['gallery', 'Student spotlight'], ['tour', 'Campus tour'],
    ['podcast', 'On Air'], ['resources', 'Resources'], ['contact', 'Contact'],
  ],
  // Events and calendar dates come from the society's Luma calendar only (lib/luma.js fills these at startup
  // from src/luma-events.json). The old hand-written cards are kept in archive/hand-written-events.js.
  // Past events that were never on Luma are listed here by hand (upcoming events still come from Luma only).
  events: [
    { id: 'collage', term: 'F26', theme: 'sunset', eyebrow: 'Lunch plans?', title: 'Collage & Cider', blurb: 'Snacks, apple cider and collage making between classes. No art skills needed, just come hang out.', when: 'Wednesday Oct 7\n12:00PM - 1:00PM', where: 'Stratford Foyer Room', post: 'https://www.instagram.com/gbdasoc/p/DeK6cISui6i/' },
    // From the Oct 29 2026 announcement and Nov 13 recap posts on @gbdasoc.
    { id: 'paint-sip', term: 'F26', theme: 'violet', eyebrow: 'Our first ever', title: 'Paint & Sip', blurb: 'Paint your own canvas with non-alcoholic drinks and good company.', when: 'Thursday Nov 5\n6:30PM - 9:30PM', where: 'STC 0010', post: 'https://www.instagram.com/gbdasoc/p/DfsfYNpmPlB/' },
    { id: 'exchange', term: 'F26', theme: 'sky', eyebrow: 'Thinking about exchange?', title: 'Exchange Panel', blurb: 'Upper-year students share what exchange and study abroad were really like.', when: 'Friday Oct 23\n12:00PM - 1:00PM', where: 'Online on Teams', post: 'https://www.instagram.com/gbdasoc/p/Det0B0rkQug/' },
  ],
  calendar: [
    { date: '2026-10-07', id: 'collage', time: '12:00PM - 1:00PM' },
    { date: '2026-10-23', id: 'exchange', time: '12:00PM - 1:00PM' },
    { date: '2026-11-05', id: 'paint-sip', time: '6:30PM - 9:30PM' },
  ],
  // Student spotlight projects. Empty until real submissions come in (the page then shows a "submit" prompt).
  // { id: 'short-id', title: 'Project title', student: 'Full Name', year: 'Year 3', theme: 'violet',
  //   ratio: '4/5', blurb: 'One or two lines.', linkedin: 'https://…', avatar: '/images/spotlight/<name>.jpg',
  //   media: [{ src: '/images/spotlight/<file>.jpg', alt: '…' }, { src: '/images/spotlight/<clip>.mp4', type: 'video' }] }  (up to 10)
  gallery: [
    // From the project submission form (each gave permission to show the project and their name).
    { id: 'aileen-luo', title: 'Personal Blog', student: 'Aileen Luo', year: 'Year 4', theme: 'sunset', ratio: '16/9',
      blurb: 'Aileen’s Um·welt is my digital diary, a notebook-like undertaking to document my mental environments. You may find me here to chat freediving, friendship and fried rice.',
      linkedin: 'https://www.linkedin.com/in/aileenluo/', links: [['Visit the site', 'https://www.aileenis.online/'], ['See it on X', 'https://x.com/userisgrotesque/status/2069531185584443501']],
      media: [
        { src: '/images/spotlight/aileen-luo-1.jpg', alt: 'The home page of Aileen’s blog, with a framed photo of Aileen and a red name stamp on a soft rainbow background' },
        { src: '/images/spotlight/aileen-luo-recording.mp4', type: 'video', poster: '/images/spotlight/aileen-luo-1.jpg', alt: 'A screen recording scrolling through Aileen’s blog' },
      ] },
    { id: 'justin-luu', title: 'Portfolio', student: 'Justin Luu', year: 'Year 4', theme: 'violet', ratio: '16/9',
      blurb: 'My portfolio of UX/UI design work during my time as a student.',
      linkedin: 'https://www.linkedin.com/in/justin-luu-1e44', links: [['Visit the site', 'https://justin-luu-portfolio.vercel.app/']],
      media: [
        { src: '/images/spotlight/justin-luu-1.jpg', alt: 'The portfolio home page with Justin Luu written in glowing script on a dark background' },
        { src: '/images/spotlight/justin-luu-2.jpg', alt: 'A grid of case studies including The Belonging Collective and The Augmented Intelligence Lab' },
        { src: '/images/spotlight/justin-luu-3.jpg', alt: 'The cover of The Augmented Intelligence Lab case study, an AI learning-by-teaching platform for elementary students' },
        { src: '/images/spotlight/justin-luu-4.jpg', alt: 'The About section with a photo of Justin and a note about his time with Waterloo Designers' },
      ] },
    // David Lam sent two projects through the form on 2026-12-01, with permission to show both.
    { id: 'david-lam-portfolio', title: 'Portfolio', student: 'David Lam', year: 'Year 4', theme: 'sky', ratio: '3/2',
      blurb: 'My personal portfolio that has games, macOS, AI and fun facts about me.',
      linkedin: 'https://www.linkedin.com/in/davidlam04/', links: [['Visit the site', 'https://www.davidlam.online']],
      media: [
        { src: '/images/spotlight/david-lam-portfolio-1.jpg', alt: 'David’s portfolio home page, a rolling green hillside under a blue sky with “David Lam is a Product Designer” and a now-playing music card' },
        { src: '/images/spotlight/david-lam-portfolio-2.jpg', alt: 'The portfolio as a Mac desktop, with a Notes window introducing David, a games folder and a Spotify player' },
      ] },
    { id: 'david-lam-dotstudio', title: 'dotstudio', student: 'David Lam', year: 'Year 4', theme: 'violet', ratio: '16/9',
      blurb: 'Living screensavers and live wallpaper for your Mac, drawn on your GPU. Native, local, free.',
      linkedin: 'https://www.linkedin.com/in/davidlam04/', links: [['Visit the site', 'https://dotstudio.davidlam.online']],
      media: [
        { src: '/images/spotlight/david-lam-dotstudio-1.jpg', alt: 'The dotstudio logo in white dots above a row of glossy coloured dials and keys' },
        { src: '/images/spotlight/david-lam-dotstudio-2.jpg', alt: 'One sunset picture spanning a laptop and a monitor, captioned “One picture, every screen”' },
        { src: '/images/spotlight/david-lam-dotstudio-3.jpg', alt: 'The dotstudio app with screensaver and wallpaper previews above a grid of scenes and clocks' },
        { src: '/images/spotlight/david-lam-dotstudio-4.jpg', alt: 'A black hole scene with a panel of dials for tuning its effects, captioned “Turn the dials”' },
        { src: '/images/spotlight/david-lam-dotstudio-5.jpg', alt: 'The Displays settings, choosing how each screen plays, captioned “Every display, its own way”' },
      ] },
    // Samantha's own project, added at her request (2026-12-09). The video plays from YouTube.
    { id: 'samantha-orr-documentary', title: 'The Danger of A Single Story', student: 'Samantha Orr', year: 'Year 4', theme: 'sunset', ratio: '16/9',
      blurb: 'A documentary for my GBDA 201 class. The Danger of A Single Story was the only one in the class to be featured on the Waterloo Instagram page.',
      linkedin: 'https://www.linkedin.com/in/samantha-orr-386584269/', links: [['Watch on YouTube', 'https://www.youtube.com/watch?v=Y7cTtE95Yrw']],
      media: [
        { type: 'youtube', id: 'Y7cTtE95Yrw', poster: '/images/spotlight/samantha-orr-documentary.jpg', alt: 'The documentary’s opening interview: a man in glasses smiling on a striped couch in front of a quilt' },
      ] },
  ],
  // Fall 2026 coordinator roles, from the Sept 21 2026 hiring post on @gbdasoc.
  // Add each person to `people` as { name: 'Full Name' }. Optional: photo (public/images/team/) and linkedin.
  // A role with nobody in it is hidden on the About page.
  coordinators: [
    // F26 coordinators with their roles exactly as in the team doc. Sneha's surname from Samantha (Nov 26).
    { role: 'Communications/Sponsorship', people: [{ name: 'Sneha Mukherjee' }] },
    { role: 'Design/Sponsorship', people: [{ name: 'Morris Awgu' }] },
    { role: 'Operations/Finance', people: [{ name: 'Vanessa Phung' }, { name: 'Sequoia Henning' }] },
    { role: 'Marketing/Finance', people: [{ name: 'Maya François' }] },
    { role: 'Design', people: [{ name: 'Miranda Su' }, { name: 'Chavi Sharma' }, { name: 'Caylin Jose' }, { name: 'Sophia Eden' }] },
    { role: 'Design/Marketing', people: [{ name: 'Nicholas Souto' }] },
    { role: 'Design/Communications', people: [{ name: 'Brenda Xu' }] },
    { role: 'Marketing (Content)', people: [{ name: 'Jazibah Khan' }] },
    { role: 'Marketing', people: [{ name: 'Kristen Wu' }, { name: 'Ella Vicano' }] },
    { role: 'Marketing/Communications', people: [{ name: 'Aemaan Momand' }] },
  ],
  // F26 directorships, matching the Directors folders in the society OneDrive. Add each name once they say yes.
  // Optional per person: photo (put it in public/images/team/) and linkedin.
  team: [
    // F26 directors, from "F26 GBDA Society Official Team.docx" (SharePoint). Only names, roles, photos and the
    // LinkedIn links people gave. No phone numbers or personal emails.
    { name: 'Cindy Chuong', role: 'President', theme: 'violet', photo: '/images/team/cindy-chuong.jpg', linkedin: 'https://www.linkedin.com/in/cindychuong/' }, // photo + LinkedIn from the team form (Nov 2026)
    { name: 'Mira Botros', role: 'Vice President', theme: 'sky' },
    { name: 'Careena Seale', role: 'Operations Director', theme: 'sunset', photo: '/images/team/careena-seale.jpg' },
    { name: 'Samantha Orr', pronouns: 'she/her', role: 'Finance Director', theme: 'violet', photo: '/images/team/samantha-orr.jpg', linkedin: 'https://www.linkedin.com/in/samantha-orr-386584269/' },
    { name: 'Jada Martin', role: 'Sponsorship Director', theme: 'sky', photo: '/images/team/jada-martin.jpg', linkedin: 'https://www.linkedin.com/in/jada-m-3a022a352' },
    { name: 'Elena Gvozdek', role: 'Marketing Director', theme: 'sunset', photo: '/images/team/elena-gvozdek.jpg', linkedin: 'https://www.linkedin.com/in/elena-gvozdek-7ab90a37b/' },
    { name: 'Estella Langenhoven', role: 'Communications Director', theme: 'violet', photo: '/images/team/estella-langenhoven.jpg', linkedin: 'https://www.linkedin.com/in/estellalangenhoven' },
    { name: 'Soha Rahman', role: 'Design Director', theme: 'sky', photo: '/images/team/soha-rahman.jpg', linkedin: 'https://www.linkedin.com/in/soha-rahman-28505b283/' },
  ],
  // Event gallery on the Events page. Put each photo in public/images/events/ and add a line:
  //   { photo: '/images/events/<file>.jpg', alt: 'what the photo shows', event: 'Event name', term: 'F25', ratio: '4/3' }
  // ratio is the photo's shape (4/3 landscape, 3/4 portrait, 1/1 square). Rows without a photo are skipped, and the section stays hidden until one has a photo.
  eventPhotos: [
    { photo: '/images/events/w26-mosaic-presenter.jpg', alt: 'A MOSAIC presenter reads from her phone into a microphone while a teammate checks her notes', event: 'MOSAIC', term: 'W26', ratio: '3/2' },
    { photo: '/images/events/f25-club-social-group.jpg', alt: 'A group of students making triangle hand signs in front of the screen at the club social', event: 'Club Social', term: 'F25', ratio: '4/3' },
    { photo: '/images/events/w26-coop-panel-group.jpg', alt: 'Co-op panel guests and students posing together in a classroom', event: 'Co-op Panel', term: 'W26', ratio: '4/3' },
    { photo: '/images/events/f25-club-social-candid.jpg', alt: 'Two students in black hoodies making the triangle hand sign at the club social', event: 'Club Social', term: 'F25', ratio: '3/4' },
    { photo: '/images/events/f25-makeathon-winners.jpg', alt: 'Six people with lanyards standing in front of the Make-a-thon banner', event: 'Make-a-thon', term: 'F25', ratio: '3/2' },
    { photo: '/images/events/f25-figma-workshop-room.jpg', alt: 'A full classroom following along with the Intro to UI/UX and Figma slides', event: 'Figma Workshop + PSL', term: 'F25', ratio: '3/2' },
    { photo: '/images/events/w26-bowling-group.jpg', alt: 'Students standing by the lanes under red and blue lights at Splitsville', event: 'Bowling Night', term: 'W26', ratio: '3/2' },
    { photo: '/images/events/w25-mosaic-2025-crowd.jpg', alt: 'Students gathering in a hallway at MOSAIC 2025', event: 'MOSAIC 2025', term: 'W25', ratio: '2/3' },
    { photo: '/images/events/w26-mosaic-team.jpg', alt: 'A MOSAIC team of four posing together in a hallway', event: 'MOSAIC', term: 'W26', ratio: '3/2' },
    { photo: '/images/events/f25-figma-workshop-candid.jpg', alt: 'A student writing Figma 101 workshop and free hot chocolate on a whiteboard', event: 'Figma Workshop + PSL', term: 'F25', ratio: '3/2' },
    { photo: '/images/events/w26-coop-panel-candid.jpg', alt: 'A photographer capturing students making hand signs at the co-op panel', event: 'Co-op Panel', term: 'W26', ratio: '3/2' },
    { photo: '/images/events/f25-makeathon-candid.jpg', alt: 'Two Make-a-thon participants holding up gift bags and prizes', event: 'Make-a-thon', term: 'F25', ratio: '3/2' },
    { photo: '/images/events/w26-bowling-action.jpg', alt: 'A student mid-throw on a lane at Splitsville', event: 'Bowling Night', term: 'W26', ratio: '3/2' },
    { photo: '/images/events/w26-mosaic-pitch.jpg', alt: 'A MOSAIC presenter raising a hand while pitching into a microphone', event: 'MOSAIC', term: 'W26', ratio: '3/2' },
    { photo: '/images/events/w25-mosaic-2025-candid.jpg', alt: 'Two students with MOSAIC lanyards smiling at MOSAIC 2025', event: 'MOSAIC 2025', term: 'W25', ratio: '3/2' },
    { photo: '/images/events/f26-paint-sip.jpg', alt: 'Two students holding up their paintings, an eight ball and a white goose on blue, at Paint & Sip', event: 'Paint & Sip', term: 'F26', ratio: '3/4' },
    // UW CUBE's design-a-thon (Nov 7 2026), which the soc helped fund. From the society Drive folder "cube re:iterate".
    { photo: '/images/events/f26-cube-reinnovate-organizers.jpg', alt: 'Three organizers standing in front of the RE:INNOVATE CUBE Design-a-thon 2026 title slide', event: 'RE:INNOVATE (UW CUBE)', term: 'F26', ratio: '4/3' },
    { photo: '/images/events/f26-cube-reinnovate-winners.jpg', alt: 'Three students in hoodies smiling and making peace signs at the front of the room', event: 'RE:INNOVATE (UW CUBE)', term: 'F26', ratio: '4/3' },
    { photo: '/images/events/f26-cube-reinnovate-judges.jpg', alt: 'Four judges at the front table, one speaking into a microphone, under a board reading Due 3:45', event: 'RE:INNOVATE (UW CUBE)', term: 'F26', ratio: '4/3' },
    { photo: '/images/events/f26-cube-reinnovate-candid.jpg', alt: 'A student taking a photo with a mint-green Canon camera while teams work in the background', event: 'RE:INNOVATE (UW CUBE)', term: 'F26', ratio: '4/3' },
  ],
  // Past teams timeline on the About page, one entry per term (S26, W26, F25...), newest first. F26 is the current team above.
  // Put each photo in public/images/past/ and set photo: '/images/past/<file>.jpg'. alt describes the photo.
  // caption and members are optional: members: [{ role: 'President', name: 'Full Name' }, ...]
  pastTeams: [
    // No past exec team photos exist yet, so these are event photos from each term.
    { term: 'S26', photo: null, alt: '', caption: '' },
    { term: 'W26', photo: '/images/past/w26.jpg', alt: 'Students and guests together at the W26 co-op panel', caption: 'Co-op panel, Winter 2026' },
    { term: 'F25', photo: '/images/past/f25.jpg', alt: 'A group photo at the F25 club social', caption: 'Club social, Fall 2025' },
    { term: 'S25', photo: null, alt: '', caption: '' },
    { term: 'W25', photo: '/images/past/w25.jpg', alt: 'Students gathering at MOSAIC 2025', caption: 'MOSAIC 2025, sponsored by Sun Life' },
    { term: 'F24', photo: null, alt: '', caption: '' },
  ],
  // About text and MOSAIC, from the society's sponsorship package (F25 content, OneDrive W26/Finance/Sponsorship).
  about: {
    who: 'GBDA Society is the student club for Global Business and Digital Arts at the University of Waterloo. We are a community of creatives making the student experience richer and more connected.',
    mission: 'To create a sense of belonging and be the place GBDA students can always turn to.',
  },
  mosaic: {
    name: 'MOSAIC',
    kind: 'Interdisciplinary innovation challenge',
    blurb: 'Our flagship event. Students from design, business and tech team up for a full day, build a pitch and a prototype, then present to a panel of industry judges.',
    facts: ['70+ students in 2025', 'Waterloo, OCAD and UofT', 'Sponsored by Sun Life', 'Back again in Winter 2026'],
  },
  // Tier names and prices match the society's sponsorship Google Form. Perks follow the package's tier table.
  sponsorship: {
    form: 'https://docs.google.com/forms/d/e/1FAIpQLSc93wGbitDXEmCQKa33gIRMm0PdmuwRNVLmRmPmf92UMsjQsw/viewform',
    email: 'gbdasoc@gmail.com',
    tiers: [
      { name: 'Gold', price: '$250', theme: 'sunset' },
      { name: 'Platinum', price: '$500', theme: 'sky' },
      { name: 'Diamond', price: '$1,000', theme: 'violet' },
    ],
    // [perk, included at Gold, Platinum, Diamond]
    perks: [
      ['Fund events for GBDA students', 1, 1, 1],
      ['A dedicated Instagram story', 1, 1, 1],
      ['A dedicated Instagram reel', 1, 1, 1],
      ['A dedicated Instagram post', 0, 1, 1],
      ['Your logo on all promo for the event', 0, 1, 1],
      ['A shoutout at our events', 0, 1, 1],
      ['Your own booth at the event', 0, 0, 1],
      ['Title sponsor of an event', 0, 0, 1],
    ],
    // Logos go in public/images/partners/. Sun Life's is the official SVG from sunlife.ca.
    // From "Approved Sponsors and How to Use Them" (SharePoint). A partner without a logo file shows a text wordmark.
    // Empty on purpose: Samantha asked to show only "Partner with us" (2026-12-09). The Past partners row
    // comes back on its own if partners are added here again, for example
    // { name: 'Sun Life', what: 'MOSAIC 2025', logo: '/images/partners/sun-life.svg' }.
    partners: [],
  },
  roles: [
    { id: 'dir', title: 'Director', blurb: 'Lead a portfolio (events, marketing, finance, design…) for the term.', commit: '5–7 hrs / week' },
    { id: 'coord', title: 'Coordinator', blurb: 'Support a director and help run events and campaigns on the ground.', commit: '3–5 hrs / week' },
    { id: 'vol', title: 'Event volunteer', blurb: 'Help out at one-off events. Great first step into the soc.', commit: 'Per event' },
  ],
  // Every link here was checked live on 2026-10-19.
  resources: [
    { cat: 'Co-op', title: 'How GBDA co-op works', desc: 'Four work terms, WaterlooWorks and how the matching cycles run.', href: 'https://uwaterloo.ca/stratford-school-of-interaction-design-and-business/undergraduate/program-and-courses/gbda-coop' },
    { cat: 'Co-op', title: 'Ready for co-op? Our co-op panel', desc: 'Upper-years share how they found and survived their co-op terms. Video, January 2025.', href: 'https://www.youtube.com/watch?v=-gwQGTp6VaQ' },
    { cat: 'Academics', title: 'Studying abroad, from students who did it', desc: 'A GBDA On Air episode with students back from exchange. Video, 38 minutes.', href: 'https://www.youtube.com/watch?v=A_UWJSVKZco' },
    { cat: 'Academics', title: 'Course selection and program structure', desc: 'What to take each year and how the program fits together.', href: 'https://uwaterloo.ca/stratford-school-of-interaction-design-and-business/global-business-and-digital-arts/gbda-advising/course-selection-and-program-structure' },
    { cat: 'Academics', title: 'GBDA program checklist', desc: 'Track your requirements toward graduation.', href: 'https://uwaterloo.ca/stratford-school-of-interaction-design-and-business/global-business-and-digital-arts/gbda-advising/gbda-program-checklist' },
    { cat: 'Academics', title: 'Book an advising appointment', desc: 'Talk to a GBDA academic advisor.', href: 'https://uwaterloo.ca/stratford-school-of-interaction-design-and-business/global-business-and-digital-arts/gbda-advising/gbda-mdei-academic-advising-support-appointments' },
    { cat: 'Campus', title: 'Find your way around campus', desc: 'Floor maps, project rooms, lockers, printing and accessibility.', href: 'https://uwaterloo.ca/stratford-school-of-interaction-design-and-business/about/get-know-your-way-around-stratford-school' },
    { cat: 'Campus', title: 'Media Services and equipment', desc: 'Borrow cameras, audio and other gear for projects.', href: 'https://uwaterloo.ca/stratford-school-of-interaction-design-and-business/resources-and-services/media-services' },
    { cat: 'Campus', title: 'Printing on campus', desc: 'How to print in the Student Lounge with your WATcard.', href: 'https://uwaterloo.ca/stratford-school-of-interaction-design-and-business/resources-and-services/tech-support/printing' },
    { cat: 'Campus', title: 'Stratford bus term pass', desc: 'Getting to and around Stratford.', href: 'https://uwaterloo.ca/stratford-school-of-interaction-design-and-business/resources-and-services/stratford-school-bus-term-pass' },
    { cat: 'Campus', title: 'Student discounts', desc: 'Stratford businesses that take your WATcard for a discount.', href: 'https://uwaterloo.ca/stratford-school-of-interaction-design-and-business/student-discounts' },
    { cat: 'Wellness', title: 'Campus Wellness', desc: 'Health and counselling services for Waterloo students.', href: 'https://uwaterloo.ca/campus-wellness' },
    { cat: 'Wellness', title: 'Food support', desc: 'Food support options for Stratford students.', href: 'https://uwaterloo.ca/stratford-school-of-interaction-design-and-business/resources-and-services/food-support' },
    { cat: 'Society', title: 'Event proposal form (Word doc)', desc: 'Pitch an event to the soc. Fill in the form and email it to gbdasoc@gmail.com as a PDF.', href: 'https://uwaterloo.ca/stratford-school-of-interaction-design-and-business/sites/default/files/uploads/files/event_proposal_form.docx' },
  ],
  // Luma: events posted on the society's Luma calendar are pulled in automatically on every build
  // (scripts/sync-luma.mjs). An event above that is also on Luma gets its RSVP link and dates from
  // Luma when the titles match in the same term. To link one by hand, add `luma: '<event link code>'`.
  luma: {
    calendarId: 'cal-Dcw5uS9EvAY0CPN',
    profile: 'https://luma.com/user/usr-HmmMeAizpPOh2cg',
  },
  // GBDA On Air, Season 2. From the society's YouTube playlist (last episode Oct 2024).
  podcast: {
    youtube: 'https://www.youtube.com/playlist?list=PLQ9o7MQ_dB9h0b-oqIfKf-Zqt4M0w0IVp',
    // Public listener page (the old podcasters.spotify.com link was the creator dashboard).
    spotify: 'https://open.spotify.com/show/3Cq9p0BGCJ0Je1pvmtDOf0',
    // Newest first. The page sorts by season, then episode, so the newest is always the featured one.
    // Season 1 (2021–22) was posted as standalone videos 'GBDA On Air #1–#7' on @gbdasoc, with no playlist.
    episodes: [
      { season: 2, n: 8, title: 'Season 2 finale', dur: '17:44', url: 'https://www.youtube.com/watch?v=NG_OKiksooo' },
      { season: 2, n: 7, title: 'With Professor Achenbach', dur: '27:24', url: 'https://www.youtube.com/watch?v=RSVmBdpuwjM' },
      { season: 2, n: 6, title: 'With UW UX professors', dur: '42:46', url: 'https://www.youtube.com/watch?v=VhzvN-T1O0Y' },
      { season: 2, n: 5, title: 'With the GBDA clubs', dur: '29:38', url: 'https://www.youtube.com/watch?v=KTOc-8asndw' },
      { season: 2, n: 4, title: 'With our study abroad students', dur: '38:09', url: 'https://www.youtube.com/watch?v=A_UWJSVKZco' },
      { season: 2, n: 3, title: 'With a fourth-year GBDA student', dur: '41:49', url: 'https://www.youtube.com/watch?v=bBOgTCQ3jTs' },
      { season: 2, n: 2, title: 'With our year reps', dur: '32:02', url: 'https://www.youtube.com/watch?v=OOC_kwf0YmQ' },
      { season: 2, n: 1, title: 'With our Media Services team', dur: '42:07', url: 'https://www.youtube.com/watch?v=Q4NsRCoUrcg' },
      { season: 2, n: 0, title: 'Hello listeners', dur: '35:14', url: 'https://www.youtube.com/watch?v=QeTBxiCTn50' },
      { season: 1, n: 7, title: 'The Repisode, with GBDA reps', dur: '15:46', url: 'https://www.youtube.com/watch?v=t-ggA_QAAV8' },
      { season: 1, n: 6, title: 'Live: abroad, internships and portfolio tips', dur: '49:49', url: 'https://www.youtube.com/watch?v=o27--LSI8Ik' },
      { season: 1, n: 5, title: 'Living in Stratford, WUSA and exam advice', dur: '23:12', url: 'https://www.youtube.com/watch?v=TYWqVkDvVEk' },
      { season: 1, n: 4, title: 'Work-school balance, CUBE and skills before GBDA', dur: '16:48', url: 'https://www.youtube.com/watch?v=cdYv8tE2Wrc' },
      { season: 1, n: 3, title: 'Alumni interview with Noah Pratt', dur: '17:07', url: 'https://www.youtube.com/watch?v=MD3oJkOCtHM' },
      { season: 1, n: 2, title: 'Internships, first-year advice and favourite courses', dur: '19:36', url: 'https://www.youtube.com/watch?v=tfzGhjSwWSk' },
      { season: 1, n: 1, title: 'GBDA, careers and remote learning', dur: '14:58', url: 'https://www.youtube.com/watch?v=C7zS9cX3llY' },
    ],
  },
};
