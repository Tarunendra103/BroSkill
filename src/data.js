// All editable content lives here. Swap the placeholders when details are ready.

export const contact = {
  email: 'tarunendraparihar2005@gmail.com',
  whatsappNumber: '919183143435', // country code + number, digits only
  whatsappLabel: '+91 91831 43435',
  phoneLink: 'tel:+919183143435',
  city: 'Gwalior, India',
  // Where the audit form sends its details. Paste your Google Apps Script web app URL here
  // (see google-apps-script/SETUP.md). It saves each request to the sheet and emails you.
  auditEndpoint: 'https://script.google.com/macros/s/AKfycbxEiW3r2GodaWGH4wHKHV3le8JBYngyEF0pOoJFdblcbBWlNik1s6eS4rspriPdJd0WqQ/exec',
}

export const steps = [
  {
    id: 'build',
    title: 'Build',
    heading: 'A new site, built around what you sell',
    body: 'We plan the pages, write the code, and set it up on your domain. No templates bought off a shelf. You get a site that fits your business and that you own.',
    facts: ['Custom design and code', 'Works on every phone', 'Live in 1 to 3 weeks'],
  },
  {
    id: 'speed',
    title: 'Speed',
    heading: 'Slow sites lose customers. We make yours fast.',
    body: 'We compress images, cut unused code, and fix the settings that slow your pages down. Then we fix the search basics so Google can read every page.',
    facts: ['Speed and SEO audit', 'Page loads under 2 seconds', 'Before and after report'],
  },
  {
    id: 'redesign',
    title: 'Redesign',
    heading: 'Fewer steps between a visitor and a sale',
    body: 'We find where people get confused or give up, then redesign those screens. Clearer buttons, shorter forms, and a layout that leads to the one thing you want them to do.',
    facts: ['UI and UX review', 'Shorter forms and checkouts', 'Changes to existing sites'],
  },
  {
    id: 'automate',
    title: 'Automate',
    heading: 'The busywork, handled while you sleep',
    body: 'New order? It lands in your sheet, and you get a WhatsApp message. New lead? It gets a reply in minutes. We connect the tools you already use so nothing is copied by hand.',
    facts: ['Forms to sheets and CRMs', 'WhatsApp and email alerts', 'Booking and follow-up flows'],
  },
]

// Optional per person: link: { label: 'LinkedIn', url: 'https://...' }
export const team = [
  {
    name: 'Tarunendra Singh Parihar',
    initials: 'TP',
    role: 'Founder and technical lead',
    link: { label: 'View portfolio', url: 'https://tarunendra.vercel.app' },
    group: 'Technical',
    line: 'Runs the team, plans every project, and writes the code.',
  },
  // {
  //   name: 'Dev Gupta',
  //   initials: 'DG',
  //   role: 'Developer',
  //   group: 'Technical',
  //   line: 'Builds the sites, the speed fixes, and the automations.',
  // }
  // ,

  {
    name: 'Amandeep Bhadouria',
    initials: 'AB',
    role: 'Client partner',
    group: 'Clients',
    line: 'Keeps you updated from the first call to launch day.',
  },
  // {
  //   name: 'Mona Sharma',
  //   initials: 'MS',
  //   role: 'Client partner',
  //   group: 'Clients',
  //   line: 'Your first call. Finds out what your business needs.',
  // },
  
]

// Work shown on the site. kind: 'build' = made by the team, 'concept' = sample job to show our approach.
// Add real client projects at the top when you have them.
export const projects = [
  {
    id: 'ev',
    name: 'EV ChargeShare',
    kind: 'build',
    type: 'Web app',
    summary: 'A web app where electric-vehicle owners find chargers near them and book a slot, and hosts list their own chargers for others to use.',
    did: ['Product design and UI', 'Front end in React', 'Back end and booking logic in Spring Boot', 'MySQL database'],
  },
  {
    id: 'virangna',
    name: 'Virangna',
    kind: 'build',
    type: 'Mobile app',
    summary: 'A women\'s safety app with one-tap SOS, live GPS sharing with trusted guardians, a safety map, and community reviews of unsafe areas.',
    did: ['App design', 'Flutter app for Android and iOS', 'Firebase back end', 'Live maps with OpenStreetMap'],
  },
  {
    id: 'sweets',
    name: 'Sharma Sweets',
    kind: 'concept',
    type: 'Website creation',
    summary: 'A new website for a local sweet shop: menu with prices, order for pickup, and directions. Built to load fast on cheap phones.',
    did: ['Brand colours and layout', 'Mobile-first website', 'Online pickup orders', 'Google Maps and WhatsApp links'],
  },
  {
    id: 'clinic',
    name: 'CarePlus Clinic',
    kind: 'concept',
    type: 'UI/UX fix',
    summary: 'A redesign of a clinic\'s appointment booking. The old form asked for nine things on one long page. The new one takes four taps.',
    did: ['Review of where patients drop off', 'Shorter booking flow', 'Clearer buttons and dates', 'Tested on small screens'],
  },
  {
    id: 'threads',
    name: 'Urban Threads',
    kind: 'concept',
    type: 'Optimization',
    summary: 'A speed and SEO clean-up for a clothing store whose product pages took several seconds to load on mobile data.',
    did: ['Image compression and lazy loading', 'Removed unused scripts', 'Search titles and descriptions', 'Before and after speed report'],
  },
]

export const process = [
  { title: 'Free audit', time: '1 day', body: 'Send us your website. We check speed, design, and search, and send back a short list of what to fix.' },
  { title: 'Plan and quote', time: '2 days', body: 'A fixed price and a timeline in writing. You know the cost before any work starts.' },
  { title: 'Build and review', time: '1 to 3 weeks', body: 'You see progress every few days and tell us what to change.' },
  { title: 'Launch and support', time: 'After launch', body: 'We put it live, check it works, and stay on call for fixes.' },
]
