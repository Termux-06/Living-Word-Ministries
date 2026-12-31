import type {
  EventCategory,
  SanctuaryEvent,
  ScriptureReflection,
  WeeklyService,
} from '../types/events';
import churchImg1 from '../assets/images/edited_church_1.jpg';
import churchImg2 from '../assets/images/edited_church_2.jpg';
import churchImg3 from '../assets/images/edited_church_3.jpg';
import churchImg4 from '../assets/images/edited_church_4.jpg';
import churchImg5 from '../assets/images/edited_church_5.jpg';
import churchImg6 from '../assets/images/edited_church_6.jpg';
import churchImg7 from '../assets/images/edited_church_7.jpg';
import churchImg8 from '../assets/images/edited_church_8.jpg';
import gospelCrusadeImg from '../assets/images/event_gospel_crusade_1798741309953.jpg';

export const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/3DmdY1EzW7Ki85Hi7';

export const HERO_IMAGE_URL = churchImg1;

export const SECONDARY_HERO_IMAGE_URL = churchImg3;

export const HERITAGE_IMAGE_MAIN = churchImg5;

export const HERITAGE_IMAGE_ACCENT = churchImg3;

export interface GalleryFrame {
  id: string;
  src: string;
  caption: { en: string; ta: string };
  location: { en: string; ta: string };
  spanClass: string;
  aspectClass: string;
}

export const CAMPUS_GALLERY: GalleryFrame[] = [
  {
    id: 'front-facade',
    src: churchImg1,
    caption: {
      en: 'Living Word Church — front sanctuary entrance on Madakulam Road',
      ta: 'மடக்குளம் சாலை — ஜீவ வார்த்தை ஆலயத்தின் முகப்பு தோற்றம்',
    },
    location: { en: 'Main Entrance', ta: 'முக்கிய நுழைவாயில்' },
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'tamil-name-wall',
    src: churchImg5,
    caption: {
      en: 'The iconic stone entrance sign welcoming families in Tamil',
      ta: 'குடும்பங்களை அன்புடன் வரவேற்கும் ஜீவ வார்த்தை ஆலய பெயர் பலகை',
    },
    location: { en: 'Campus Gate', ta: 'ஆலய வாயில்' },
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3] md:aspect-[10/9]',
  },
  {
    id: 'night-veranda',
    src: churchImg3,
    caption: {
      en: 'Evening glow across the wide portico and illuminated veranda arcade',
      ta: 'மாலை வெளிச்சத்தில் பிரகாசிக்கும் ஆலய வளாகமும் நீண்ட நடைபாதையும்',
    },
    location: { en: 'Evening View', ta: 'இரவுக் காட்சி' },
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'packed-praise',
    src: churchImg6,
    caption: {
      en: 'Hundreds gathered in one voice inside the 3,000-seat worship hall',
      ta: '3,000 பேர் அமரும் பிரதான ஆலயத்தில் ஒருமனதோடு துதிக்கும் சபை',
    },
    location: { en: 'Sunday Worship', ta: 'ஞாயிறு ஆராதனை' },
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'bilingual-service',
    src: churchImg2,
    caption: {
      en: 'Live bilingual worship service led by our music & media team',
      ta: 'இசை மற்றும் ஊடகக் குழுவுடன் நடைபெறும் இருமொழி ஆராதனை',
    },
    location: { en: 'Worship Stage', ta: 'ஆராதனை மேடை' },
    spanClass: 'md:col-span-6',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'new-year-service',
    src: churchImg4,
    caption: {
      en: 'Annual New Year celebration with Rev. J. Harris preaching live',
      ta: 'பாஸ்டர் J. ஹாரிஸ் அவர்களின் புத்தாண்டு சிறப்பு ஆராதனைச் செய்தி',
    },
    location: { en: 'New Year Vigil', ta: 'புத்தாண்டு ஆராதனை' },
    spanClass: 'md:col-span-6',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'faith-pulpit',
    src: churchImg7,
    caption: {
      en: 'Festive New Year stage framed by the golden Living Word pulpit emblem',
      ta: 'ஜீவ வார்த்தை பொன் சின்னத்துடன் அலங்கரிக்கப்பட்ட புத்தாண்டு மேடை',
    },
    location: { en: 'Sanctuary Stage', ta: 'பிரசங்க மேடை' },
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'united-prayer',
    src: churchImg8,
    caption: {
      en: 'Heads bowed together in deep intercession for Madurai & families',
      ta: 'மதுரை மற்றும் குடும்பங்களுக்காக ஒருமனப்பட்டு ஜெபிக்கும் கூட்டம்',
    },
    location: { en: 'Prayer Time', ta: 'ஜெப நேரம்' },
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
];

export const VISITOR_HIGHLIGHTS = [
  {
    value: '4.7',
    suffix: ' / 5',
    label: { en: 'Community rating across local reviews', ta: 'மக்கள் மதிப்பீடு' },
  },
  {
    value: '3,000',
    suffix: '',
    label: { en: 'Seating capacity in our main auditorium', ta: 'பேர் அமரும் பிரதான ஆலயம்' },
  },
  {
    value: '24,000',
    suffix: ' sq. ft.',
    label: { en: 'Wheelchair-accessible worship campus', ta: 'சக்கர நாற்காலி வசதியுள்ள வளாகம்' },
  },
];

export const CHURCH_INFO = {
  brand: { en: 'Living Word', ta: 'ஜீவ வார்த்தை' },
  fullName: {
    en: 'Living Word Ministries, Madurai',
    ta: 'ஜீவ வார்த்தை ஊழியங்கள், மதுரை',
  },
  founded: '1994',
  address: {
    en: 'Madakulam Road, Palanganatham, Madurai – 625003, Tamil Nadu',
    ta: 'மடக்குளம் சாலை, பழங்கானத்தம், மதுரை – 625003, தமிழ்நாடு',
  },
  landline: '+91 452 2380300',
  mobile: '+91 97892 80300',
  seniorPastor: { en: 'Rev. J. Harris', ta: 'பாஸ்டர். J. ஹாரிஸ்' },
  assistantPastor: { en: 'Rev. S. Solomon', ta: 'பாஸ்டர். S. சாலமன்' },
};

