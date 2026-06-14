/**
 * @typedef {"mr" | "en"} Locale
 *
 * @typedef {Object} LocalizedText
 * @property {string} mr
 * @property {string} en
 *
 * @typedef {Object} JobPosting
 * @property {number} id
 * @property {string} slug
 * @property {string} organization
 * @property {string} organizationShort
 * @property {LocalizedText} title
 * @property {LocalizedText} location
 * @property {string[]} districts
 * @property {string[]} educationKeys
 * @property {string[]} typeKeys
 * @property {string[]} categoryKeys
 * @property {string} education
 * @property {string} salary
 * @property {string} icon
 * @property {string} iconBg
 * @property {number} vacancies
 * @property {string} datePosted
 * @property {string} lastDate
 * @property {boolean} isNew
 * @property {boolean} isUrgent
 * @property {boolean} isVerified
 * @property {boolean} isSponsored
 * @property {string} employmentType
 */

export const supportedLocales = ["mr", "en"];

export const portalCopy = {
  mr: {
    appName: "नोकरी महाराष्ट्र",
    tagline: "सरकारी व खाजगी नोकऱ्या",
    searchPlaceholder: "नोकरी, विभाग, जिल्हा शोधा...",
    newNotice: "नवीन: MPSC राज्यसेवा 2026 परीक्षा जाहिरात प्रकाशित झाली!",
    quickActions: "झटपट कृती",
    filterTitle: "नोकरी शोधा",
    educationLabel: "शिक्षण",
    districtLabel: "जिल्हा",
    typeLabel: "नोकरी प्रकार",
    filterButton: "शोधा",
    browseByDepartment: "विभागानुसार",
    latestJobs: "ताज्या नोकऱ्या",
    seeAll: "सर्व पहा",
    promoTitle: "महाराष्ट्र शासन नोकऱ्या",
    promoSub: "1,200+ सरकारी पदे उपलब्ध",
    lastDate: "अर्ज शेवटची तारीख",
    applyButton: "अर्ज करा",
    vacancies: "पद",
    sponsored: "Sponsored",
    verified: "Verified",
    new: "NEW",
    saveJob: "नोकरी जतन करा",
    savedJob: "जतन केलेली नोकरी",
    toastSaved: "नोकरी जतन केली",
    toastRemoved: "नोकरी काढली",
    noJobsTitle: "नोकऱ्या सापडल्या नाहीत",
    noJobsText: "फिल्टर बदलून पुन्हा शोधा.",
    navHome: "मुख्यपृष्ठ",
    navSaved: "जतन",
    navWhatsApp: "अलर्ट",
    navProfile: "प्रोफाइल",
    searchAria: "महाराष्ट्र नोकऱ्या शोधा",
    voiceSearch: "व्हॉइस शोध लवकरच उपलब्ध",
  },
  en: {
    appName: "Nokari Maharashtra",
    tagline: "Govt & Private Jobs",
    searchPlaceholder: "Search jobs, dept, district...",
    newNotice: "New: MPSC State Service 2026 exam notification published!",
    quickActions: "Quick Actions",
    filterTitle: "Search Jobs",
    educationLabel: "Education",
    districtLabel: "District",
    typeLabel: "Job Type",
    filterButton: "Search",
    browseByDepartment: "By Department",
    latestJobs: "Latest Jobs",
    seeAll: "See All",
    promoTitle: "Maharashtra Govt Jobs",
    promoSub: "1,200+ government posts available",
    lastDate: "Last Date to Apply",
    applyButton: "Apply Now",
    vacancies: "Posts",
    sponsored: "Sponsored",
    verified: "Verified",
    new: "NEW",
    saveJob: "Save job",
    savedJob: "Saved job",
    toastSaved: "Job saved",
    toastRemoved: "Job removed",
    noJobsTitle: "No jobs found",
    noJobsText: "Try changing your filters.",
    navHome: "Home",
    navSaved: "Saved",
    navWhatsApp: "Alerts",
    navProfile: "Profile",
    searchAria: "Search Maharashtra jobs",
    voiceSearch: "Voice search coming soon",
  },
};

export const quickActions = [
  {
    id: "results",
    href: "/?category=results",
    icon: "📋",
    label: { mr: "निकाल", en: "Results" },
    helper: { mr: "128 नवीन", en: "128 New" },
    tone: "results",
  },
  {
    id: "admit-card",
    href: "/?type=all",
    icon: "🎫",
    label: { mr: "प्रवेशपत्र", en: "Admit Card" },
    helper: { mr: "45 उपलब्ध", en: "45 Available" },
    tone: "admit",
  },
  {
    id: "new-jobs",
    href: "/?category=new-jobs",
    icon: "💼",
    label: { mr: "नवीन जाहिराती", en: "New Jobs" },
    helper: { mr: "312 आज", en: "312 Today" },
    tone: "newJobs",
  },
  {
    id: "district",
    href: "/?category=district",
    icon: "📍",
    label: { mr: "माझा जिल्हा", en: "My District" },
    helper: { mr: "89 जिल्हा", en: "89 Near Me" },
    tone: "district",
  },
];

