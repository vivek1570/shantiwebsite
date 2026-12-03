// ============================================================================
// SITE DATA — the permanent content of the website.
//
// ▸ Things that change OFTEN (news, events, gallery photos, shop items, food
//   menu, holidays, announcement banner) are NOT edited here. They live in the
//   Google Sheet and are managed from the Admin panel (/admin).
//   The `fallback*` lists at the bottom are only shown if the Sheet is not
//   connected yet.
// ▸ Things that change RARELY (school details, story, programs, bank details,
//   committee, FAQ) are edited here. After editing, push to GitHub and the site
//   rebuilds automatically. See WEBSITE_GUIDE.md.
//
// Every English text has a Malayalam twin ending in "Ml".
// Replace anything marked [TO BE VERIFIED] with real information.
// ============================================================================

export const schoolInfo = {
  currentName: "P. Balakrishnan Master Memorial Special School",
  currentNameMl: "പി. ബാലകൃഷ്ണൻ മാസ്റ്റർ മെമ്മോറിയൽ സ്‌പെഷ്യൽ സ്‌കൂൾ",
  /** The name most people in Vettom know the school by. Shown as the main brand name. */
  popularName: "Shanti Special School",
  popularNameMl: "ശാന്തി സ്‌പെഷ്യൽ സ്‌കൂൾ",
  historicalName: "Santhi Special School",
  historicalNameMl: "ശാന്തി സ്‌പെഷ്യൽ സ്‌കൂൾ",
  location: "Vettom",
  locationMl: "വെട്ടം",
  district: "Malappuram",
  districtMl: "മലപ്പുറം",
  state: "Kerala, India",
  stateMl: "കേരളം, ഇന്ത്യ",
  pincode: "676102",
  fullAddress: "Vettam PO, Tirur, Malappuram District, Kerala 676102, India",
  fullAddressMl: "വെട്ടം പി.ഒ., തിരൂർ, മലപ്പുറം ജില്ല, കേരളം 676102, ഇന്ത്യ",
  foundedYear: 2002,
  foundedDate: "2 September 2002",
  foundedDateMl: "2002 സെപ്റ്റംബർ 2",
  initialStudents: 7,
  motto: "Care the Life... Share the Pain",
  mottoMl: "ജീവിതത്തെ പരിപാലിക്കുക... വേദന പങ്കിടുക",
  tagline: "Creating opportunities, nurturing abilities and building an inclusive community.",
  taglineMl: "അവസരങ്ങൾ സൃഷ്ടിക്കുന്നു, കഴിവുകൾ വളർത്തുന്നു, സമഗ്ര സമൂഹം കെട്ടിപ്പടുക്കുന്നു.",
  registration: "Edn/mpm/38/05",
  taxExemption: "Income Tax 80G Exemption",
  organization: "Vettam Kalasamskarika Vedi",
  organizationMl: "വെട്ടം കലാസാംസ്‌കാരിക വേദി",
  /** Main phone shown on the website. Leave "" to fall back to the Secretary's number. */
  phone: "",
  /** Leave "" to hide the email button. */
  email: "",
  /** WhatsApp number with country code, digits only (e.g. "919447830972"). Can also be set in the Google Sheet. */
  whatsapp: "",
  openingHours: "Monday – Saturday, 9:00 AM – 4:00 PM [TO BE VERIFIED]",
  openingHoursMl: "തിങ്കൾ – ശനി, രാവിലെ 9:00 – വൈകിട്ട് 4:00 [സ്ഥിരീകരിക്കേണ്ടത്]",
  /** Approximate coordinates of Vettom. Replace with the exact pin from Google Maps. */
  geo: { lat: 10.8889, lng: 75.9089 },
  googleMapsEmbed:
    "https://www.google.com/maps?q=Vettom,+Tirur,+Kerala+676102&output=embed",
  googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Vettom%2C+Tirur%2C+Kerala+676102",
  /** Social media links — leave "" to hide. */
  social: {
    facebook: "",
    instagram: "",
    youtube: "",
  },
};

export const bankDetails = [
  {
    bankName: "State Bank of India, Tirur",
    accountName: "[TO BE VERIFIED]",
    accountNumber: "32083863485",
    ifscCode: "SBIN0000262",
  },
  {
    bankName: "Kerala Gramin Bank, Vettom",
    accountName: "[TO BE VERIFIED]",
    accountNumber: "40650101065165",
    ifscCode: "KLGB0040650",
  },
];