export const CATEGORY_FILTERS: {
  id: EventCategory;
  label: { en: string; ta: string };
}[] = [
  { id: 'all', label: { en: 'Everything', ta: 'அனைத்தும்' } },
  { id: 'weekly', label: { en: 'Weekly Services', ta: 'வாராந்திர ஆராதனை' } },
  { id: 'prayer', label: { en: 'Prayer & Fasting', ta: 'உபவாச ஜெபம்' } },
  { id: 'crusades', label: { en: 'Outreach', ta: 'சுவிசேஷக் கூட்டங்கள்' } },
  { id: 'youth-family', label: { en: 'Youth & Home', ta: 'இளைஞர் & குடும்பம்' } },
  { id: 'seasons', label: { en: 'Festive Days', ta: 'சிறப்பு நாட்கள்' } },
];

export const WEEKLY_SERVICES: WeeklyService[] = [
  {
    id: 'sunday-service',
    order: '01',
    day: { en: 'Every Sunday', ta: 'ஒவ்வொரு ஞாயிறும்' },
    title: {
      en: 'Sunday Morning Worship',
      ta: 'ஞாயிறு காலை ஆராதனை',
    },
    timeIST: '09:00 AM',
    duration: { en: '2 hrs · In-Person & Live', ta: '2 மணி நேரம் · நேரலை' },
    venue: { en: 'Main Sanctuary', ta: 'பிரதான ஆலயம்' },
    note: {
      en: 'By 8:40 AM the benches start filling up. Families sing together, we pause to pray for one another, and Rev. J. Harris opens the Word plainly and honestly.',
      ta: 'காலை 8:40 மணிக்கே குடும்பங்கள் ஆலயத்தில் கூடிவருவர். மனதாரத் துதித்து, ஒருவருக்கொருவர் ஜெபித்து, பாஸ்டர் J. ஹாரிஸ் அவர்களின் எளிமையான, சத்தியமான வேதச் செய்தியைக் கேட்கிறோம்.',
    },
    weekdayIndex: 0,
    hourIST: 9,
    minuteIST: 0,
    eventId: 'sunday-worship',
  },
  {
    id: 'tuesday-bible-study',
    order: '02',
    day: { en: 'Every Tuesday', ta: 'ஒவ்வொரு செவ்வாயும்' },
    title: {
      en: 'Midweek Bible Study',
      ta: 'செவ்வாய் வேதப் பாடம்',
    },
    timeIST: '06:45 PM',
    duration: { en: '1 hr 30 min · Fellowship Hall', ta: '1 மணி 30 நிமிடம்' },
    venue: { en: 'Madakulam Sanctuary', ta: 'மடக்குளம் ஆலயம்' },
    note: {
      en: 'No rush, no noise — bring your notebook and sit right in. We read through Scripture chapter by chapter and talk about what it actually asks of us on Wednesday morning.',
      ta: 'வேகமும் சத்தமும் இல்லாத அமைதியான மாலைப் பொழுது. உங்கள் வேதாகமத்தையும் குறிப்பேட்டையும் எடுத்து வாருங்கள்; வசனத்திற்கு வசனம் வாசித்து, அன்றாட வாழ்க்கைக்குத் தேவையான ஆலோசனையைப் பெறுகிறோம்.',
    },
    weekdayIndex: 2,
    hourIST: 18,
    minuteIST: 45,
    eventId: 'tuesday-study',
  },
  {
    id: 'saturday-fasting-prayer',
    order: '03',
    day: { en: 'Every Saturday', ta: 'ஒவ்வொரு சனியும்' },
    title: {
      en: 'Fasting & Prayer',
      ta: 'சனி உபவாச ஜெபம்',
    },
    timeIST: '10:00 AM',
    duration: { en: '2 hrs 30 min · Prayer Altar', ta: '2 மணி 30 நிமிடம்' },
    venue: { en: 'Main Campus', ta: 'பிரதான வளாகம்' },
    note: {
      en: 'Many bring a family burden, an exam result, a hospital report, or simply gratitude. We fast and pray together quietly until midday, and stay afterward to pray one-on-one.',
      ta: 'குடும்பப் பாரம், சுகம், எதிர்கால வழிகாட்டுதல் அல்லது நன்றி — எதுவாயினும் ஒருமனதோடு உபவாசித்து ஜெபிக்கும் காலை. முடிந்ததும் தனிப்பட்ட ஜெபத்திற்காகவும் காத்திருக்கிறோம்.',
    },
    weekdayIndex: 6,
    hourIST: 10,
    minuteIST: 0,
    eventId: 'saturday-fasting',
  },
];