export const departments = [
  { id: "revenue", icon: "🏛️", label: { mr: "महसूल विभाग", en: "Revenue" } },
  { id: "police", icon: "🚔", label: { mr: "पोलीस", en: "Police" } },
  { id: "health", icon: "🏥", label: { mr: "आरोग्य", en: "Health" } },
  { id: "education", icon: "🎓", label: { mr: "शिक्षण", en: "Education" } },
  { id: "agriculture", icon: "🌾", label: { mr: "कृषी", en: "Agriculture" } },
  { id: "energy", icon: "⚡", label: { mr: "ऊर्जा", en: "Energy" } },
  { id: "pwd", icon: "🏗️", label: { mr: "बांधकाम", en: "PWD" } },
];

export const categoryOptions = [
  { id: "all", label: { mr: "सर्व", en: "All" } },
  { id: "govt", label: { mr: "सरकारी", en: "Govt" } },
  { id: "banking", label: { mr: "बँकिंग", en: "Banking" } },
  { id: "railway", label: { mr: "रेल्वे", en: "Railway" } },
  { id: "health", label: { mr: "आरोग्य", en: "Health" } },
  { id: "education", label: { mr: "शिक्षण", en: "Education" } },
];

export const educationOptions = [
  { id: "all", label: { mr: "सर्व शिक्षण", en: "All Education" } },
  { id: "10th", label: { mr: "10वी उत्तीर्ण", en: "10th Pass" } },
  { id: "12th", label: { mr: "12वी उत्तीर्ण", en: "12th Pass" } },
  { id: "graduate", label: { mr: "पदवीधर", en: "Graduate" } },
  { id: "postgraduate", label: { mr: "पदव्युत्तर", en: "Post Graduate" } },
  { id: "iti-diploma", label: { mr: "ITI / Diploma", en: "ITI / Diploma" } },
];

export const districtOptions = [
  { id: "all", label: { mr: "सर्व जिल्हे", en: "All Districts" } },
  { id: "mumbai", label: { mr: "मुंबई", en: "Mumbai" } },
  { id: "pune", label: { mr: "पुणे", en: "Pune" } },
  { id: "nashik", label: { mr: "नाशिक", en: "Nashik" } },
  { id: "nagpur", label: { mr: "नागपूर", en: "Nagpur" } },
  { id: "aurangabad", label: { mr: "औरंगाबाद", en: "Aurangabad" } },
  { id: "kolhapur", label: { mr: "कोल्हापूर", en: "Kolhapur" } },
  { id: "satara", label: { mr: "सातारा", en: "Satara" } },
];

export const typeOptions = [
  { id: "all", label: { mr: "सर्व प्रकार", en: "All Types" } },
  { id: "govt", label: { mr: "सरकारी", en: "Govt" } },
  { id: "semi-govt", label: { mr: "निमसरकारी", en: "Semi-Govt" } },
  { id: "private", label: { mr: "खाजगी", en: "Private" } },
  { id: "banking", label: { mr: "बँकिंग", en: "Banking" } },
  { id: "railway", label: { mr: "रेल्वे", en: "Railway" } },
];