export const management = [
  {
    name: "C.K. Abubackar Haji",
    nameMl: "സി.കെ. അബൂബക്കർ ഹാജി",
    position: "Secretary",
    positionMl: "സെക്രട്ടറി",
    phone: "9447830972",
    photo: "", // e.g. "secretary" after adding photos/secretary.jpg and running `npm run images`
  },
  {
    name: "P.P. Shashumaster",
    nameMl: "പി.പി. ഷഷുമാസ്റ്റർ",
    position: "Acting Chairman",
    positionMl: "ആക്ടിംഗ് ചെയർമാൻ",
    phone: "9846553178",
    photo: "",
  },
  {
    name: "Krishnan Karukayil",
    nameMl: "കൃഷ്ണൻ കരുകയിൽ",
    position: "Convener",
    positionMl: "കൺവീനർ",
    phone: "9961725256",
    photo: "",
  },
];

/** Add teachers / therapists here once the school confirms names (and consent to publish). */
export const staff: {
  name: string;
  nameMl: string;
  position: string;
  positionMl: string;
  photo: string;
}[] = [];

export const staffRoles = [
  { en: "Special Educators", ml: "സ്‌പെഷ്യൽ എഡ്യൂക്കേറ്റർമാർ", icon: "📚" },
  { en: "Physiotherapists", ml: "ഫിസിയോതെറാപ്പിസ്റ്റുകൾ", icon: "🏃" },
  { en: "Speech Therapists", ml: "സ്‌പീച്ച് തെറാപ്പിസ്റ്റുകൾ", icon: "🗣️" },
  { en: "Vocational Trainers", ml: "വൊക്കേഷണൽ ട്രെയിനർമാർ", icon: "🧵" },
  { en: "Caregivers & Ayahs", ml: "പരിചാരകർ", icon: "🤝" },
  { en: "Drivers & Support Staff", ml: "ഡ്രൈവർമാരും സഹായ ജീവനക്കാരും", icon: "🚌" },
];

export const timeline = [
  {
    year: "2002",
    title: "The Beginning",
    titleMl: "ആരംഭം",
    description:
      "Santhi Special School was established on 2 September 2002 in a single room of the two-storey building of Vettam Kalasamskarika Vedi, with just seven children.",
    descriptionMl:
      "2002 സെപ്റ്റംബർ 2-ന് വെട്ടം കലാസാംസ്‌കാരിക വേദിയുടെ ഇരുനില കെട്ടിടത്തിലെ ഒരു മുറിയിൽ ഏഴ് കുട്ടികളുമായി ശാന്തി സ്‌പെഷ്യൽ സ്‌കൂൾ സ്ഥാപിതമായി.",
  },
  {
    year: "Early years",
    title: "Recognition & 80G",
    titleMl: "അംഗീകാരവും 80G-യും",
    description:
      "Registered as Edn/mpm/38/05. Donations to the school became eligible for Income Tax 80G exemption. (Year to be confirmed.)",
    descriptionMl:
      "Edn/mpm/38/05 ആയി രജിസ്റ്റർ ചെയ്തു. സംഭാവനകൾക്ക് 80G ആദായ നികുതി ഇളവ് ലഭിച്ചു. (വർഷം സ്ഥിരീകരിക്കേണ്ടതുണ്ട്.)",
  },
  {
    year: "Growth",
    title: "Therapy & Vocational Training",
    titleMl: "തെറാപ്പിയും തൊഴിൽ പരിശീലനവും",
    description:
      "Physiotherapy, speech therapy, yoga and music were introduced, along with vocational units such as tailoring, carpet making, craft jewellery and cleaning-product preparation.",
    descriptionMl:
      "ഫിസിയോതെറാപ്പി, സ്പീച്ച് തെറാപ്പി, യോഗ, സംഗീതം എന്നിവയും തയ്യൽ, കാർപ്പെറ്റ്, ആഭരണ നിർമ്മാണം, ശുചീകരണ ഉൽപ്പന്ന നിർമ്മാണം തുടങ്ങിയ തൊഴിൽ യൂണിറ്റുകളും ആരംഭിച്ചു.",
  },
  {
    year: "Today",
    title: "P. Balakrishnan Master Memorial Special School",
    titleMl: "പി. ബാലകൃഷ്ണൻ മാസ്റ്റർ മെമ്മോറിയൽ സ്‌പെഷ്യൽ സ്‌കൂൾ",
    description:
      "A full campus with classrooms, therapy and activity halls, a vocational unit and school buses — still free for every family, still run by the community.",
    descriptionMl:
      "ക്ലാസ് മുറികൾ, തെറാപ്പി-പ്രവർത്തന ഹാളുകൾ, തൊഴിൽ യൂണിറ്റ്, സ്‌കൂൾ ബസുകൾ എന്നിവയുള്ള കാമ്പസ് — ഇന്നും എല്ലാ കുടുംബങ്ങൾക്കും സൗജന്യം, ഇന്നും സമൂഹം നടത്തുന്നത്.",
  },
];