export const SANCTUARY_EVENTS: SanctuaryEvent[] = [
  {
    id: 'sunday-worship',
    title: {
      en: 'Sunday Morning Worship',
      ta: 'ஞாயிறு காலை ஆராதனை',
    },
    category: 'weekly',
    categoryLabel: { en: 'Weekly Services', ta: 'வாராந்திர ஆராதனை' },
    scheduleLabel: { en: 'Every Sunday · 09:00 AM IST', ta: 'ஒவ்வொரு ஞாயிறும் · காலை 9:00' },
    dayShort: '03',
    monthShort: 'JAN',
    year: '2027',
    timeIST: '09:00 AM IST',
    durationMinutes: 120,
    startISO: '2027-01-03T03:30:00.000Z',
    recurrenceNote: { en: 'Every Week', ta: 'வாரம் தோறும்' },
    location: { en: 'Main Sanctuary, Madakulam Road', ta: 'பிரதான ஆலயம், மடக்குளம் சாலை' },
    speaker: { en: 'Rev. J. Harris', ta: 'பாஸ்டர். J. ஹாரிஸ்' },
    summary: {
      en: 'Old hymns, heartfelt Tamil worship, quiet prayer, and honest preaching straight from Scripture — the anchor of our week in Madurai.',
      ta: 'பழமையான துதிப் பாடல்கள், இதயப்பூர்வமான தமிழ் ஆராதனை, அமைதியான ஜெபம் மற்றும் நேர்மையான வேதச் செய்தி.',
    },
    description: {
      en: 'Every Sunday morning, neighbors, college students, grandparents, and young families walk in off Madakulam Road to begin the week together. We sing songs our parents sang, lift up real prayer needs from our city, and open the Bible without rushing. If you live away from Madurai or are resting at home, the live webcast opens right at 9 AM.',
      ta: 'ஒவ்வொரு ஞாயிறு காலையிலும் மாணவர்கள், பெரியவர்கள், இளம் குடும்பங்கள் எனப் பலரும் மடக்குளம் சாலை ஆலயத்தில் ஒன்றுகூடுகிறார்கள். துதி, ஜெபம், தொடர்ந்து பாஸ்டர் J. ஹாரிஸ் அவர்களின் ஆழமான வேதச் செய்தி நடைபெறும். நேரில் வர இயலாதவர்கள் காலை 9 மணிக்கு நேரலையில் இணையலாம்.',
    },
    scriptureRef: { en: 'Psalm 100:4', ta: 'சங்கீதம் 100:4' },
    scriptureText: {
      en: 'Enter his gates with thanksgiving and his courts with praise; give thanks to him and praise his name.',
      ta: 'அவர் வாசல்களில் துதியோடும், அவர் பிராகாரங்களில் புகழ்ச்சியோடும் பிரவேசித்து, அவரைத் துதித்து, அவருடைய நாமத்தை ஸ்தோத்தரியுங்கள்.',
    },
    imageUrl: churchImg6,
    artworkVariant: 'photo',
    featured: true,
    liveStreamAvailable: true,
    highlights: [
      { en: 'Warm Tamil congregational singing', ta: 'அன்பான தமிழ் சபை துதி மற்றும் ஆராதனை' },
      { en: 'Live webcast for family abroad', ta: 'வெளிநாட்டில் உள்ள குடும்பங்களுக்கும் நேரலை' },
      { en: 'Pastors stay after to pray with you', ta: 'ஆராதனைக்குப் பின் தனிப்பட்ட ஜெப உதவி' },
    ],
  },
  {
    id: 'madurai-gospel-crusade',
    title: {
      en: 'Evening Gospel Gathering',
      ta: 'மாநகர சுவிசேஷக் கூட்டம்',
    },
    category: 'crusades',
    categoryLabel: { en: 'Outreach', ta: 'சுவிசேஷக் கூட்டங்கள்' },
    scheduleLabel: { en: '22–24 Jan · 06:30 PM IST', ta: 'ஜன 22–24 · மாலை 6:30' },
    dayShort: '22',
    monthShort: 'JAN',
    year: '2027',
    timeIST: '06:30 PM IST',
    durationMinutes: 150,
    startISO: '2027-01-22T13:00:00.000Z',
    location: { en: 'Open Ground, Madurai South', ta: 'திறந்தவெளி மைதானம், தெற்கு மதுரை' },
    speaker: { en: 'Rev. J. Harris', ta: 'பாஸ்டர். J. ஹாரிஸ்' },
    summary: {
      en: 'Chairs laid out under the evening palms, real stories of changed lives, and the simple good news of Jesus shared with our whole neighborhood.',
      ta: 'மாலைத் தென்றலில் திறந்த மைதானத்தில் ஒன்றுகூடி, உண்மையான சாட்சிகளையும் இயேசு கிறிஸ்துவின் நற்செய்தியையும் கேட்கும் மூன்று இரவுகள்.',
    },
    description: {
      en: 'Since 1994, our church has stepped outside our walls over 100 times to set up lights, lay out mats, and share the hope of Christ with towns across Madurai and beyond. Bring a friend, a skeptic, or someone who needs peace tonight — everyone is genuinely welcome.',
      ta: '1994 முதல் 100-க்கும் மேற்பட்ட முறை ஆலயத்திற்கு வெளியே சுவிசேஷக் கூட்டங்கள் நடத்தி, மதுரை மற்றும் சுற்றுப்புற மக்களோடு கிறிஸ்துவின் அன்பைப் பகிர்ந்து வருகிறோம். நண்பர்களோடும் குடும்பத்தோடும் வாருங்கள்.',
    },
    scriptureRef: { en: 'Matthew 28:19', ta: 'மத்தேயு 28:19' },
    scriptureText: {
      en: 'Therefore go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit.',
      ta: 'ஆகையால், நீங்கள் புறப்பட்டுப் போய், சகல ஜாதிகளையும் சீஷராக்கி, பிதா குமாரன் பரிசுத்த ஆவியின் நாமத்திலே அவர்களுக்கு ஞானஸ்நானங் கொடுங்கள்.',
    },
    imageUrl: gospelCrusadeImg,
    artworkVariant: 'photo',
    liveStreamAvailable: true,
    highlights: [
      { en: 'Free open seating under the sky', ta: 'அனைவருக்கும் திறந்த இலவச இருக்கைகள்' },
      { en: 'Honest stories from Madurai families', ta: 'மதுரை குடும்பங்களின் நேரடி சாட்சிகள்' },
      { en: 'Quiet prayer tents on site', ta: 'உடனடி தனிப்பட்ட ஜெப உதவி' },
    ],
  },
  {
    id: 'tuesday-study',
    title: {
      en: 'Tuesday Bible Study',
      ta: 'செவ்வாய் மாலை வேதப் பாடம்',
    },
    category: 'weekly',
    categoryLabel: { en: 'Weekly Services', ta: 'வேத போதனை' },
    scheduleLabel: { en: 'Every Tuesday · 06:45 PM IST', ta: 'ஒவ்வொரு செவ்வாயும் · மாலை 6:45' },
    dayShort: '05',
    monthShort: 'JAN',
    year: '2027',
    timeIST: '06:45 PM IST',
    durationMinutes: 90,
    startISO: '2027-01-05T13:15:00.000Z',
    recurrenceNote: { en: 'Every Week', ta: 'வாரம் தோறும்' },
    location: { en: 'Main Sanctuary, Madakulam Road', ta: 'பிரதான ஆலயம், மடக்குளம் சாலை' },
    speaker: { en: 'Rev. J. Harris & Rev. S. Solomon', ta: 'பாஸ்டர். J. ஹாரிஸ் & பாஸ்டர். S. சாலமன்' },
    summary: {
      en: 'Unhurried midweek time with open Bibles — going line by line through Scripture so our faith grows deep roots.',
      ta: 'வேதாகமத்தைத் திறந்து வைத்து, வசனத்திற்கு வசனம் அமைதியாகக் கற்றுக்கொண்டு விசுவாசத்தில் ஆழமாக வேரூன்றும் மாலை.',
    },
    description: {
      en: 'When the week already feels crowded by Tuesday evening, stepping into a quiet hall with an open Bible changes everything. We slow down, ask honest questions, take notes, and let Scripture speak plainly into work, parenting, and everyday decisions.',
      ta: 'வாரத்தின் நடுவில் சற்று நிதானித்து, வேத வார்த்தைக்குச் செவிகொடுக்கும் ஆசீர்வாதமான நேரம். குடும்பம், பணி மற்றும் அன்றாடத் தீர்மானங்களுக்கு வேதம் தரும் தெளிவான வழிகாட்டுதலைக் கற்கிறோம்.',
    },
    scriptureRef: { en: 'Psalm 119:105', ta: 'சங்கீதம் 119:105' },
    scriptureText: {
      en: 'Your word is a lamp for my feet, a light on my path.',
      ta: 'உம்முடைய வசனம் என் கால்களுக்குத் தீபமும், என் பாதைக்கு வெளிச்சமுமாயிருக்கிறது.',
    },
    imageUrl: churchImg2,
    artworkVariant: 'photo',
    highlights: [
      { en: 'Chapter-by-chapter teaching', ta: 'அதிகாரம் வாரியான தெளிவான விளக்கம்' },
      { en: 'Bring a pen and notebook', ta: 'குறிப்பேடு கொண்டு வர உகந்த நேரம்' },
      { en: 'Calm 90-minute evening pace', ta: 'அமைதியான 90 நிமிட வேத தியானம்' },
    ],
  },
  {
    id: 'saturday-fasting',
    title: {
      en: 'Saturday Fasting Prayer',
      ta: 'சனி உபவாச ஜெபம்',
    },
    category: 'prayer',
    categoryLabel: { en: 'Prayer & Fasting', ta: 'உபவாச ஜெபம்' },
    scheduleLabel: { en: 'Every Saturday · 10:00 AM IST', ta: 'ஒவ்வொரு சனியும் · காலை 10:00' },
    dayShort: '09',
    monthShort: 'JAN',
    year: '2027',
    timeIST: '10:00 AM IST',
    durationMinutes: 150,
    startISO: '2027-01-09T04:30:00.000Z',
    recurrenceNote: { en: 'Every Week', ta: 'வாரம் தோறும்' },
    location: { en: 'Prayer Altar, Main Campus', ta: 'ஜெப பீடம், பிரதான வளாகம்' },
    speaker: { en: 'Pastoral Prayer Team', ta: 'போதகர்கள் & ஜெபக் குழு' },
    summary: {
      en: 'Two and a half quiet hours set aside to fast, lay down worries, and pray for our homes and Madurai.',
      ta: 'உபவாசத்தோடு கவலைகளைக் கர்த்தரிடம் இறக்கி வைத்து, குடும்பங்களுக்காகவும் மதுரைக்காகவும் ஜெபிக்கும் காலை.',
    },
    description: {
      en: 'Long before programs and buildings, Living Word started on its knees. Every Saturday morning at 10, believers gather simply to wait on God — praying for sick relatives, children’s studies, reconciled families, and peace across Tamil Nadu.',
      ta: 'எல்லா ஊழியங்களுக்கும் முன்பே ஜெபமே ஜீவ வார்த்தையின் அஸ்திபாரம். ஒவ்வொரு சனி காலையும் பிள்ளைகள், குடும்பங்கள், சுகம் மற்றும் தமிழ்நாட்டின் சமாதானத்திற்காக ஒருமனதோடு மன்றாடுகிறோம்.',
    },
    scriptureRef: { en: 'Isaiah 40:31', ta: 'ஏசாயா 40:31' },
    scriptureText: {
      en: 'But those who hope in the Lord will renew their strength. They will soar on wings like eagles.',
      ta: 'கர்த்தருக்குக் காத்திருக்கிறவர்களோ புதுப்பெலன் அடைந்து, கழுகுகளைப்போலச் செட்டைகளை அடித்து எழும்புவார்கள்.',
    },
    imageUrl: churchImg8,
    artworkVariant: 'photo',
    highlights: [
      { en: 'Unrushed corporate intercession', ta: 'ஒருமனப்பட்ட அமைதியான சபை ஜெபம்' },
      { en: 'Pray for sickness & family peace', ta: 'சுகம் மற்றும் குடும்ப சமாதான ஜெபம்' },
      { en: 'Confidential prayer support', ta: 'நம்பகமான தனிப்பட்ட ஜெப உதவி' },
    ],
  },
  {
    id: 'candlelight-new-year-vigil',
    title: {
      en: 'Year-End Candlelight Vigil',
      ta: 'ஆண்டு நிறைவு மெழுகுவர்த்தி ஜெபம்',
    },
    category: 'seasons',
    categoryLabel: { en: 'Festive Days', ta: 'சிறப்பு நாட்கள்' },
    scheduleLabel: { en: '31 Dec · 09:30 PM IST', ta: 'டிச 31 · இரவு 9:30' },
    dayShort: '31',
    monthShort: 'DEC',
    year: '2026',
    timeIST: '09:30 PM IST',
    durationMinutes: 180,
    startISO: '2026-12-31T16:00:00.000Z',
    location: { en: 'Main Sanctuary, Madakulam Road', ta: 'பிரதான ஆலயம், மடக்குளம் சாலை' },
    speaker: { en: 'Rev. J. Harris', ta: 'பாஸ்டர். J. ஹாரிஸ்' },
    summary: {
      en: 'Lights dimmed, candles passed hand to hand, thanking God for the hard days and good days before stepping into the new year.',
      ta: 'விளக்குகள் அணைந்து, மெழுகுவர்த்தி வெளிச்சத்தில் கடந்த ஆண்டின் நன்மைகளுக்கு நன்றி கூறி, புத்தாண்டை வரவேற்கும் இரவு.',
    },
    description: {
      en: 'One of the most tender nights of our church calendar. Families sit shoulder to shoulder holding lit candles, recalling every prayer answered through the year, and receiving a promise verse as midnight arrives.',
      ta: 'ஆண்டின் மிகவும் நெகிழ்ச்சியான இரவுகளில் ஒன்று. குடும்பங்கள் மெழுகுவர்த்திகளை ஏந்தியபடி, கடந்து வந்த பாதையை நன்றியோடு நினைத்துப் பார்த்து, புத்தாண்டு வாக்குத்தத்தத்தோடு தொடங்குகிறோம்.',
    },
    scriptureRef: { en: 'Romans 14:6', ta: 'ரோமர் 14:6' },
    scriptureText: {
      en: 'Whoever regards one day as special does so to the Lord.',
      ta: 'நாளை விசேஷமாகக் கருதுகிறவன் கர்த்தருக்கென்று அதை விசேஷமாகக் கருதுகிறான்.',
    },
    imageUrl: churchImg4,
    artworkVariant: 'photo',
    liveStreamAvailable: true,
    highlights: [
      { en: 'Promise verse for every family', ta: 'ஒவ்வொரு குடும்பத்திற்கும் வாக்குத்தத்த வசனம்' },
      { en: 'Candlelit choir & thanksgiving', ta: 'மெழுகுவர்த்தி ஆராதனை மற்றும் நன்றி ஜெபம்' },
      { en: 'Stepping into the new year together', ta: 'சபையாக இணைந்து புத்தாண்டை வரவேற்றல்' },
    ],
  },
  {
    id: 'youth-singles-fellowship',
    title: {
      en: 'Youth & Singles Evening',
      ta: 'இளைஞர் மற்றும் வாலிபர் கூட்டம்',
    },
    category: 'youth-family',
    categoryLabel: { en: 'Youth & Home', ta: 'இளைஞர் & குடும்பம்' },
    scheduleLabel: { en: 'First Sunday · 05:00 PM IST', ta: 'முதல் ஞாயிறு · மாலை 5:00' },
    dayShort: '07',
    monthShort: 'FEB',
    year: '2027',
    timeIST: '05:00 PM IST',
    durationMinutes: 120,
    startISO: '2027-02-07T11:30:00.000Z',
    location: { en: 'Youth Chapel, Madakulam Road', ta: 'இளைஞர் கூடம், மடக்குளம் சாலை' },
    speaker: { en: 'Rev. S. Solomon', ta: 'பாஸ்டர். S. சாலமன்' },
    summary: {
      en: 'Real talk for college students and working young adults about calling, friendships, choices, and walking cleanly with God.',
      ta: 'கல்லூரி மாணவர்கள் மற்றும் இளைஞர்களுக்கான எதிர்கால அழைப்பு, நட்பு, மற்றும் தேவபக்தியான வாழ்க்கை பற்றிய திறந்த கலந்துரையாடல்.',
    },
    description: {
      en: 'No stiff lectures — just honest biblical conversations with Rev. S. Solomon about the questions young people actually carry: career confusion, loneliness, family expectations, and marriage.',
      ta: 'பணி, கல்வி, திருமணம் மற்றும் அன்றாட சவால்கள் குறித்து பாஸ்டர் S. சாலமன் அவர்களோடு வேதத்தின் அடிப்படையில் திறந்த மனதோடு பேசும் இளைஞர் ஐக்கியம்.',
    },
    scriptureRef: { en: '1 Timothy 4:12', ta: '1 தீமோத்தேயு 4:12' },
    scriptureText: {
      en: 'Don’t let anyone look down on you because you are young, but set an example for the believers in speech, in conduct, in love, in faith and in purity.',
      ta: 'உன் இளமையைக்குறித்து ஒருவனும் உன்னை அசட்டைபண்ணாதபடிக்கு, வார்த்தையிலும், நடக்கையிலும், அன்பிலும், ஆவியிலும், விசுவாசத்திலும், கற்பிலும் விசுவாசிகளுக்கு மாதிரியாயிரு.',
    },
    artworkVariant: 'arch-dawn',
    highlights: [
      { en: 'Honest Q&A on life & faith', ta: 'வாழ்க்கை மற்றும் விசுவாசம் பற்றிய கேள்வி-பதில்' },
      { en: 'Practical career & family counsel', ta: 'எதிர்காலப் பாதைக்கான வழிகாட்டுதல்' },
      { en: 'Tea & real friendships afterward', ta: 'நல்ல நட்பும் ஐக்கியமும்' },
    ],
  },
  {
    id: 'womens-family-enrichment',
    title: {
      en: 'Women’s & Family Afternoon',
      ta: 'மகளிர் மற்றும் குடும்ப ஐக்கியம்',
    },
    category: 'youth-family',
    categoryLabel: { en: 'Youth & Home', ta: 'குடும்ப ஐக்கியம்' },
    scheduleLabel: { en: 'Second Saturday · 04:00 PM IST', ta: 'இரண்டாம் சனி · மாலை 4:00' },
    dayShort: '13',
    monthShort: 'FEB',
    year: '2027',
    timeIST: '04:00 PM IST',
    durationMinutes: 120,
    startISO: '2027-02-13T10:30:00.000Z',
    location: { en: 'Fellowship Hall, Main Campus', ta: 'ஐக்கிய மண்டபம், பிரதான வளாகம்' },
    speaker: { en: 'Ministry Family Elders', ta: 'ஊழிய குடும்ப மூப்பர்கள்' },
    summary: {
      en: 'A gentle afternoon for mothers, wives, and couples to encourage one another and pray peace over our homes.',
      ta: 'தாய்மார்கள், மனைவிகள் மற்றும் குடும்பங்கள் ஒருவரையொருவர் உற்சாகப்படுத்தி, இல்லத்தின் சமாதானத்திற்காக ஜெபிக்கும் மதியப் பொழுது.',
    },
    description: {
      en: 'Raising children and building a patient, forgiving marriage takes grace every single day. This warm gathering gives women and families room to share honestly, listen to grounded biblical teaching, and pray together.',
      ta: 'பிள்ளைகளை வளர்ப்பதிலும், அன்பும் மன்னிப்பும் நிறைந்த இல்லத்தைக் கட்டுவதிலும் தேவ கிருபையை நாடி ஒன்றுகூடும் அழகான குடும்ப மாலை.',
    },
    scriptureRef: { en: 'Proverbs 24:3', ta: 'நீதிமொழிகள் 24:3' },
    scriptureText: {
      en: 'By wisdom a house is built, and through understanding it is established.',
      ta: 'ஞானத்தினாலே வீடு கட்டப்படும், விவேகத்தினாலே அது நிலைநிறுத்தப்படும்.',
    },
    artworkVariant: 'olive-crown',
    highlights: [
      { en: 'Dedicated sessions for couples & mothers', ta: 'தம்பதியர் மற்றும் தாய்மார்களுக்கான பகிர்வு' },
      { en: 'Praying over every child by name', ta: 'பிள்ளைகளுக்காகப் பெயர் சொல்லி ஜெபம்' },
      { en: 'Warm fellowship over filter coffee & tea', ta: 'அன்பான ஐக்கியமும் கலந்துரையாடலும்' },
    ],
  },
  {
    id: 'dawn-resurrection-service',
    title: {
      en: 'Easter Dawn Service',
      ta: 'உயிர்த்தெழுதல் அதிகாலை ஆராதனை',
    },
    category: 'seasons',
    categoryLabel: { en: 'Festive Days', ta: 'சிறப்பு நாட்கள்' },
    scheduleLabel: { en: 'Easter Sunday · 05:30 AM IST', ta: 'ஈஸ்டர் ஞாயிறு · அதிகாலை 5:30' },
    dayShort: '28',
    monthShort: 'MAR',
    year: '2027',
    timeIST: '05:30 AM IST',
    durationMinutes: 120,
    startISO: '2027-03-28T00:00:00.000Z',
    location: { en: 'Main Sanctuary, Madakulam Road', ta: 'பிரதான ஆலயம், மடக்குளம் சாலை' },
    speaker: { en: 'Rev. J. Harris', ta: 'பாஸ்டர். J. ஹாரிஸ்' },
    summary: {
      en: 'Arriving before daybreak while Madurai is still quiet, singing the first resurrection hymn as morning light pours through the arches.',
      ta: 'மதுரை விடியும் முன்பே ஆலயத்தில் கூடி, காலை வெளிச்சத்தோடு உயிர்த்தெழுந்த இயேசுவைப் பாடித் துதிக்கும் ஆராதனை.',
    },
    description: {
      en: 'Set an early alarm and join the whole church before sunrise. With cool morning air, communion, and joyous Tamil hymns, we celebrate the simple truth that the tomb is empty and hope is alive.',
      ta: 'அதிகாலையின் குளிர்ந்த அமைதியில் நற்கருணையோடும் மகிழ்ச்சியான பாடல்களோடும் உயிர்த்தெழுதலின் நம்பிக்கையைச் சபையாக இணைந்து கொண்டாடுகிறோம்.',
    },
    scriptureRef: { en: 'John 11:25', ta: 'யோவான் 11:25' },
    scriptureText: {
      en: 'I am the resurrection and the life. The one who believes in me will live, even though they die.',
      ta: 'நானே உயிர்த்தெழுதலும் ஜீவனுமாயிருக்கிறேன்; என்னை விசுவாசிக்கிறவன் மரித்தாலும் பிழைப்பான்.',
    },
    artworkVariant: 'star-vigil',
    liveStreamAvailable: true,
    highlights: [
      { en: 'Sunrise hymns in Tamil', ta: 'அதிகாலை தமிழ் துதிப் பாடல்கள்' },
      { en: 'Lord’s Supper & reflection', ta: 'பரிசுத்த நற்கருணை ஆராதனை' },
      { en: 'Warm morning breakfast fellowship', ta: 'குடும்பங்களின் காலை ஐக்கியம்' },
    ],
  },
  {
    id: 'all-night-prayer-watch',
    title: {
      en: 'Last-Friday Night Prayer',
      ta: 'கடைசி வெள்ளி இரவு ஜெபம்',
    },
    category: 'prayer',
    categoryLabel: { en: 'Prayer & Fasting', ta: 'இரவு ஜெபம்' },
    scheduleLabel: { en: 'Last Friday · 10:00 PM IST', ta: 'கடைசி வெள்ளி · இரவு 10:00' },
    dayShort: '26',
    monthShort: 'FEB',
    year: '2027',
    timeIST: '10:00 PM IST',
    durationMinutes: 240,
    startISO: '2027-02-26T16:30:00.000Z',
    location: { en: 'Main Sanctuary, Madakulam Road', ta: 'பிரதான ஆலயம், மடக்குளம் சாலை' },
    speaker: { en: 'Rev. J. Harris & Elders', ta: 'பாஸ்டர். J. ஹாரிஸ் & மூப்பர்கள்' },
    summary: {
      en: 'When traffic stops on Madakulam Road, we keep watch through the night with quiet songs, Psalms, and deep prayer.',
      ta: 'சாலையின் சத்தமெல்லாம் அடங்கிய இரவில், சங்கீதங்களோடும் அமைதியான பாடல்களோடும் விழித்திருந்து ஜெபிக்கும் இரவு.',
    },
    description: {
      en: 'Once a month we trade a few hours of sleep for unhurried time in God’s presence. Come for an hour or stay until the final blessing — there is no pressure, only stillness and prayer.',
      ta: 'மாதம் ஒருமுறை இரவின் அமைதியான நேரத்தில் தேவ சமூகத்தில் அமர்ந்து ஜெபிக்கும் நேரம். உங்களால் முடிந்த நேரம் வரை வந்து அமைதியாகப் பங்கேற்கலாம்.',
    },
    scriptureRef: { en: 'Psalm 63:6', ta: 'சங்கீதம் 63:6' },
    scriptureText: {
      en: 'On my bed I remember you; I think of you through the watches of the night.',
      ta: 'நான் என் படுக்கையில் உம்மை நினைத்து, இராச்சாமங்களில் உம்மைத் தியானிக்கிறேன்.',
    },
    artworkVariant: 'living-waters',
    highlights: [
      { en: 'Three peaceful prayer watches', ta: 'மூன்று கட்ட அமைதியான ஜெப நேரங்கள்' },
      { en: 'Praying for Madurai & our nation', ta: 'மதுரை மற்றும் தேசத்திற்கான ஜெபம்' },
      { en: 'Stay as long as you’re able', ta: 'உங்களுக்கு வசதியான நேரம் வரை பங்கேற்கலாம்' },
    ],
  },
];

