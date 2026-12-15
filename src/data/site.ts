// All site copy lives here so sections stay purely presentational.
// Text, numbers and links are carried over from the previous site.

export const contact = {
  email: "seeratparashaktifoundation@gmail.com",
  instagram: "https://www.instagram.com/seeratparashaktifoundation/",
  instagramHandle: "@seeratparashaktifoundation",
  linkedin: "https://www.linkedin.com/in/seerat-parashakti-foundation-4a1717397/",
  // the foundation's Google Business Profile (Google ID /g/11_24g3s6g)
  googleProfile: "https://www.google.com/search?kgmid=/g/11_24g3s6g&q=Seerat+Parashakti+Foundation",
  phones: [
    { label: "+91 95821 81227", tel: "+919582181227" },
    { label: "+91 93062 64496", tel: "+919306264496" },
  ],
  offices: [
    {
      label: "Head office",
      street: "Nirmal Nagar, opposite Agro Mall, Dev Colony",
      city: "Rohtak",
      postalCode: "124001",
      // opens Google Maps with the route to this address
      directions:
        "https://www.google.com/maps/dir/?api=1&destination=Seerat+Parashakti+Foundation%2C+Nirmal+Nagar%2C+Dev+Colony%2C+Rohtak+124001",
    },
    {
      label: "Also at",
      street: "Sector 81A",
      city: "Gurugram",
      postalCode: "122004",
      directions: "https://www.google.com/maps/dir/?api=1&destination=Sector+81A%2C+Gurugram+122004",
    },
  ],
};

// Choices offered in the contact forms. Drafted for the site: the
// foundation should confirm the help categories and volunteer roles.
export const forms = {
  legalIssues: [
    "Domestic violence",
    "Dowry",
    "Child rights",
    "Maintenance / property",
    "Harassment",
    "Something else",
  ],
  callTimes: ["Morning", "Afternoon", "Evening"],
  involvedKinds: [
    { value: "volunteer", label: "Volunteer" },
    { value: "donate", label: "Donate" },
    { value: "school", label: "Invite you to my school" },
    { value: "other", label: "Something else" },
  ],
  volunteerRoles: ["Field work", "Legal support", "Teaching", "Social media", "Anything"],
  donateTypes: ["Money", "Books & material", "Something else"],
  // from the CSR page copy the foundation sent
  csrAreas: [
    "Education & child empowerment",
    "Women empowerment & gender equality",
    "Community development & social welfare",
    "Environmental sustainability",
    "Healthcare & social awareness",
  ],
  // The partner form is open to anyone, not only companies.
  partnerTypes: ["Company", "Organisation / institution", "Individual"],
  partnerWays: [
    { value: "partner", label: "Partner in an initiative" },
    { value: "fund", label: "Fund an initiative" },
    { value: "csr", label: "CSR partnership" },
  ],
} as const;

export type PartnerWay = (typeof forms.partnerWays)[number]["value"];

export type InvolvedKind = (typeof forms.involvedKinds)[number]["value"];

/** Section links like "#about" need the home path when used on another page. */
export const sectionHref = (href: string, onHome: boolean) =>
  href.startsWith("#") && !onHome ? `/${href}` : href;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Initiatives", href: "#initiatives" },
  { label: "Impact", href: "#impact" },
  { label: "Founders", href: "#founders" },
  { label: "Gallery", href: "#gallery" },
  { label: "Partner", href: "/csr" },
  { label: "Contact", href: "/contact" },
];

// Photos are named by what they actually show (some file names in
// /public don't match their content).
export const photos = {
  schoolTalk: {
    src: "/images/gallery/book-distribution.webp",
    alt: "A foundation member speaking to a hall full of school students",
  },
  childrenStreet: {
    src: "/images/gallery/children-smiles.webp",
    alt: "A volunteer greeting young girls in a neighbourhood lane",
  },
  booksGroup: {
    src: "/images/gallery/community-outreach.webp",
    alt: "Children holding new reading books with a smiling volunteer",
  },
  bookHandover: {
    src: "/images/gallery/field-visit.webp",
    alt: "A volunteer handing a reading book to a woman from the community",
  },
  fieldVisit: {
    src: "/images/founders/nisha-field.webp",
    alt: "Adv. Nisha Rana with children during a field visit",
  },
  neighbourhood: {
    src: "/images/founders/sheetal.webp",
    alt: "A founder with children outside their homes",
    // keep her face in frame when the photo is cropped wide
    focus: "object-top",
  },
  safetySign: {
    src: "/images/gallery/safety-campaign.webp",
    alt: "A volunteer holding a placard reading 'Normalise safety, not harassment'",
    // the placard is at the very top of the frame
    focus: "object-top",
  },
  classroom: {
    src: "/images/gallery/classroom-session.webp",
    alt: "A foundation member addressing a full classroom of students",
    // the speaker stands at the far right of the frame
    focus: "object-right",
  },
  campusGroup: {
    src: "/images/gallery/campus-group.webp",
    alt: "Young women and volunteers standing together outside a college building",
  },
  girlsSmiles: {
    src: "/images/gallery/girls-smiles.webp",
    alt: "Two young girls smiling with their arms around each other",
  },
  bastiOutreach: {
    src: "/images/gallery/basti-outreach.webp",
    alt: "Volunteers with families and the foundation banner in a settlement",
  },
  nightOutreach: {
    src: "/images/gallery/night-outreach.webp",
    alt: "Volunteers holding the foundation banner with children on a winter evening",
  },
  instagramCollage: {
    src: "/images/gallery/school-outreach.webp",
    alt: "A collage of the foundation's awareness posts and outreach photos",
  },
  communityEvening: {
    src: "/images/gallery/community-evening.webp",
    alt: "Volunteers with women, elders and children of a community at dusk",
  },
} as const;