export const programs = [
  {
    name: "Special Education",
    nameMl: "സ്‌പെഷ്യൽ വിദ്യാഭ്യാസം",
    icon: "📖",
    description:
      "Individual learning plans that build reading, writing, numbers and everyday understanding at each student's own pace.",
    descriptionMl:
      "ഓരോ വിദ്യാർത്ഥിയുടെയും വേഗതയ്ക്കനുസരിച്ച് വായന, എഴുത്ത്, കണക്ക്, ദൈനംദിന അറിവ് എന്നിവ വളർത്തുന്ന വ്യക്തിഗത പഠന പദ്ധതികൾ.",
    category: "education",
  },
  {
    name: "Life Skills",
    nameMl: "ജീവിത നൈപുണ്യം",
    icon: "🌱",
    description:
      "Self-care, eating, dressing, money handling and safety — the skills that build independence at home and in the community.",
    descriptionMl:
      "സ്വയം പരിചരണം, ഭക്ഷണം, വസ്ത്രധാരണം, പണം കൈകാര്യം ചെയ്യൽ, സുരക്ഷ — വീട്ടിലും സമൂഹത്തിലും സ്വാതന്ത്ര്യം നൽകുന്ന കഴിവുകൾ.",
    category: "education",
  },
  {
    name: "Physiotherapy",
    nameMl: "ഫിസിയോതെറാപ്പി",
    icon: "🏃",
    description: "Improving mobility, strength, balance and coordination with regular guided sessions.",
    descriptionMl: "ചലനശേഷി, ശക്തി, സന്തുലനം, ഏകോപനം എന്നിവ മെച്ചപ്പെടുത്തുന്ന പതിവ് സെഷനുകൾ.",
    category: "therapy",
  },
  {
    name: "Speech Therapy",
    nameMl: "സ്‌പീച്ച് തെറാപ്പി",
    icon: "🗣️",
    description: "Helping every student communicate — through speech, signs, pictures or gestures.",
    descriptionMl: "സംസാരം, ആംഗ്യം, ചിത്രങ്ങൾ എന്നിവയിലൂടെ ഓരോ വിദ്യാർത്ഥിയെയും ആശയവിനിമയം നടത്താൻ സഹായിക്കുന്നു.",
    category: "therapy",
  },
  {
    name: "Occupational & Behaviour Support",
    nameMl: "ഒക്കുപ്പേഷണൽ & പെരുമാറ്റ പിന്തുണ",
    icon: "✋",
    description: "Fine-motor work, sensory activities and calm, structured behaviour support.",
    descriptionMl: "സൂക്ഷ്മ ചലന പരിശീലനം, ഇന്ദ്രിയ പ്രവർത്തനങ്ങൾ, ക്രമീകൃത പെരുമാറ്റ പിന്തുണ.",
    category: "therapy",
  },
  {
    name: "Vocational Training",
    nameMl: "തൊഴിൽ പരിശീലനം",
    icon: "🧵",
    description:
      "Tailoring, craft, carpet making, cleaning-product preparation and agro activities — real skills and real products.",
    descriptionMl:
      "തയ്യൽ, കരകൗശലം, കാർപ്പെറ്റ് നിർമ്മാണം, ശുചീകരണ ഉൽപ്പന്ന നിർമ്മാണം, കൃഷി — യഥാർത്ഥ കഴിവുകൾ, യഥാർത്ഥ ഉൽപ്പന്നങ്ങൾ.",
    category: "vocational",
  },
  {
    name: "Arts, Music & Yoga",
    nameMl: "കല, സംഗീതം & യോഗ",
    icon: "🎨",
    description: "Drawing, music, dance, yoga and sports for joy, confidence and good health.",
    descriptionMl: "സന്തോഷത്തിനും ആത്മവിശ്വാസത്തിനും ആരോഗ്യത്തിനുമായി ചിത്രരചന, സംഗീതം, നൃത്തം, യോഗ, കായികം.",
    category: "activities",
  },
  {
    name: "Transport & Meals",
    nameMl: "യാത്രയും ഭക്ഷണവും",
    icon: "🚌",
    description:
      "School buses bring students from surrounding areas, and meals are served at school — much of it sponsored by well-wishers.",
    descriptionMl:
      "സമീപ പ്രദേശങ്ങളിൽ നിന്ന് സ്‌കൂൾ ബസുകൾ വിദ്യാർത്ഥികളെ കൊണ്ടുവരുന്നു; സ്‌കൂളിൽ ഭക്ഷണവും നൽകുന്നു — പലതും സുമനസ്സുകളുടെ സ്‌പോൺസർഷിപ്പിൽ.",
    category: "care",
  },
];