export const SCRIPTURE_REFLECTIONS: ScriptureReflection[] = [
  {
    id: 'john-1-5',
    reference: { en: 'John 1:5', ta: 'யோவான் 1:5' },
    verse: {
      en: 'The light shines in the darkness, and the darkness has not overcome it.',
      ta: 'அந்த ஒளி இருளிலே பிரகாசிக்கிறது; இருளானது அதைப் பற்றிக்கொள்ளவில்லை.',
    },
    theme: { en: 'Light', ta: 'வெளிச்சம்' },
  },
  {
    id: 'psalm-46-10',
    reference: { en: 'Psalm 46:10', ta: 'சங்கீதம் 46:10' },
    verse: {
      en: 'Be still, and know that I am God; I will be exalted among the nations.',
      ta: 'நீங்கள் அமர்ந்திருந்து, நானே தேவனென்று அறிந்துகொள்ளுங்கள்; ஜாதிகளுக்குள்ளே உயர்ந்திருப்பேன்.',
    },
    theme: { en: 'Stillness', ta: 'அமைதி' },
  },
  {
    id: 'matthew-18-20',
    reference: { en: 'Matthew 18:20', ta: 'மத்தேயு 18:20' },
    verse: {
      en: 'For where two or three gather in my name, there am I with them.',
      ta: 'இரண்டு பேராவது மூன்று பேராவது என் நாமத்தினாலே எங்கே கூடியிருக்கிறார்களோ, அங்கே அவர்கள் நடுவிலே இருக்கிறேன்.',
    },
    theme: { en: 'Together', ta: 'ஐக்கியம்' },
  },
  {
    id: 'isaiah-40-31',
    reference: { en: 'Isaiah 40:31', ta: 'ஏசாயா 40:31' },
    verse: {
      en: 'Those who hope in the Lord will renew their strength. They will walk and not be faint.',
      ta: 'கர்த்தருக்குக் காத்திருக்கிறவர்களோ புதுப்பெலன் அடைவார்கள்; நடந்தாலும் சோர்வடையார்கள்.',
    },
    theme: { en: 'Strength', ta: 'புதுப்பெலன்' },
  },
  {
    id: 'romans-14-6',
    reference: { en: 'Romans 14:6', ta: 'ரோமர் 14:6' },
    verse: {
      en: 'The one who observes the day, observes it in honour of the Lord.',
      ta: 'நாளை விசேஷமாகக் கருதுகிறவன் கர்த்தருக்கென்று அதை விசேஷமாகக் கருதுகிறான்.',
    },
    theme: { en: 'Seasons', ta: 'காலங்கள்' },
  },
];

