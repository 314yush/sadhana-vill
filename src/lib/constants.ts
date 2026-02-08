export const SITE = {
  name: "Sadhana Village",
  heroHeadline: "Empowering Lives",
  heroHeadlineAccent: "with Love & Care",
  heroSubtext:
    "A community dedicated to the welfare of the intellectually disabled and rural development since 1994.",
  ourStoryLink: "#about",
  supportUsLink: "#contact",
  // Replace with your image: add file to public/ and set path (e.g. "/hero-bg.jpg")
  heroImage: "/hero-placeholder.svg",
  youtubeVideoId: "J5JAq276lZQ",
} as const;

export const ABOUT = {
  title: "Sadhana is a Charitable Trust",
  description:
    "Adults with special needs and long and short-term service volunteers live and work together as equals in extended family homes throughout Sadhana Village.",
  donationImage:
    "https://sadhana-village.org/wp-content/uploads/2020/07/Donation_Cover.jpg",
} as const;

export const WORK_AREAS = [
  {
    id: "special-friends",
    title: "Special Friends",
    description:
      "The organization currently has around 30 special friends at the campus in Chickhalgoe who live together with around 7 helpers and 5 volunteers. All efforts are directed towards supporting these special friends physical, mentally, psychologically and emotionally.",
  },
  {
    id: "women-empowerment",
    title: "Women Empowerment",
    description:
      "Due to low literacy rates in the rural areas, the women aren't well aware of their fundamental rights. The organization regularly conducts meetings and calls in experts in the field to talk and encourage these women.",
  },
  {
    id: "organic-farming",
    title: "Rural Organic Farming",
    description:
      "The organization is trying to create a culture of organic farming in the near by villages by encouraging and supporting the farmers that take the first step. The organization has already acquired 150 plots in the near by villages.",
  },
] as const;

export const GALLERY_CATEGORIES = [
  "All",
  "Special Friends",
  "Organic Farming",
] as const;

export const GALLERY_IMAGES = [
  {
    src: "https://sadhana-village.org/wp-content/uploads/2020/07/computer-2000x1119-28.jpg",
    category: "Special Friends" as const,
    alt: "Special friends at computer",
  },
  {
    src: "https://sadhana-village.org/wp-content/uploads/2020/07/IMG_5724.jpg",
    category: "Special Friends" as const,
    alt: "Community gathering",
  },
  {
    src: "https://sadhana-village.org/wp-content/uploads/2020/07/IMG-20191223-WA0005.jpg",
    category: "Special Friends" as const,
    alt: "Sadhana Village moment",
  },
  {
    src: "https://sadhana-village.org/wp-content/uploads/2020/07/IMG_5781.jpg",
    category: "Special Friends" as const,
    alt: "Campus life",
  },
  {
    src: "https://sadhana-village.org/wp-content/uploads/2020/07/pico7.jpg",
    category: "Organic Farming" as const,
    alt: "Organic farming",
  },
  {
    src: "https://sadhana-village.org/wp-content/uploads/2020/07/IMG-20200212-WA0033.jpg",
    category: "Special Friends" as const,
    alt: "Community activity",
  },
  {
    src: "https://sadhana-village.org/wp-content/uploads/2020/07/IMG-20191129-WA0030.jpg",
    category: "Special Friends" as const,
    alt: "Special friends activity",
  },
  {
    src: "https://sadhana-village.org/wp-content/uploads/2020/07/IMG_5858.jpg",
    category: "Special Friends" as const,
    alt: "Village life",
  },
  {
    src: "https://sadhana-village.org/wp-content/uploads/2020/07/pico4.jpg",
    category: "Organic Farming" as const,
    alt: "Farm work",
  },
  {
    src: "https://sadhana-village.org/wp-content/uploads/2020/07/pico5.jpg",
    category: "Organic Farming" as const,
    alt: "Organic produce",
  },
  {
    src: "https://sadhana-village.org/wp-content/uploads/2020/07/pico1.jpg",
    category: "Organic Farming" as const,
    alt: "Farming",
  },
  {
    src: "https://sadhana-village.org/wp-content/uploads/2020/07/IMG_5890.jpg",
    category: "Special Friends" as const,
    alt: "Campus",
  },
  {
    src: "https://sadhana-village.org/wp-content/uploads/2020/07/pic100.png",
    category: "Special Friends" as const,
    alt: "Sadhana Village",
  },
] as const;

export const PROBLEMS = [
  "A community living environment, home based services to people with intellectual disabilities",
  "Support farmers with smallholdings and improve agricultural practices",
  "Provide platform to young generation to shoulder social responsibilities",
] as const;

export const VOLUNTEERING = {
  title: "Volunteering at Sadhana",
  description:
    "Every year, we welcome dozens of volunteers age 19 and over from around the world to stay with us and become a member of our rich and vibrant community life. They live in a home with other volunteers and adults with developmental differences, help manage their households, assist each other in one of our many workplaces, and help care for each other's emotional, physical, and spiritual needs.",
  roles: [
    {
      title: "Helping Mentally Challenged People",
      description:
        "Physio and art therapy, clinical psychologists, Nursing Care, Music and Yoga therapies, Technical and Life Skills Development.",
    },
    {
      title: "Empowerment of Rural Women",
      description:
        "Conducting surveys & envisioning project ideas, Various Skill training for school dropouts; Skill Up gradation and new opportunities for rural Craftsmen.",
    },
    {
      title: "Improving Living Conditions at Sadhana",
      description:
        "Studying infra needs of Mentally challenged people, preparing improvement plan. Designing gardens, landscapes and play area. Developing kitchen garden at Sadhana",
    },
  ],
  applyUrl:
    "https://docs.google.com/forms/u/4/d/14O5BpYe46vV3VciDT9nvG4KFURkAStpKuvbQrDwEcLg/edit",
} as const;

export const HISTORY = {
  title: "Humble Beginnings",
  description:
    "Sadhana Village has been working since 1994 in the villages of Pune district – with communities who have been suffering from perennial vulnerabilities in terms of land holding, incomes, children's education and employment. From the beginning of our activities we have surveyed the target villages; their income levels, administrative straight jackets and low educational inputs.",
  image:
    "https://sadhana-village.org/wp-content/uploads/2020/07/IMG-20190507-WA0005.jpg",
} as const;

export const VISIT = {
  title: "Come Visit Us!",
  description:
    "The best way to know if a place is suitable for your loved one or not is by visiting the place. We hope that you pay us a visit! We are looking forward in meeting you!",
} as const;

export const LOCATIONS = [
  {
    name: "Main Campus",
    phone: "(+91) 9689917063",
    email: "SadhanaVill@gmail.com",
    address:
      "Sadhana Village Campus, Kolwan - Paud Road, Chikhalgaon, Maharashtra 412108",
    mapUrl:
      "https://maps.google.com/maps?q=Sadhana%20village%20kolwan&t=m&z=13&output=embed&iwloc=near",
  },
  {
    name: "Head Office",
    phone: "(+91) 020-25380792",
    email: "Admin@Sadhana-Village.org",
    address:
      "1, Priyankit, Lokmanya Colony, Opp. Vanaz, Paud Road, Pune, Maharashtra 411038",
    mapUrl:
      "https://maps.google.com/maps?q=Sadhana%20village%20Pune&t=m&z=13&output=embed&iwloc=near",
  },
] as const;