/** Numbers on the home page. Students / staff counts can be overridden from the Google Sheet "Settings" tab. */
export const statistics = [
  { value: "2002", label: "Serving since", labelMl: "മുതൽ സേവനത്തിൽ" },
  { value: "7", label: "Students on day one", labelMl: "ആദ്യ ദിനത്തിലെ വിദ്യാർത്ഥികൾ" },
  { value: "₹0", label: "Fees for families", labelMl: "കുടുംബങ്ങൾക്ക് ഫീസ്" },
  { value: "80G", label: "Tax-exempt donations", labelMl: "നികുതി ഇളവുള്ള സംഭാവന" },
];

export const faqItems = [
  {
    question: "Is education free at the school?",
    questionMl: "സ്‌കൂളിലെ വിദ്യാഭ്യാസം സൗജന്യമാണോ?",
    answer:
      "Yes. The school is a charitable institution and does not charge families. It runs on the support of Vettam Kalasamskarika Vedi, the community and well-wishers.",
    answerMl:
      "അതെ. സ്‌കൂൾ ഒരു ജീവകാരുണ്യ സ്ഥാപനമാണ്, കുടുംബങ്ങളിൽ നിന്ന് ഫീസ് ഈടാക്കുന്നില്ല. വെട്ടം കലാസാംസ്‌കാരിക വേദിയുടെയും സമൂഹത്തിന്റെയും സുമനസ്സുകളുടെയും പിന്തുണയിലാണ് പ്രവർത്തനം.",
  },
  {
    question: "Who can join the school?",
    questionMl: "സ്‌കൂളിൽ ആർക്കൊക്കെ ചേരാം?",
    answer:
      "Children and young people with intellectual and developmental disabilities. Please call the school to discuss admission, age groups and transport.",
    answerMl:
      "ബൗദ്ധിക-വികസന വെല്ലുവിളികളുള്ള കുട്ടികൾക്കും യുവജനങ്ങൾക്കും. പ്രവേശനം, പ്രായം, യാത്രാസൗകര്യം എന്നിവയ്ക്ക് സ്‌കൂളിനെ വിളിക്കുക.",
  },
  {
    question: "How do I sponsor a meal?",
    questionMl: "ഭക്ഷണം എങ്ങനെ സ്‌പോൺസർ ചെയ്യാം?",
    answer:
      "Open the 'Sponsor a Meal' page, pick a free breakfast or lunch slot on the calendar, choose the menu and enter your name and phone. The school will call you to confirm.",
    answerMl:
      "'ഭക്ഷണം സ്‌പോൺസർ ചെയ്യൂ' പേജ് തുറന്ന് കലണ്ടറിൽ ഒഴിവുള്ള പ്രാതൽ/ഉച്ചഭക്ഷണ സ്ലോട്ട് തിരഞ്ഞെടുക്കുക, മെനു തിരഞ്ഞെടുത്ത് പേരും ഫോണും നൽകുക. സ്‌കൂൾ നിങ്ങളെ വിളിച്ച് സ്ഥിരീകരിക്കും.",
  },
  {
    question: "How can I donate money?",
    questionMl: "എനിക്ക് എങ്ങനെ പണം സംഭാവന ചെയ്യാം?",
    answer:
      "By bank transfer (or UPI, where shown) to the school's accounts at State Bank of India, Tirur or Kerala Gramin Bank, Vettom. Donations are eligible for 80G tax exemption — ask the school for a receipt.",
    answerMl:
      "സ്റ്റേറ്റ് ബാങ്ക് ഓഫ് ഇന്ത്യ (തിരൂർ), കേരള ഗ്രാമിൻ ബാങ്ക് (വെട്ടം) അക്കൗണ്ടുകളിലേക്ക് ബാങ്ക് ട്രാൻസ്ഫർ (അല്ലെങ്കിൽ UPI) വഴി. സംഭാവനകൾക്ക് 80G നികുതി ഇളവുണ്ട് — രസീതിനായി സ്‌കൂളിനെ ബന്ധപ്പെടുക.",
  },
  {
    question: "How do I buy products made by the students?",
    questionMl: "വിദ്യാർത്ഥികൾ നിർമ്മിച്ച ഉൽപ്പന്നങ്ങൾ എങ്ങനെ വാങ്ങാം?",
    answer:
      "See the Shop page. Tap 'Order on WhatsApp' or call the school; you can pay by UPI or cash on pickup. Every rupee goes back to the students.",
    answerMl:
      "ഷോപ്പ് പേജ് കാണുക. 'WhatsApp-ൽ ഓർഡർ ചെയ്യുക' അമർത്തുക അല്ലെങ്കിൽ സ്‌കൂളിനെ വിളിക്കുക; UPI വഴിയോ നേരിട്ടോ പണം നൽകാം. ഓരോ രൂപയും വിദ്യാർത്ഥികൾക്കാണ്.",
  },
  {
    question: "Can I visit or volunteer?",
    questionMl: "എനിക്ക് സന്ദർശിക്കാനോ വോളണ്ടിയർ ചെയ്യാനോ കഴിയുമോ?",
    answer:
      "Yes — visitors, volunteers and celebrations (birthdays, anniversaries) with the students are welcome by prior arrangement. Please call before you come.",
    answerMl:
      "അതെ — മുൻകൂട്ടി അറിയിച്ച് സന്ദർശിക്കാനും വോളണ്ടിയർ ചെയ്യാനും വിദ്യാർത്ഥികളോടൊപ്പം ജന്മദിനം പോലുള്ള ആഘോഷങ്ങൾ നടത്താനും സ്വാഗതം. വരുന്നതിന് മുമ്പ് വിളിക്കുക.",
  },
  {
    question: "Where is the school?",
    questionMl: "സ്‌കൂൾ എവിടെയാണ്?",
    answer: "In Vettom, near Tirur, Malappuram District, Kerala 676102.",
    answerMl: "മലപ്പുറം ജില്ലയിലെ തിരൂരിനടുത്ത് വെട്ടത്ത്. പിൻകോഡ്: 676102.",
  },
];