export const pillars = [
  {
    title: "Free Legal Aid",
    photo: photos.classroom,
    desc: "Professional legal counsel and representation at no cost for those in need.",
  },
  {
    title: "Community Outreach",
    photo: photos.bastiOutreach,
    desc: "Grassroots campaigns reaching schools, villages, and underserved areas.",
  },
  {
    title: "Education & Awareness",
    photo: photos.instagramCollage,
    desc: "Knowledge drives on rights, safety, and self-empowerment for all ages.",
  },
  {
    title: "Safety Campaigns",
    photo: photos.safetySign,
    desc: "Advocating for normalising safety over harassment in everyday life.",
  },
];

export const initiatives = [
  {
    title: "Free Legal Aid Camps",
    tag: "Justice",
    description:
      "We organise legal aid camps in underserved communities, providing free consultation and representation to women and families who cannot afford legal services.",
    photo: photos.bastiOutreach,
    tone: "bg-primary",
  },
  {
    title: "Women Safety Awareness",
    tag: "Safety",
    description:
      "Our 'Normalise Safety, Not Harassment' campaign educates communities about women's rights, personal safety, and reporting mechanisms for abuse and harassment.",
    photo: photos.safetySign,
    tone: "bg-accent",
  },
  {
    title: "Children's Education & Welfare",
    tag: "Education",
    description:
      "We visit schools and communities to distribute educational materials, stationery, and essentials, ensuring every child has the tools they need to learn and grow.",
    photo: photos.booksGroup,
    tone: "bg-gold",
  },
  {
    title: "Yes He Can! Campaign",
    tag: "Equality",
    description:
      "Breaking gender stereotypes by encouraging boys and men to participate in household tasks, caregiving, and traditionally 'feminine' roles — because equality starts at home.",
    photo: photos.neighbourhood,
    tone: "bg-primary-dark",
  },
  {
    title: "Every Face Carries a Story",
    tag: "Voices",
    description:
      "A storytelling initiative that documents and shares real stories of resilience from women and children in marginalised communities, amplifying voices that often go unheard.",
    photo: photos.communityEvening,
    tone: "bg-accent",
  },
  {
    title: "Girl Child Day Celebrations",
    tag: "Celebration",
    description:
      "Special events on International Day of the Girl Child and other occasions to celebrate, uplift, and advocate for the rights and futures of girls everywhere.",
    photo: photos.campusGroup,
    tone: "bg-primary",
  },
];

export const impactStats = [
  {
    value: 500,
    suffix: "+",
    label: "Women & Children Reached",
    desc: "Through legal aid camps and awareness drives",
  },
  {
    value: 15,
    suffix: "+",
    label: "Schools Visited",
    desc: "Educating young minds about rights and safety",
  },
  {
    value: 10,
    suffix: "+",
    label: "Campaigns Run",
    desc: "From safety awareness to gender equality",
  },
  {
    value: 50,
    suffix: "+",
    label: "Volunteers",
    desc: "A growing network of changemakers",
  },
];