export const MARQUEE_ITEMS = {
  en: [
    'Sunday Worship · 09:00 AM',
    'Tuesday Bible Study · 06:45 PM',
    'Saturday Fasting Prayer · 10:00 AM',
    'Madakulam Road, Madurai',
    '100+ Gospel Crusades Since 1994',
    'Everyone Is Welcome Home',
  ],
  ta: [
    'ஞாயிறு ஆராதனை · காலை 9:00',
    'செவ்வாய் வேதப் பாடம் · மாலை 6:45',
    'சனி உபவாச ஜெபம் · காலை 10:00',
    'மடக்குளம் சாலை, மதுரை',
    '1994 முதல் 100+ சுவிசேஷக் கூட்டங்கள்',
    'அனைவரையும் அன்புடன் வரவேற்கிறோம்',
  ],
};

export const UI_COPY = {
  nav: {
    events: { en: 'Events', ta: 'நிகழ்வுகள்' },
    services: { en: 'Timings', ta: 'நேரங்கள்' },
    ministries: { en: 'Our Story', ta: 'எம் பயணம்' },
    scripture: { en: 'Word', ta: 'வசனம்' },
    visit: { en: 'Visit', ta: 'வருக' },
    planVisit: { en: 'Plan a Visit', ta: 'வருகை பதிவு' },
  },
  hero: {
    kicker: {
      en: 'Madakulam Road, Madurai · Since 1994',
      ta: 'மடக்குளம் சாலை, மதுரை · 1994 முதல்',
    },
    titleLines: {
      en: ['Come sit in the', 'morning light.'],
      ta: ['அவர் சமூகத்தில்', 'அமைதியாக அமருங்கள்.'],
    },
    subtitle: {
      en: 'Every week we open the doors on Madakulam Road for simple worship, an open Bible, and earnest prayer for our families and city. You are always welcome here.',
      ta: 'ஒவ்வொரு வாரமும் மடக்குளம் சாலை ஆலயத்தின் கதவுகள் உங்களுக்காகத் திறந்திருக்கின்றன. எளிமையான ஆராதனை, ஜீவ வார்த்தை, குடும்பங்களுக்கான ஜெபம் — வாருங்கள்.',
    },
    primaryCta: { en: 'See This Month', ta: 'நிகழ்வுகளைப் பார்க்க' },
    secondaryCta: { en: 'Write a Prayer', ta: 'ஜெபக் குறிப்பு' },
    nextServiceLabel: { en: 'Next service', ta: 'அடுத்த ஆராதனை' },
    liveNow: { en: 'Happening now', ta: 'இப்போது நடைபெறுகிறது' },
  },
  events: {
    sectionKicker: { en: 'Church Bulletin', ta: 'சபை அறிவிப்புகள்' },
    sectionTitle: { en: 'What’s Happening at Living Word', ta: 'ஜீவ வார்த்தையில் வரும் நிகழ்வுகள்' },
    sectionDesc: {
      en: 'From Sunday mornings and Tuesday Bible studies to open-air crusades and quiet fasting days — pull up a chair and join us.',
      ta: 'ஞாயிறு காலை ஆராதனை, வேதப் பாடம், சுவிசேஷக் கூட்டங்கள், உபவாச ஜெபம் — உங்கள் குடும்பத்தோடு பங்கேற்க அன்புடன் அழைக்கிறோம்.',
    },
    searchPlaceholder: {
      en: 'Search by event, pastor, or verse…',
      ta: 'நிகழ்வு, போதகர், வசனம் தேடுக…',
    },
    savedOnly: { en: 'Saved', ta: 'சேமித்தவை' },
    gridLabel: { en: 'Grid', ta: 'கட்டம்' },
    timelineLabel: { en: 'Timeline', ta: 'வரிசையாக' },
    emptyTitle: { en: 'Nothing found for that search', ta: 'பொருத்தமான நிகழ்வுகள் இல்லை' },
    emptyDesc: {
      en: 'Try clearing the filter to see our full calendar.',
      ta: 'வடிகட்டியை நீக்கி அனைத்து நிகழ்வுகளையும் பாருங்கள்.',
    },
    clearFilters: { en: 'Show Everything', ta: 'அனைத்தையும் காட்டு' },
    viewDetails: { en: 'Read More', ta: 'விவரம் காண்க' },
  },
  services: {
    kicker: { en: 'Every Week', ta: 'ஒவ்வொரு வாரமும்' },
    title: { en: 'When Our Doors Are Open', ta: 'ஆலய ஆராதனை நேரங்கள்' },
    subtitle: {
      en: 'Tap any service to peek inside, check the scripture focus, or save it to your calendar.',
      ta: 'எந்த ஆராதனையையும் தொட்டு விவரங்களைக் காணலாம் அல்லது நாள்காட்டியில் சேமிக்கலாம்.',
    },
  },
  heritage: {
    kicker: { en: 'Our Story · Est. 1994', ta: 'எங்கள் பயணம் · 1994 முதல்' },
    title: {
      en: 'Thirty Years of Open Bibles & Warm Benches',
      ta: 'முப்பது ஆண்டுகளாகத் திறந்த வேதமும் அன்பின் ஐக்கியமும்',
    },
    body: {
      en: 'What began in 1994 with a small circle of believers praying for Madurai has grown into a home for generations. Led by Rev. J. Harris alongside Rev. S. Solomon, we keep things uncomplicated: teach the Bible faithfully, pray with people who hurt, and take the good news outside our walls.',
      ta: '1994-ல் மதுரைக்காக ஜெபித்த ஒரு சிறிய குழுவாகத் தொடங்கி, இன்று பல தலைமுறை குடும்பங்களுக்கான ஆலயமாக வளர்ந்துள்ளது. பாஸ்டர் J. ஹாரிஸ் மற்றும் பாஸ்டர் S. சாலமன் ஆகியோரின் வழிநடத்துதலில், சத்தியத்தை உண்மையாகப் போதிப்பதும், கண்ணீரோடு இருப்பவர்களுக்காக ஜெபிப்பதுமே எங்கள் பணி.',
    },
    pastorNote: {
      en: '“If it is your very first Sunday walking through our doors, don’t worry about knowing anyone or dressing a certain way. Just come sit down.”',
      ta: '“முதல் முறையாக ஆலயத்திற்கு வருகிறீர்களா? யாரையும் தெரிந்திருக்க வேண்டும் என்ற கவலை வேண்டாம். மன அமைதியோடு வந்து அமருங்கள்.”',
    },
    stats: [
      { count: 30, suffix: '+', label: { en: 'Years in Madurai', ta: 'ஆண்டுகள் மதுரையில்' } },
      { count: 100, suffix: '+', label: { en: 'Gospel Crusades', ta: 'சுவிசேஷக் கூட்டங்கள்' } },
      { count: 3, suffix: '', label: { en: 'Weekly Gatherings', ta: 'வாராந்திர ஆராதனைகள்' } },
    ],
  },
  scripture: {
    kicker: { en: 'Pause & Read', ta: 'சற்று அமைதியாக வாசியுங்கள்' },
    title: { en: 'A Verse for Today', ta: 'இன்றைய வார்த்தை' },
  },
};
