export const navigation = [
  ["Home", "/"], ["About", "/about"], ["Priorities", "/priorities"],
  ["News", "/news"], ["Events", "/events"], ["Volunteer", "/volunteer"],
  ["Resources", "/resources"], ["Contact", "/contact"]
] as const;

export const priorities = [
  { icon: "✓", title: "Voter Registration", text: "Expanding access and ensuring every eligible voice is heard.", href: "/priorities#voter-registration" },
  { icon: "▣", title: "Support Small Businesses", text: "Advocating for policies that help local businesses thrive and create jobs.", href: "/priorities#small-business" },
  { icon: "●●●", title: "Leadership Development", text: "Investing in the next generation of leaders to build stronger communities.", href: "/priorities#leadership" },
  { icon: "◆", title: "Community Partnerships", text: "Building relationships with organizations to solve problems and create opportunities.", href: "/priorities#partnerships" }
];

export const news = [
  { date: "July 24, 2026", title: "Q3 SDEC Meeting Recap", text: "Highlights from the third-quarter SDEC meeting and important decisions for CD 29." },
  { date: "July 22, 2026", title: "100 Days Until Election Day", text: "Now is the time to register, verify your status, and encourage others to vote." },
  { date: "July 19, 2026", title: "Community Outreach Event", text: "A strong turnout for voter registration and community engagement." }
];

export const events = [
  {
    month: "SEP",
    day: "19",
    title: "Q3 SDEC Meeting",
    date: "September 19, 2026",
    time: "Time to be announced",
    location: "Embassy Suites by Hilton Grapevine DFW Airport North",
    address: "2401 Bass Pro Drive, Grapevine, TX 76051",
    description: "Everyone is welcome to attend!",
    href: "/events",
    cta: "Learn More",
  },
  {
    month: "AUG",
    day: "13–15",
    title: "Summer DNC Meeting",
    date: "August 13–15, 2026",
    time: "See meeting schedule for details",
    location: "Hilton Austin",
    address: "500 E. 4th Street, Austin, TX 78701",
    description: "Everyone is welcome to attend!",
    href: "https://docs.google.com/forms/d/e/1FAIpQLScF7pOGs0SvTZNDz3e2vSzJpiJMKoXUnKnNng0gxb0Gba2khQ/viewform",
    cta: "RSVP",
  },
];



export const resources = [
  { label: "Register to Vote", href: "https://vote.gov/" },
  { label: "Check Your Registration", href: "https://www.harrisvotes.com/" },
  { label: "Early Voting Information", href: "https://www.harrisvotes.com/" },
  { label: "Find Your Polling Place", href: "https://www.harrisvotes.com/" },
  { label: "Small Business Resources", href: "/resources#small-business" },
  { label: "Community Organizations", href: "/resources#community" },
  { label: "Meeting Minutes & Reports", href: "/resources#documents" },
  { label: "Volunteer Opportunities", href: "/volunteer" }
];