export const founders = [
  {
    name: "Adv. Pavitra Yadav",
    role: "Director & Co-Founder",
    bio: "An advocate and Ph.D. scholar, Pavitra brings deep legal expertise and academic rigour to the foundation's mission. Her passion for justice drives the foundation's legal aid initiatives.",
    credentials: ["Advocate", "Ph.D. Scholar", "DBA GGM"],
    instagram: "https://www.instagram.com/yaduvanshi_pavitra/",
    photo: "/images/founders/pavitra-office.webp",
  },
  {
    name: "Adv. Sheetal Chauhan",
    role: "Director & Co-Founder",
    bio: "A dedicated social worker and visionary leader, Sheetal's commitment to community welfare and women's empowerment has been instrumental in shaping the foundation's outreach programmes.",
    credentials: ["Advocate", "Social Worker", "Community Leader"],
    instagram: "https://www.instagram.com/ctlchauhan/",
    photo: "/images/founders/sheetal-portrait.webp",
  },
  {
    name: "Adv. Nisha Rana",
    role: "Director & Co-Founder",
    bio: "An advocate and student leader, Nisha combines legal practice with grassroots activism. Her energy and leadership drive the foundation's campaigns for safety and equality.",
    credentials: ["Advocate", "Student Leader"],
    instagram: "https://www.instagram.com/i.nisharana/",
    photo: "/images/founders/nisha-portrait.webp",
  },
];

// Sent by Adv. Pavitra Yadav for the site.
export const founderQuote = {
  parts: [
    { text: "“When a woman knows her rights, she becomes" },
    { text: "a force", className: "italic text-primary" },
    { text: "that no injustice can easily silence.”" },
  ],
  author: "Adv. Pavitra Yadav",
  role: "Director & Co-Founder",
  photo: "/images/founders/pavitra-avatar.webp",
};

export const gallery = [
  { ...photos.safetySign, title: "Normalise Safety", caption: "Taking the safety campaign to the streets" },
  { ...photos.classroom, title: "Classroom Sessions", caption: "Talking rights and safety with students" },
  { ...photos.girlsSmiles, title: "Spreading Smiles", caption: "Building bonds with children through love and care" },
  { ...photos.bastiOutreach, title: "On the Ground", caption: "Meeting families where they live" },
  { ...photos.schoolTalk, title: "School Outreach Programme", caption: "Educating students about their rights" },
  { ...photos.booksGroup, title: "Book Distribution Drive", caption: "'All in One' reading books for children" },
  { ...photos.campusGroup, title: "Campus Connect", caption: "Young women leading the conversation" },
  { ...photos.nightOutreach, title: "Winter Outreach", caption: "Showing up, even on the coldest evenings" },
  { ...photos.fieldVisit, title: "Field Visit", caption: "Understanding the needs of underserved communities" },
  { ...photos.communityEvening, title: "Community Connect", caption: "Every face carries a story" },
];

export const waysToHelp = [
  {
    title: "Volunteer",
    desc: "Join our team and make a direct impact in communities that need it most.",
    tag: "Give time",
    action: "Sign up to volunteer",
    photo: photos.nightOutreach,
  },
  {
    title: "Donate",
    desc: "Your contribution directly funds legal aid, education materials, and community camps.",
    tag: "Give support",
    action: "Offer support",
    photo: photos.schoolTalk,
  },
  {
    title: "Spread the Word",
    desc: "Follow us, share our posts, and help us reach more people who need support.",
    tag: "Give a voice",
    action: "Follow on Instagram",
    photo: photos.safetySign,
  },
];

export const marqueeWords = [
  "Free Legal Aid",
  "Women Safety",
  "Child Education",
  "Yes He Can!",
  "Every Face Carries a Story",
  "Girl Child Day",
  "Normalise Safety, Not Harassment",
];