/**
 * Only testimonials with `verified: true` are shown on the site.
 * Add real quotes here, with the person's permission.
 */
export const testimonials: {
  quote: string;
  quoteMl: string;
  author: string;
  role: string;
  roleMl: string;
  verified: boolean;
}[] = [];

export const galleryCategories = [
  { id: "all", label: "All", labelMl: "എല്ലാം" },
  { id: "students", label: "Students", labelMl: "വിദ്യാർത്ഥികൾ" },
  { id: "activities", label: "Activities", labelMl: "പ്രവർത്തനങ്ങൾ" },
  { id: "events", label: "Events", labelMl: "പരിപാടികൾ" },
  { id: "campus", label: "Campus", labelMl: "കാമ്പസ്" },
];

export const navLinks = [
  { href: "/our-story/", label: "Our Story", labelMl: "ഞങ്ങളുടെ കഥ" },
  { href: "/programs/", label: "Programs", labelMl: "പരിപാടികൾ" },
  { href: "/news-events/", label: "News & Events", labelMl: "വാർത്തകൾ" },
  { href: "/gallery/", label: "Gallery", labelMl: "ഗാലറി" },
  { href: "/shop/", label: "Shop", labelMl: "ഷോപ്പ്" },
  { href: "/contact/", label: "Contact", labelMl: "ബന്ധപ്പെടുക" },
];

// ============================================================================
// FALLBACK CONTENT — shown only until the Google Sheet is connected.
// Once connected, manage these from the Admin panel / Google Sheet instead.
// `image` can be a photo name from /photos (e.g. "classroom") or a full URL.
// ============================================================================