/** @type {JobPosting[]} */
export const jobPostings = [
  {
    id: 1,
    slug: "mpsc-state-service-exam-2026",
    organization: "Maharashtra Public Service Commission",
    organizationShort: "MPSC",
    title: { mr: "राज्यसेवा परीक्षा 2026", en: "State Service Exam 2026" },
    icon: "🏛️",
    iconBg: "#eff6ff",
    vacancies: 796,
    location: { mr: "महाराष्ट्र सर्व", en: "All Maharashtra" },
    districts: ["mumbai", "pune", "nagpur", "nashik", "satara"],
    education: "Graduation",
    educationKeys: ["graduate", "postgraduate"],
    salary: "₹56,100+",
    datePosted: "2026-06-10",
    lastDate: "2026-07-15",
    isNew: true,
    isUrgent: false,
    isVerified: true,
    isSponsored: false,
    typeKeys: ["govt"],
    categoryKeys: ["govt", "results", "new-jobs"],
    employmentType: "FULL_TIME",
  },
  {
    id: 2,
    slug: "maharashtra-police-recruitment-2026",
    organization: "Maharashtra Police Recruitment",
    organizationShort: "MH Police",
    title: { mr: "पोलीस भरती 2026", en: "Police Recruitment 2026" },
    icon: "🚔",
    iconBg: "#f0fdf4",
    vacancies: 17471,
    location: { mr: "नागपूर, पुणे, मुंबई", en: "Nagpur, Pune, Mumbai" },
    districts: ["nagpur", "pune", "mumbai"],
    education: "12th Pass",
    educationKeys: ["12th"],
    salary: "₹41,800+",
    datePosted: "2026-06-12",
    lastDate: "2026-06-25",
    isNew: true,
    isUrgent: true,
    isVerified: true,
    isSponsored: false,
    typeKeys: ["govt"],
    categoryKeys: ["govt", "new-jobs"],
    employmentType: "FULL_TIME",
  },
  {
    id: 3,
    slug: "nhm-maharashtra-cho-recruitment-2026",
    organization: "National Health Mission - Maharashtra",
    organizationShort: "NHM Maharashtra",
    title: { mr: "CHO भरती 2026", en: "Community Health Officer" },
    icon: "🏥",
    iconBg: "#fff1f2",
    vacancies: 3382,
    location: { mr: "ग्रामीण महाराष्ट्र", en: "Rural Maharashtra" },
    districts: ["nashik", "satara", "kolhapur", "aurangabad"],
    education: "B.Sc Nursing / BAMS",
    educationKeys: ["graduate"],
    salary: "₹25,000+",
    datePosted: "2026-06-08",
    lastDate: "2026-06-20",
    isNew: false,
    isUrgent: true,
    isVerified: true,
    isSponsored: false,
    typeKeys: ["govt", "semi-govt"],
    categoryKeys: ["govt", "health"],
    employmentType: "FULL_TIME",
  },
  {
    id: 4,
    slug: "maharashtra-gramin-bank-officer-recruitment",
    organization: "Maharashtra Gramin Bank",
    organizationShort: "MGB",
    title: { mr: "बँक ऑफिसर भरती", en: "Bank Officer Recruitment" },
    icon: "🏦",
    iconBg: "#fffbeb",
    vacancies: 1432,
    location: { mr: "औरंगाबाद, नाशिक", en: "Aurangabad, Nashik" },
    districts: ["aurangabad", "nashik"],
    education: "Graduation",
    educationKeys: ["graduate"],
    salary: "₹36,000+",
    datePosted: "2026-06-05",
    lastDate: "2026-07-20",
    isNew: false,
    isUrgent: false,
    isVerified: true,
    isSponsored: true,
    typeKeys: ["banking"],
    categoryKeys: ["banking", "district"],
    employmentType: "FULL_TIME",
  },
  {
    id: 5,
    slug: "zilla-parishad-nashik-recruitment-2026",
    organization: "Zilla Parishad Nashik",
    organizationShort: "ZP Nashik",
    title: { mr: "जिल्हा परिषद भरती 2026", en: "ZP Nashik Recruitment" },
    icon: "🏢",
    iconBg: "#f3e8ff",
    vacancies: 524,
    location: { mr: "नाशिक जिल्हा", en: "Nashik District" },
    districts: ["nashik"],
    education: "10th / 12th Pass",
    educationKeys: ["10th", "12th"],
    salary: "₹19,900+",
    datePosted: "2026-06-01",
    lastDate: "2026-06-18",
    isNew: false,
    isUrgent: true,
    isVerified: true,
    isSponsored: false,
    typeKeys: ["govt"],
    categoryKeys: ["govt", "district"],
    employmentType: "FULL_TIME",
  },
  {
    id: 6,
    slug: "maharashtra-teacher-recruitment-2026",
    organization: "Maharashtra SSC Board",
    organizationShort: "MSCERT",
    title: { mr: "शिक्षक भरती 2026", en: "Teacher Recruitment 2026" },
    icon: "🎓",
    iconBg: "#f0fdf4",
    vacancies: 890,
    location: { mr: "महाराष्ट्र", en: "Maharashtra" },
    districts: ["pune", "mumbai", "satara", "kolhapur"],
    education: "B.Ed / D.El.Ed",
    educationKeys: ["graduate", "iti-diploma"],
    salary: "₹38,600+",
    datePosted: "2026-06-11",
    lastDate: "2026-08-01",
    isNew: true,
    isUrgent: false,
    isVerified: true,
    isSponsored: false,
    typeKeys: ["govt"],
    categoryKeys: ["govt", "education", "new-jobs"],
    employmentType: "FULL_TIME",
  },
];