// CSR page: the foundation's own copy, word for word. There are no photos
// yet for the environment and healthcare work, so those use icons.
export const csr = {
  // From the team's WhatsApp notes (05/12/26), confirmed by the team on 10/12/26.
  lookingFor: "We are looking for CSR partners and funding support for our work.",
  waysLead:
    "This is open to everyone who wants to be part of the change: companies, institutions, groups and individuals.",
  // Short badges under the hero buttons.
  registration: ["Section 8 company", "12A & 80G (provisional)", "NGO Darpan registered"],
  // From the documents the team shared on 10/12/26: Form 10AC orders for 12A
  // and 80G (provisional, 04-12-2025, AY 2026-27 to 2028-29) and the NGO Darpan
  // profile. CSR-1 is not done yet, so it is not listed. Don't publish the
  // documents themselves: the Darpan profile has the directors' personal details.
  // CSR-1 needs the foundation to be 3 years old. This line was approved word for
  // word by Adv. Pavitra Yadav on 15/12/26: don't reword it without asking.
  csr1Note:
    "CSR-1 registration will be possible once the foundation completes 3 years. Until then, companies can support our work through 80G-eligible donations and partnerships.",
  registrationDetails: [
    // Corrected by the team on 15/12/26: the licence number is 175353 (Section 8
    // licence), and 138074 is only the tail of the CIN (Certificate of Incorporation).
    { label: "Section 8 licence", value: "No. 175353", note: "Companies Act, 2013" },
    { label: "CIN", value: "U88900HR2025NPL138074", note: "Ministry of Corporate Affairs, 07-11-2025" },
    { label: "12A", value: "ABRCS7753FE20251", note: "Provisional registration, AY 2026-27 to 2028-29" },
    { label: "80G", value: "ABRCS7753FF20251", note: "Provisional approval, AY 2026-27 to 2028-29" },
    { label: "NGO Darpan ID", value: "HR/2025/0895733", note: "NITI Aayog" },
  ],
  // The people to contact for CSR, as named by the team on 10/12/26.
  contacts: [
    { name: "Adv. Nisha Rana", role: "Director & Co-Founder", label: "+91 93062 64496", tel: "+919306264496" },
    { name: "Adv. Pavitra Yadav", role: "Director & Co-Founder", label: "+91 95821 81227", tel: "+919582181227" },
  ],
  ways: [
    {
      way: "partner",
      title: "Work with us",
      desc: "Join one of our initiatives as a partner and work alongside our team on the ground.",
      cta: "Partner in an initiative",
    },
    {
      way: "fund",
      title: "Fund an initiative",
      desc: "Can’t take part yourself? Support an initiative with funds and help it reach more people.",
      cta: "Fund an initiative",
    },
    {
      way: "csr",
      title: "CSR partnership",
      desc: "For companies: support our existing initiatives or develop a collaborative CSR project with us.",
      cta: "Discuss CSR",
    },
  ],
  intro: [
    "At Seerat Parashakti Foundation, we believe that sustainable social transformation begins with a shared commitment to humanity, inclusion, and responsible development.",
    "We strive to bridge the gap between social needs and meaningful action by working towards the empowerment of underserved communities. Through strategic collaborations with corporates, institutions, and socially responsible organisations, we aim to create initiatives that foster dignity, opportunity, equality, and lasting change.",
  ],
  pullQuote:
    "We welcome CSR partnerships that go beyond financial contributions — partnerships that create measurable impact, strengthen communities, and contribute to a more equitable and sustainable future.",
  // Legal aid & awareness added on the team's request (15/12/26). Its text is
  // drafted from the site's own legal-aid copy, not written by the client.
  areas: [
    {
      title: "Legal Aid & Legal Awareness",
      desc: "Providing free legal counsel and support to women and families who cannot afford it, and running legal aid camps and awareness drives on rights, safety, and the law.",
      photo: photos.schoolTalk,
      icon: "legal",
    },
    {
      title: "Education & Child Empowerment",
      desc: "Creating opportunities for children from underserved backgrounds through educational support, learning resources, and initiatives that nurture knowledge, confidence, and potential.",
      photo: photos.classroom,
      icon: "education",
    },
    {
      title: "Women Empowerment & Gender Equality",
      desc: "Advancing women’s dignity, empowerment, awareness, and access to opportunities through community-based initiatives and capacity-building programmes.",
      photo: photos.safetySign,
      icon: "women",
    },
    {
      title: "Community Development & Social Welfare",
      desc: "Supporting vulnerable and underserved communities through welfare initiatives, essential resource distribution, and programmes that promote social inclusion and human dignity.",
      photo: photos.bastiOutreach,
      icon: "community",
    },
    {
      title: "Environmental Sustainability",
      desc: "Promoting environmental responsibility through plantation drives, cleanliness campaigns, waste-awareness initiatives, and community participation in sustainable practices.",
      photo: null,
      icon: "environment",
    },
    {
      title: "Healthcare & Social Awareness",
      desc: "Facilitating community awareness initiatives focused on health, hygiene, preventive care, and responsible social behaviour.",
      photo: null,
      icon: "health",
    },
  ],
  approachLead: "We believe that effective CSR is built on collaboration, accountability, and a shared vision.",
  approach: [
    "Need-based and community-oriented interventions",
    "Collaborative project planning and implementation",
    "Responsible utilisation of resources",
    "Transparent communication and reporting",
    "Sustainable and measurable social outcomes",
  ],
  approachClose:
    "We aspire to build partnerships that create meaningful value for communities while aligning with the broader vision of inclusive and sustainable development.",
  partner: [
    "We invite corporates, businesses, and institutions to join us in our journey towards a more compassionate, empowered, and inclusive society.",
    "Whether through supporting existing initiatives or developing collaborative CSR projects, your partnership can help translate social responsibility into tangible action.",
    "Together, let us create opportunities, empower communities, and build a future where every individual has the opportunity to thrive.",
  ],
} as const;

export type CsrIcon = (typeof csr.areas)[number]["icon"];