export const fallbackNews = [
  {
    id: "mes-cubs-bulbuls-visit-2025",
    date: "2025-02-28",
    type: "event",
    title: "Cubs & Bulbuls of MES Central School, Tirur visit our school",
    titleMl: "തിരൂർ എം.ഇ.എസ് സെൻട്രൽ സ്‌കൂളിലെ കബ്‌സ് & ബുൾബുൾസ് സന്ദർശനം",
    summary:
      "As part of Scout & Guide Thinking Day, the Cubs and Bulbuls wing of MES Central School, Tirur spent the day with our students — songs, games and new friendships.",
    summaryMl:
      "സ്കൗട്ട് & ഗൈഡ് തിങ്കിംഗ് ഡേയുടെ ഭാഗമായി തിരൂർ എം.ഇ.എസ് സെൻട്രൽ സ്‌കൂളിലെ കബ്‌സ് & ബുൾബുൾസ് ഞങ്ങളുടെ വിദ്യാർത്ഥികളോടൊപ്പം ഒരു ദിവസം ചെലവഴിച്ചു — പാട്ടുകളും കളികളും പുതിയ സൗഹൃദങ്ങളും.",
    image: "morning-assembly",
    location: "Vettom",
    link: "https://mestcs.ac.in/news-and-events/cub-and-bulbul-visit",
  },
  {
    id: "tax-exemption",
    date: "",
    type: "achievement",
    title: "Donations eligible for 80G tax exemption",
    titleMl: "സംഭാവനകൾക്ക് 80G നികുതി ഇളവ്",
    summary:
      "The school is registered (Edn/mpm/38/05) and donations are eligible for Income Tax 80G exemption.",
    summaryMl: "സ്‌കൂൾ രജിസ്റ്റർ ചെയ്തതാണ് (Edn/mpm/38/05); സംഭാവനകൾക്ക് 80G ആദായ നികുതി ഇളവിന് അർഹതയുണ്ട്.",
    image: "",
    location: "",
    link: "",
  },
  {
    id: "founding-story",
    date: "2002-09-02",
    type: "news",
    title: "A journey that began with seven children",
    titleMl: "ഏഴ് കുട്ടികളിൽ നിന്ന് ആരംഭിച്ച യാത്ര",
    summary:
      "On 2 September 2002 a small community initiative in Vettom opened its doors to seven children — the beginning of Shanti Special School.",
    summaryMl:
      "2002 സെപ്റ്റംബർ 2-ന് വെട്ടത്തെ ഒരു ചെറിയ സമൂഹ സംരംഭം ഏഴ് കുട്ടികൾക്കായി വാതിൽ തുറന്നു — ശാന്തി സ്‌പെഷ്യൽ സ്‌കൂളിന്റെ തുടക്കം.",
    image: "school-campus",
    location: "Vettom",
    link: "",
  },
];

export const fallbackGallery = [
  { id: "g1", image: "school-family", category: "students", caption: "Our school family", captionMl: "ഞങ്ങളുടെ സ്‌കൂൾ കുടുംബം" },
  { id: "g2", image: "morning-assembly", category: "events", caption: "Morning assembly", captionMl: "പ്രഭാത അസംബ്ലി" },
  { id: "g3", image: "classroom", category: "students", caption: "In the classroom", captionMl: "ക്ലാസ് മുറിയിൽ" },
  { id: "g4", image: "vocational-tailoring", category: "activities", caption: "Tailoring unit — vocational training", captionMl: "തയ്യൽ യൂണിറ്റ് — തൊഴിൽ പരിശീലനം" },
  { id: "g5", image: "activities-collage", category: "activities", caption: "Moments from school activities", captionMl: "സ്‌കൂൾ പ്രവർത്തനങ്ങളിലെ നിമിഷങ്ങൾ" },
  { id: "g6", image: "activity-hall", category: "campus", caption: "Activity & dining hall", captionMl: "പ്രവർത്തന-ഭക്ഷണ ഹാൾ" },
  { id: "g7", image: "school-campus", category: "campus", caption: "Our campus in Vettom", captionMl: "വെട്ടത്തെ ഞങ്ങളുടെ കാമ്പസ്" },
  { id: "g8", image: "school-entrance", category: "campus", caption: "School entrance", captionMl: "സ്‌കൂൾ കവാടം" },
  { id: "g9", image: "school-buses", category: "campus", caption: "Our school buses", captionMl: "ഞങ്ങളുടെ സ്‌കൂൾ ബസുകൾ" },
  { id: "g10", image: "school-family-2", category: "students", caption: "Students, teachers and staff", captionMl: "വിദ്യാർത്ഥികളും അധ്യാപകരും ജീവനക്കാരും" },
  { id: "g11", image: "brochure-3", category: "events", caption: "Celebrations through the years", captionMl: "വർഷങ്ങളിലൂടെയുള്ള ആഘോഷങ്ങൾ" },
];

