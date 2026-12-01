export interface Organization {
  name: string;
  role: string;
  url?: string;
  logo?: string;
}

export interface CommitteeMember {
  name: string;
  role: string;
  affiliation: string;
  url?: string;
}

export const committeeRoles = [
  "Conference Chairs",
  "Program Chairs",
  "Poster Chairs",
  "Demo Chairs",
  "Organizing Chairs",
  "International Program Committee",
] as const;

export const conference = {
  name: "Pacific Graphics 2027",
  year: 2027,
  city: "Hong Kong",
  startDate: "2027-10-10" as string | null, // YYYY-MM-DD, paired with endDate
  timeZone: "Asia/Hong_Kong",
  endDate: "2027-10-13" as string | null,
  venue: null as string | null,
  hostInstitution: null as string | null,
  contactEmail: null as string | null,
  description:
    "Pacific Graphics 2027 in Hong Kong. Conference information, important dates and announcements.",
  logo: { src: "/images/pg2027-logo-color.webp", width: 2809, height: 1127 },
  artwork: { src: "/images/hong-kong-night.webp", width: 1942, height: 809 },
  deadlinesNote: null as string | null,
  importantDates: [
    { label: "Abstract deadline", value: null },
    { label: "Full paper deadline", value: null },
    { label: "Notification", value: null },
    { label: "Camera-ready deadline", value: null },
  ] as { label: string; value: string | null }[],
  attendance: {
    registration:
      "Registration details, fees and booking information will be announced.",
    venueDetails: "Address, map and venue information will follow.",
    travel:
      "Transport routes, recommended hotels and booking information will be announced.",
    visa: "Visa guidance and invitation letter procedures will be announced.",
  },
  organizers: [
    {
      name: "The University of Hong Kong",
      role: "Organizer",
      logo: "/images/hku-logo.svg",
    },
    {
      name: "Academy of Interdisciplinary Studies, HKUST",
      role: "Organizer",
      logo: "/images/hkust-ais-logo.webp",
    },
  ] as Organization[],
  committee: [] as CommitteeMember[],
  sponsors: [] as Organization[],
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "News", href: "/news/" },
  { label: "Dates", href: "/#dates" },
  { label: "About PG", href: "/#about" },
  { label: "Attend", href: "/#attend" },
  { label: "Committee", href: "/#committee" },
  ...(conference.contactEmail
    ? [{ label: "Contact", href: `mailto:${conference.contactEmail}` }]
    : []),
];
