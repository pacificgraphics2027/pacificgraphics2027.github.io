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

// Submission deadlines are design placeholders adapted from PG2025.
// Reference: https://pg2025.nccu.edu.tw/
export const conference = {
  name: "Pacific Graphics 2027",
  year: 2027,
  city: "Hong Kong",
  placeholderDates: true,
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
  deadlinesNote: "All submission deadlines are at 23:59 AoE (UTC−12).",
  importantDates: [
    { label: "Abstract deadline", value: "May 30, 2027" },
    { label: "Full paper deadline", value: "June 6, 2027" },
    { label: "Notification", value: "August 8, 2027" },
    { label: "Camera-ready deadline", value: "August 22, 2027" },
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