/** Example products (from the school's historical vocational units). Replace via the Sheet "Products" tab. */
export const fallbackProducts = [
  {
    id: "p1",
    name: "Hand-stitched cloth bags",
    nameMl: "കൈകൊണ്ട് തയ്ച്ച തുണി സഞ്ചികൾ",
    description: "Sturdy, reusable cloth bags made in our tailoring unit.",
    descriptionMl: "ഞങ്ങളുടെ തയ്യൽ യൂണിറ്റിൽ നിർമ്മിച്ച ഉറപ്പുള്ള തുണി സഞ്ചികൾ.",
    price: "",
    image: "vocational-tailoring",
    inStock: true,
  },
  {
    id: "p2",
    name: "Floor cleaner & phenyl",
    nameMl: "ഫ്ലോർ ക്ലീനറും ഫിനൈലും",
    description: "Household cleaning liquids prepared by students under supervision.",
    descriptionMl: "മേൽനോട്ടത്തിൽ വിദ്യാർത്ഥികൾ തയ്യാറാക്കുന്ന ശുചീകരണ ദ്രാവകങ്ങൾ.",
    price: "",
    image: "",
    inStock: true,
  },
  {
    id: "p3",
    name: "Handmade doormats & carpets",
    nameMl: "കൈകൊണ്ട് നിർമ്മിച്ച ചവിട്ടികളും കാർപ്പെറ്റുകളും",
    description: "Colourful mats woven in our vocational unit.",
    descriptionMl: "ഞങ്ങളുടെ തൊഴിൽ യൂണിറ്റിൽ നെയ്ത വർണ്ണാഭമായ ചവിട്ടികൾ.",
    price: "",
    image: "",
    inStock: true,
  },
];

export const fallbackMenu = [
  { id: "puttu_kadala", meal: "breakfast", name: "Puttu & Kadala Curry", nameMl: "പുട്ടും കടല കറിയും" },
  { id: "idli_sambar", meal: "breakfast", name: "Idli & Sambar", nameMl: "ഇഡ്ഡലിയും സാമ്പാറും" },
  { id: "dosa_chutney", meal: "breakfast", name: "Dosa & Chutney", nameMl: "ദോശയും ചട്ണിയും" },
  { id: "appam_stew", meal: "breakfast", name: "Appam & Stew", nameMl: "അപ്പവും സ്റ്റൂവും" },
  { id: "upma", meal: "breakfast", name: "Upma & Banana", nameMl: "ഉപ്പുമാവും പഴവും" },
  { id: "biriyani", meal: "lunch", name: "Biriyani", nameMl: "ബിരിയാണി" },
  { id: "naichor_chicken", meal: "lunch", name: "Naichor & Chicken Curry", nameMl: "നെയ്‌ച്ചോറും ചിക്കൻ കറിയും" },
  { id: "sadhya", meal: "lunch", name: "Sadhya (Full Meals)", nameMl: "സദ്യ (ഊണ്)" },
  { id: "meals_fish", meal: "lunch", name: "Rice & Fish Curry", nameMl: "ചോറും മീൻ കറിയും" },
  { id: "meals_veg", meal: "lunch", name: "Vegetarian Meals", nameMl: "സസ്യ ഊണ്" },
];

/** School holidays (YYYY-MM-DD). Once the Sheet is connected, use its "Holidays" tab instead. */
export const fallbackHolidays = [
  "2026-01-01", "2026-01-14", "2026-01-26", "2026-03-20", "2026-04-03", "2026-04-14",
  "2026-05-01", "2026-05-27", "2026-08-15", "2026-08-26", "2026-08-28", "2026-10-02",
  "2026-10-20", "2026-11-01", "2026-12-25",
];
