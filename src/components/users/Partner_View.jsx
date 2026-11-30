import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Search,
  Bell,
  Heart,
  Star,
  X,
  MessageCircle,
  CheckCircle2,
  ShieldCheck,
  MapPin,
  Briefcase,
  GraduationCap,
  Sparkles,
  Crown,
  ChevronRight,
  ChevronDown,
  LogOut,
  SlidersHorizontal,
  UserCheck,
  Camera,
  Phone,
  Lock,
  Undo2,
  Users,
  Calendar,
  Award,
  Check,
  Info,
  Menu,
  Edit3,
  ArrowLeft,
  Send,
  ExternalLink,
  LayoutGrid,
  LayoutDashboard,
  ArrowRight,
  Mail,
  CreditCard,
  Wallet,
  QrCode,
  Building2,
  XCircle,
  Zap,
  List,
  Eye
} from 'lucide-react';
import logoImg from '../../assets/images/common/Logo.jpeg';
import { getProfileFromStorage, getDummyProfileData } from '../../services/info.js';
import { logoutSession } from '../../services/authStorage.js';
import '../../style/users/Partner_View.css';

// Helper to mask partner names to starting letter followed by xxxxxx (e.g., Ananya Sharma -> Axxxxxx)
export const maskName = (name) => {
  if (!name) return 'xxxxxx';
  const trimmed = name.trim();
  if (/^[A-Za-z]xxxxxx$/i.test(trimmed)) {
    return trimmed.charAt(0).toUpperCase() + 'xxxxxx';
  }
  const clean = trimmed.replace(/^(dr|mr|ms|mrs)\.?\s+/i, '');
  const first = clean.charAt(0).toUpperCase() || trimmed.charAt(0).toUpperCase();
  return `${first}xxxxxx`;
};

// --- INITIAL REALISTIC MATCH PROFILES ---
const INITIAL_PROFILES = [
  {
    id: 'VK-84920',
    name: 'Ananya Sharma',
    age: 26,
    height: '5ft 4in',
    city: 'Chennai',
    state: 'Tamil Nadu',
    religion: 'Hindu',
    casteCategory: 'OC',
    community: 'Brahmin - Iyer',
    motherTongue: 'Tamil',
    profession: 'Senior Product Designer',
    company: 'Leading FinTech Unicorn',
    education: 'M.Des, NID Ahmedabad',
    income: '₹18 - 22 LPA',
    maritalStatus: 'Never Married',
    onlineStatus: 'Online',
    isVerified: true,
    compatibility: 95,
    photoCount: 4,
    hasPhoto: true,
    avatarBg: 'vk-pv-avatar-rose',
    avatarInitials: 'A',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&crop=faces&w=600&h=750&q=85',
    about:
      'Warm, family-oriented, and passionate about minimalist design and classical Carnatic music. Looking for an intellectually curious, kind-hearted partner who values mutual respect, career growth, and weekend travel.',
    family: {
      father: 'Retired Chief Manager (SBI)',
      mother: 'Homemaker',
      siblings: '1 Younger Brother (Software Engineer in Bengaluru)',
      familyType: 'Nuclear, Moderate Values',
      nativePlace: 'Mylapore, Chennai'
    },
    horoscope: {
      rashi: 'Libra (Thulam)',
      nakshatra: 'Swathi',
      manglik: 'Non-Manglik'
    }
  },
  {
    id: 'VK-73194',
    name: 'Priya Nair',
    age: 27,
    height: '5ft 5in',
    city: 'Bengaluru',
    state: 'Karnataka',
    religion: 'Hindu',
    casteCategory: 'OC',
    community: 'Nair',
    motherTongue: 'Malayalam / English',
    profession: 'Lead Data Scientist',
    company: 'Global Cloud Corp',
    education: 'M.Tech, IISc Bengaluru',
    income: '₹24 - 30 LPA',
    maritalStatus: 'Never Married',
    onlineStatus: 'Online',
    isVerified: true,
    compatibility: 92,
    photoCount: 3,
    hasPhoto: true,
    avatarBg: 'vk-pv-avatar-emerald',
    avatarInitials: 'P',
    photoUrl: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&crop=faces&w=600&h=750&q=85',
    about:
      'Filter-coffee enthusiast, avid trekker across the Western Ghats, and tech professional. I balance a high-impact analytical career with a deep appreciation for music, culinary experiments, and warm family traditions.',
    family: {
      father: 'Civil Engineering Consultant',
      mother: 'Professor of Literature (Retired)',
      siblings: 'No Siblings (Single Child)',
      familyType: 'Nuclear, Liberal & Traditional Blend',
      nativePlace: 'Kochi / Bengaluru'
    },
    horoscope: {
      rashi: 'Virgo (Kanya)',
      nakshatra: 'Hastham',
      manglik: 'Non-Manglik'
    }
  },
  {
    id: 'VK-61048',
    name: 'Meenakshi Sundaram',
    age: 26,
    height: '5ft 3in',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    religion: 'Hindu',
    casteCategory: 'BC',
    community: 'Kongu Vellalar',
    motherTongue: 'Tamil',
    profession: 'Chartered Accountant (CA)',
    company: 'Big 4 Advisory Firm',
    education: 'CA, B.Com (Hons)',
    income: '₹16 - 20 LPA',
    maritalStatus: 'Never Married',
    onlineStatus: 'Active Today',
    isVerified: true,
    compatibility: 89,
    photoCount: 0,
    hasPhoto: false,
    photoRequested: false,
    avatarBg: 'vk-pv-avatar-slate',
    avatarInitials: 'M',
    photoUrl: '',
    about:
      'Grounded, ambitious, and cheerful individual with an affinity for badminton, classical literature, and exploring temple architecture. Open to relocating to Chennai or Bengaluru post-marriage.',
    family: {
      father: 'Textile Industry Executive',
      mother: 'School Vice Principal',
      siblings: '1 Elder Sister (Married, Pediatrician in Chennai)',
      familyType: 'Joint Family, Traditional Values',
      nativePlace: 'Coimbatore, Tamil Nadu'
    },
    horoscope: {
      rashi: 'Taurus (Rishabam)',
      nakshatra: 'Rohini',
      manglik: 'Sevva Dosham (Anshik)'
    }
  },
  {
    id: 'VK-95213',
    name: 'Karthik Raj',
    age: 28,
    height: '5ft 6in',
    city: 'Hyderabad',
    state: 'Telangana',
    religion: 'Hindu',
    casteCategory: 'OC',
    community: 'Reddy',
    motherTongue: 'Telugu',
    profession: 'Pediatrician (MD)',
    company: 'Super Specialty Hospital',
    education: 'MBBS, MD Pediatrics (Osmania)',
    income: '₹22 - 28 LPA',
    maritalStatus: 'Never Married',
    onlineStatus: 'Active 2h ago',
    isVerified: true,
    compatibility: 88,
    photoCount: 5,
    hasPhoto: true,
    avatarBg: 'vk-pv-avatar-purple',
    avatarInitials: 'K',
    photoUrl: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&crop=faces&w=600&h=750&q=85',
    about:
      'Compassionate doctor dedicated to pediatric healthcare. Outside clinical rounds, I enjoy canvas painting, terrace gardening, and peaceful Sunday dinners with family.',
    family: {
      father: 'Senior State Government Officer (IAS Retd.)',
      mother: 'Homemaker',
      siblings: '1 Younger Brother (MS in Computer Science, USA)',
      familyType: 'Nuclear, Progressive Values',
      nativePlace: 'Hyderabad, Telangana'
    },
    horoscope: {
      rashi: 'Leo (Simham)',
      nakshatra: 'Magham',
      manglik: 'Non-Manglik'
    }
  },
  {
    id: 'VK-50882',
    name: 'Roshni Menon',
    age: 27,
    height: '5ft 4in',
    city: 'Madurai',
    state: 'Tamil Nadu',
    religion: 'Hindu',
    casteCategory: 'BC',
    community: 'Pillai',
    motherTongue: 'Tamil',
    profession: 'Senior Software Engineer',
    company: 'Tier 1 MNC',
    education: 'B.E. Computer Science, CEG Anna University',
    income: '₹20 - 25 LPA',
    maritalStatus: 'Never Married',
    onlineStatus: 'Online',
    isVerified: true,
    compatibility: 93,
    photoCount: 3,
    hasPhoto: true,
    avatarBg: 'vk-pv-avatar-amber',
    avatarInitials: 'R',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&crop=faces&w=600&h=750&q=85',
    about:
      'Energetic, empathetic, and fond of nature photography and road trips down the coastal highway. Looking for a dependable, joyful life partner who believes in mutual equality and shared family bonds.',
    family: {
      father: 'Chief Engineer (TNEB Retd.)',
      mother: 'Government College Lecturer',
      siblings: '1 Elder Brother (Married, Architect in Singapore)',
      familyType: 'Nuclear, Traditional Values',
      nativePlace: 'Madurai, Tamil Nadu'
    },
    horoscope: {
      rashi: 'Gemini (Mithunam)',
      nakshatra: 'Mrigashirsha',
      manglik: 'Non-Manglik'
    }
  },
  {
    id: 'VK-42199',
    name: 'Divya Krishnan',
    age: 26,
    height: '5ft 5in',
    city: 'Chennai',
    state: 'Tamil Nadu',
    religion: 'Hindu',
    casteCategory: 'BC',
    community: 'Chettiar',
    motherTongue: 'Tamil',
    profession: 'Investment Banking Associate',
    company: 'Global Banking Corp',
    education: 'MBA Finance, IIM Bangalore',
    income: '₹26 - 32 LPA',
    maritalStatus: 'Never Married',
    onlineStatus: 'Active 1h ago',
    isVerified: true,
    compatibility: 91,
    photoCount: 4,
    hasPhoto: true,
    avatarBg: 'vk-pv-avatar-rose',
    avatarInitials: 'D',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&crop=faces&w=600&h=750&q=85',
    about:
      'Finance professional with a zest for life, classical arts, and culinary explorations. Value honesty, clear communication, and a balanced outlook towards both career and personal well-being.',
    family: {
      father: 'Wholesale Business Entrepreneur',
      mother: 'Homemaker',
      siblings: '1 Younger Sister (Pursuing M.Arch)',
      familyType: 'Joint Family, Cultured Background',
      nativePlace: 'Karaikudi / Chennai'
    },
    horoscope: {
      rashi: 'Cancer (Kadagam)',
      nakshatra: 'Punarpoosam',
      manglik: 'Non-Manglik'
    }
  },
  {
    id: 'VK-38291',
    name: 'Shruti Iyer',
    age: 27,
    height: '5ft 4in',
    city: 'Chennai',
    state: 'Tamil Nadu',
    religion: 'Hindu',
    casteCategory: 'BC',
    community: 'Mudaliar',
    motherTongue: 'Tamil',
    profession: 'Assistant Director (Govt & Civil Services)',
    company: 'Ministry of Commerce & Industry',
    education: 'MA Public Admin, Anna University',
    income: '₹14 - 18 LPA',
    maritalStatus: 'Never Married',
    onlineStatus: 'Online',
    isVerified: true,
    compatibility: 94,
    photoCount: 3,
    hasPhoto: true,
    avatarBg: 'vk-pv-avatar-emerald',
    avatarInitials: 'S',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&crop=faces&w=600&h=750&q=85',
    about:
      'Civil servant passionate about public policy, classical literature, and community initiatives. Value simplicity, ethical living, and meaningful conversations.',
    family: {
      father: 'Deputy Secretary (Tamil Nadu Govt, Retd)',
      mother: 'High School Headmistress',
      siblings: '1 Elder Brother (Chartered Accountant in Chennai)',
      familyType: 'Nuclear Family, Cultured Values',
      nativePlace: 'Vellore / Chennai'
    },
    horoscope: {
      rashi: 'Libra (Thulam)',
      nakshatra: 'Swathi',
      manglik: 'Non-Manglik'
    }
  },
  {
    id: 'VK-51928',
    name: 'Deepika Venkat',
    age: 28,
    height: '5ft 3in',
    city: 'Chennai',
    state: 'Tamil Nadu',
    religion: 'Hindu',
    casteCategory: 'OC',
    community: 'Brahmin - Iyer',
    motherTongue: 'Tamil',
    profession: 'Assistant Professor (Teaching & Academics)',
    company: 'Tier 1 Engineering College',
    education: 'Ph.D. Computer Science, IIT Madras',
    income: '₹16 - 20 LPA',
    maritalStatus: 'Never Married',
    onlineStatus: 'Active Today',
    isVerified: true,
    compatibility: 93,
    photoCount: 4,
    hasPhoto: true,
    avatarBg: 'vk-pv-avatar-indigo',
    avatarInitials: 'D',
    photoUrl: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&crop=faces&w=600&h=750&q=85',
    about:
      'Academic researcher dedicated to artificial intelligence and higher education. Passionate about Carnatic violin, yoga, and exploring cultural heritage.',
    family: {
      father: 'Senior Advocate (Madras High Court)',
      mother: 'Professor of Physics',
      siblings: 'None (Single Child)',
      familyType: 'Orthodox, Family-Oriented',
      nativePlace: 'Mylapore, Chennai'
    },
    horoscope: {
      rashi: 'Virgo (Kanni)',
      nakshatra: 'Hastham',
      manglik: 'Non-Manglik'
    }
  },
  {
    id: 'VK-67210',
    name: 'Aishwarya Rao',
    age: 26,
    height: '5ft 6in',
    city: 'Bengaluru',
    state: 'Karnataka',
    religion: 'Hindu',
    casteCategory: 'BC',
    community: 'Pillai',
    motherTongue: 'Tamil / English',
    profession: 'Senior Corporate Lawyer (Legal & Law)',
    company: 'Leading National Law Firm',
    education: 'LL.M., NLSIU Bengaluru',
    income: '₹22 - 28 LPA',
    maritalStatus: 'Never Married',
    onlineStatus: 'Online',
    isVerified: true,
    compatibility: 90,
    photoCount: 3,
    hasPhoto: true,
    avatarBg: 'vk-pv-avatar-rose',
    avatarInitials: 'A',
    photoUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&crop=faces&w=600&h=750&q=85',
    about:
      'Corporate attorney practicing M&A law. Enjoys contemporary fiction, weekend tennis, and coffee dates. Looking for a modern, open-minded companion.',
    family: {
      father: 'Managing Director (Logistics Firm)',
      mother: 'Interior Architect',
      siblings: '1 Younger Brother (Pursuing MS in US)',
      familyType: 'Upper Middle Class, Progressive',
      nativePlace: 'Tirunelveli / Bengaluru'
    },
    horoscope: {
      rashi: 'Aquarius (Kumbam)',
      nakshatra: 'Sathayam',
      manglik: 'Non-Manglik'
    }
  },
  {
    id: 'VK-74102',
    name: 'Harini Subramanian',
    age: 27,
    height: '5ft 4in',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    religion: 'Hindu',
    casteCategory: 'MBC',
    community: 'Vanniyar',
    motherTongue: 'Tamil',
    profession: 'Structural Design Engineer (Engineering)',
    company: 'L&T Infrastructure',
    education: 'M.E. Structural Engineering, PSG Tech',
    income: '₹15 - 19 LPA',
    maritalStatus: 'Never Married',
    onlineStatus: 'Active Today',
    isVerified: true,
    compatibility: 91,
    photoCount: 4,
    hasPhoto: true,
    avatarBg: 'vk-pv-avatar-emerald',
    avatarInitials: 'H',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&crop=faces&w=600&h=750&q=85',
    about:
      'Civil engineer who loves creating sustainable structures and landscapes. Outside work, I enjoy organic terrace gardening and classical Bharatanatyam.',
    family: {
      father: 'Agricultural Landlord & Business Owner',
      mother: 'Homemaker',
      siblings: '1 Elder Sister (Married, Architect in Coimbatore)',
      familyType: 'Traditional Agricultural Family',
      nativePlace: 'Pollachi / Coimbatore'
    },
    horoscope: {
      rashi: 'Pisces (Meenam)',
      nakshatra: 'Uthirattathi',
      manglik: 'Non-Manglik'
    }
  },
  {
    id: 'VK-89211',
    name: 'Farhana Begum',
    age: 26,
    height: '5ft 4in',
    city: 'Chennai',
    state: 'Tamil Nadu',
    religion: 'Muslim',
    casteCategory: 'BC',
    community: 'Muslim - Sunni (BCM)',
    motherTongue: 'Tamil / Urdu',
    profession: 'Senior Product Designer',
    company: 'FinTech Payments Ltd',
    education: 'B.Des, IIT Madras',
    income: '₹20 - 24 LPA',
    maritalStatus: 'Never Married',
    onlineStatus: 'Online',
    isVerified: true,
    compatibility: 94,
    photoCount: 4,
    hasPhoto: true,
    avatarBg: 'vk-pv-avatar-emerald',
    avatarInitials: 'F',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&crop=faces&w=600&h=750&q=85',
    about:
      'Passionate digital product designer who appreciates art, modern architecture, and good conversations. Values faith, family harmony, and continuous personal growth.',
    family: {
      father: 'Textile Business Owner (Chennai)',
      mother: 'Homemaker',
      siblings: '1 Younger Brother (Pursuing M.Tech)',
      familyType: 'Nuclear Family, Modern Values',
      nativePlace: 'Triplicane, Chennai'
    },
    horoscope: {
      rashi: 'Not Applicable',
      nakshatra: 'Not Applicable',
      manglik: 'Non-Manglik'
    }
  },
  {
    id: 'VK-91045',
    name: 'Revathi Natarajan',
    age: 27,
    height: '5ft 5in',
    city: 'Bengaluru',
    state: 'Karnataka',
    religion: 'Christian',
    casteCategory: 'BC',
    community: 'Christian - Roman Catholic',
    motherTongue: 'Malayalam / English',
    profession: 'Doctor & Healthcare',
    company: 'St. John’s Medical College Hospital',
    education: 'MBBS, MD Dermatology',
    income: '₹24 - 30 LPA',
    maritalStatus: 'Never Married',
    onlineStatus: 'Active Today',
    isVerified: true,
    compatibility: 92,
    photoCount: 3,
    hasPhoto: true,
    avatarBg: 'vk-pv-avatar-rose',
    avatarInitials: 'R',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&crop=faces&w=600&h=750&q=85',
    about:
      'Dermatologist who balances clinical duties with music and outdoor running. Looking for an empathetic partner with good humor and strong personal values.',
    family: {
      father: 'Chief Medical Officer (Retd)',
      mother: 'Nursing Superintendent',
      siblings: '1 Elder Sister (Married, Architect in UK)',
      familyType: 'Nuclear Family, Educated Background',
      nativePlace: 'Kottayam / Bengaluru'
    },
    horoscope: {
      rashi: 'Not Applicable',
      nakshatra: 'Not Applicable',
      manglik: 'Non-Manglik'
    }
  },
  {
    id: 'VK-45091',
    name: 'Kavya Balasubramanian',
    age: 27,
    height: '5ft 3in',
    city: 'Madurai',
    state: 'Tamil Nadu',
    religion: 'Hindu',
    casteCategory: 'SC',
    community: 'Adi Dravidar',
    motherTongue: 'Tamil',
    profession: 'Assistant Professor (Teaching & Academics)',
    company: 'Madurai Kamaraj University',
    education: 'M.Sc, M.Phil Biotechnology, Ph.D. Scholar',
    income: '₹14 - 18 LPA',
    maritalStatus: 'Never Married',
    onlineStatus: 'Online',
    isVerified: true,
    compatibility: 93,
    photoCount: 3,
    hasPhoto: true,
    avatarBg: 'vk-pv-avatar-indigo',
    avatarInitials: 'K',
    photoUrl: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&crop=faces&w=600&h=750&q=85',
    about:
      'Academic researcher dedicated to environmental biotechnology. Loves reading regional fiction, cooking traditional delicacies, and weekend volunteering.',
    family: {
      father: 'Headmaster (Govt Higher Secondary School)',
      mother: 'Village Administrative Officer (VAO)',
      siblings: '1 Younger Brother (Sub-Inspector of Police)',
      familyType: 'Respectable, Cultured Family',
      nativePlace: 'Madurai, Tamil Nadu'
    },
    horoscope: {
      rashi: 'Aries (Mesham)',
      nakshatra: 'Ashwini',
      manglik: 'Non-Manglik'
    }
  },
  {
    id: 'VK-62018',
    name: 'Sneha Ramesh',
    age: 26,
    height: '5ft 4in',
    city: 'Hyderabad',
    state: 'Telangana',
    religion: 'Hindu',
    casteCategory: 'ST',
    community: 'Konda Reddi',
    motherTongue: 'Telugu',
    profession: 'Lead Software Engineer (IT & Software)',
    company: 'Global Cloud Systems',
    education: 'B.Tech IT, NIT Warangal',
    income: '₹22 - 27 LPA',
    maritalStatus: 'Never Married',
    onlineStatus: 'Online',
    isVerified: true,
    compatibility: 91,
    photoCount: 4,
    hasPhoto: true,
    avatarBg: 'vk-pv-avatar-purple',
    avatarInitials: 'S',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&crop=faces&w=600&h=750&q=85',
    about:
      'Backend software developer building scalable distributed systems. Enjoys badminton, tech podcasts, and exploring nature trails.',
    family: {
      father: 'Divisional Forest Officer (Retd)',
      mother: 'Bank Manager (Canara Bank)',
      siblings: '1 Elder Brother (Data Engineer in Hyderabad)',
      familyType: 'Nuclear, Progressive Mindset',
      nativePlace: 'Warangal / Hyderabad'
    },
    horoscope: {
      rashi: 'Sagittarius (Dhanusu)',
      nakshatra: 'Moolam',
      manglik: 'Non-Manglik'
    }
  },
  {
    id: 'VK-77123',
    name: 'Swathi Chandran',
    age: 26,
    height: '5ft 5in',
    city: 'Chennai',
    state: 'Tamil Nadu',
    religion: 'Jain',
    casteCategory: 'OC',
    community: 'Jain - Shwetambar',
    motherTongue: 'Tamil / Hindi',
    profession: 'Financial Risk Analyst (CA & Finance)',
    company: 'Multinational Investment Bank',
    education: 'CFA, B.Com, Loyola College',
    income: '₹20 - 25 LPA',
    maritalStatus: 'Never Married',
    onlineStatus: 'Active Today',
    isVerified: true,
    compatibility: 90,
    photoCount: 3,
    hasPhoto: true,
    avatarBg: 'vk-pv-avatar-rose',
    avatarInitials: 'S',
    photoUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&crop=faces&w=600&h=750&q=85',
    about:
      'Finance professional practicing vegetarian and mindful living. Enthusiastic about chess, classical vocal music, and travel.',
    family: {
      father: 'Industrial Hardware Merchant (Chennai)',
      mother: 'Homemaker',
      siblings: '1 Elder Sister (Married, CA in Mumbai)',
      familyType: 'Joint Family, Deep Cultural Roots',
      nativePlace: 'Sowcarpet, Chennai'
    },
    horoscope: {
      rashi: 'Taurus (Rishabam)',
      nakshatra: 'Krithigai',
      manglik: 'Non-Manglik'
    }
  }
];

const RELIGION_OPTIONS = ['All', 'Hindu', 'Muslim', 'Christian', 'Jain', 'Sikh'];

const CASTE_OPTIONS = ['All', 'OC', 'BC', 'MBC', 'SC', 'ST'];

const PROFESSION_CATEGORIES = [
  { label: 'All', keywords: [] },
  { label: 'IT & Software', keywords: ['software', 'tech', 'data', 'developer', 'cloud'] },
  { label: 'Doctor & Healthcare', keywords: ['doctor', 'pediatrician', 'md', 'mbbs', 'medical'] },
  { label: 'CA & Finance', keywords: ['chartered', 'ca', 'finance', 'banking', 'investment'] },
  { label: 'Product & Design', keywords: ['designer', 'design', 'ui/ux', 'product'] },
  { label: 'Engineering', keywords: ['engineer', 'engineering', 'civil', 'mechanical', 'structural'] },
  { label: 'Govt & Civil Services', keywords: ['govt', 'government', 'civil service', 'director', 'officer', 'ministry', 'commissioner'] },
  { label: 'Teaching & Academics', keywords: ['professor', 'teacher', 'academics', 'lecturer', 'researcher'] },
  { label: 'Legal & Law', keywords: ['lawyer', 'legal', 'advocate', 'counsel'] },
  { label: 'Business & Management', keywords: ['business', 'founder', 'management', 'operations', 'manager'] }
];

// --- PAID PLAN DURATIONS ---
const PAID_CUSTOM_DURATIONS = [
  { id: '1 Month', label: '1 Month' },
  { id: '3 Months', label: '3 Months', popular: true },
  { id: '6 Months', label: '6 Months' },
  { id: '1 Year', label: '1 Year' }
];

export default function Partner_View() {
  const navigate = useNavigate();
  const location = useLocation();

  // Retrieve user data passed from Matrimony registration or localStorage
  const registeredUser = useMemo(() => {
    if (location.state && location.state.profileData) {
      return location.state.profileData;
    }
    const stored = getProfileFromStorage();
    if (stored) return stored;
    return getDummyProfileData();
  }, [location.state]);

  // Navigation & View States
  const [activeNav, setActiveNav] = useState(() => {
    if (typeof window !== 'undefined' && (window.location.hash.includes('matches') || location.pathname === '/matches')) {
      return 'matches';
    }
    return 'dashboard';
  }); // 'dashboard' | 'matches' | 'search' | 'shortlisted' | 'activity' | 'preview' | 'messenger' | 'upgrade'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [isPaidMember, setIsPaidMember] = useState(false);
  const [returnNavAfterUpgrade, setReturnNavAfterUpgrade] = useState('search');

  // Profiles & Interactive States
  const PROFILE_WEIGHTS = ['54 kg', '56 kg', '52 kg', '60 kg', '55 kg', '57 kg', '53 kg', '51 kg', '59 kg', '55 kg', '54 kg', '58 kg', '52 kg', '56 kg', '57 kg'];
  const [profiles, setProfiles] = useState(() =>
    INITIAL_PROFILES.map((p, idx) => ({
      ...p,
      gender: p.gender || (p.id === 'VK-95213' ? 'Male' : 'Female'),
      weight: p.weight || PROFILE_WEIGHTS[idx % PROFILE_WEIGHTS.length]
    }))
  );
  const [interestedIds, setInterestedIds] = useState(['VK-73194']);
  const [shortlistedIds, setShortlistedIds] = useState(['VK-84920']);
  const [ignoredProfiles, setIgnoredProfiles] = useState([]);
  const [photoRequestedIds, setPhotoRequestedIds] = useState([]);

  // Filter & Search States
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All'); // 'All' | 'Verified' | 'Online Now' | 'Near Me' | 'High Compatibility'
  const [previewTab, setPreviewTab] = useState('full'); // 'full' | 'card'

  // Modals & Drawers
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [chatProfile, setChatProfile] = useState(null);
  const [chatMessages, setChatMessages] = useState({
    'VK-73194': [
      { sender: 'them', text: 'Hello! Thank you for expressing interest in my profile. Happy to connect.', time: '11:20 AM' }
    ]
  });
  const [newMessage, setNewMessage] = useState('');

  // Membership Upgrade Duration State
  const [paidDuration, setPaidDuration] = useState('3 Months');

  // Toast Notification Feedback
  const [toast, setToast] = useState(null);

  // Profile Account Dropdown State
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const profileDropdownRef = useRef(null);

  // Sidebar Facet Filters State
  const [selectedReligion, setSelectedReligion] = useState('All');
  const [selectedCaste, setSelectedCaste] = useState('All');
  const [selectedCity, setSelectedCity] = useState('All');
  const [selectedProfession, setSelectedProfession] = useState('All');
  const [selectedMaritalStatus, setSelectedMaritalStatus] = useState('All');
  const [photoOnly, setPhotoOnly] = useState(false);
  const [maxAge, setMaxAge] = useState(32);

  const handleResetFilters = () => {
    setSelectedReligion('All');
    setSelectedCaste('All');
    setSelectedCity('All');
    setSelectedProfession('All');
    setSelectedMaritalStatus('All');
    setPhotoOnly(false);
    setMaxAge(32);
    setActiveFilter('All');
    setSearchQuery('');
  };

  const activeFilterCount =
    (selectedReligion !== 'All' ? 1 : 0) +
    (selectedCaste !== 'All' ? 1 : 0) +
    (selectedCity !== 'All' ? 1 : 0) +
    (selectedProfession !== 'All' ? 1 : 0) +
    (selectedMaritalStatus !== 'All' ? 1 : 0) +
    (photoOnly ? 1 : 0) +
    (maxAge < 32 ? 1 : 0) +
    (activeFilter !== 'All' ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  // Close profile dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(e.target)) {
        setIsProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleEditProfile = () => {
    setIsProfileDropdownOpen(false);
    navigate('/edit-profile', { state: { profileData: registeredUser } });
  };

  const handleLogout = () => {
    setIsProfileDropdownOpen(false);
    logoutSession();
    navigate('/');
  };

  const showToast = (message, undoProfile = null) => {
    setToast({ message, undoProfile });
    setTimeout(() => {
      setToast((prev) => (prev && prev.message === message ? null : prev));
    }, 4500);
  };

  const isProfileLocked = (activeNav === 'matches' || activeNav === 'search') && !isPaidMember;
  const getDisplayName = (name) => (isProfileLocked ? maskName(name) : name);

  const handleProfileCardClick = (profile) => {
    if (isProfileLocked) {
      showToast('Upgrade to a Paid Plan to view full profile details and photos.');
      setReturnNavAfterUpgrade(activeNav);
      setActiveNav('upgrade');
      return;
    }
    setSelectedProfile(profile);
  };

  // --- ACTIONS ---
  const handleToggleInterest = (profile, e) => {
    if (e) e.stopPropagation();
    const isAlreadySent = interestedIds.includes(profile.id);
    if (isAlreadySent) {
      setInterestedIds((prev) => prev.filter((id) => id !== profile.id));
      showToast(`Withdrew interest from ${profile.name}`);
    } else {
      setInterestedIds((prev) => [...prev, profile.id]);
      showToast(`Express Interest sent to ${profile.name}!`);
    }
  };

  const handleToggleShortlist = (profile, e) => {
    if (e) e.stopPropagation();
    const isShortlisted = shortlistedIds.includes(profile.id);
    if (isShortlisted) {
      setShortlistedIds((prev) => prev.filter((id) => id !== profile.id));
      showToast(`Removed ${profile.name} from Favorites`);
    } else {
      setShortlistedIds((prev) => [...prev, profile.id]);
      showToast(`Added ${profile.name} to Favorites`);
    }
  };

  const handleIgnoreProfile = (profile, e) => {
    if (e) e.stopPropagation();
    setIgnoredProfiles((prev) => [...prev, profile.id]);
    showToast(`Ignored ${profile.name}'s profile`, profile);
  };

  const handleUndoIgnore = (profile) => {
    setIgnoredProfiles((prev) => prev.filter((id) => id !== profile.id));
    setToast(null);
  };

  const handleRequestPhoto = (profile, e) => {
    if (e) e.stopPropagation();
    if (!photoRequestedIds.includes(profile.id)) {
      setPhotoRequestedIds((prev) => [...prev, profile.id]);
      showToast(`Photo request sent to ${profile.name}`);
    }
  };

  const handleSendChatMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !chatProfile) return;
    const msg = {
      sender: 'me',
      text: newMessage.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatMessages((prev) => ({
      ...prev,
      [chatProfile.id]: [...(prev[chatProfile.id] || []), msg]
    }));
    setNewMessage('');
  };

  // --- DAILY 10 AUTO-GENERATED MATCHES ---
  const dailyMatches = useMemo(() => {
    return profiles
      .filter((p) => !ignoredProfiles.includes(p.id))
      .slice(0, 10);
  }, [profiles, ignoredProfiles]);

  // --- FILTERED PROFILES ---
  const visibleProfiles = useMemo(() => {
    if (activeNav === 'matches') {
      return dailyMatches;
    }

    return profiles
      .filter((p) => !ignoredProfiles.includes(p.id))
      .filter((p) => {
        if (activeNav === 'shortlisted') {
          return shortlistedIds.includes(p.id);
        }
        return true;
      })
      .filter((p) => {
        if (activeFilter === 'Verified') return p.isVerified;
        if (activeFilter === 'Near Me') {
          const c = p.city.toLowerCase();
          return c === 'chennai' || c === 'bengaluru' || c === 'coimbatore';
        }
        if (activeFilter === 'With Photo') return p.hasPhoto;
        return true;
      })
      .filter((p) => {
        if (photoOnly && !p.hasPhoto) return false;
        if (p.age > maxAge) return false;
        if (selectedReligion !== 'All' && (!p.religion || p.religion.toLowerCase() !== selectedReligion.toLowerCase())) {
          return false;
        }
        if (selectedCaste !== 'All' && (!p.casteCategory || p.casteCategory.toLowerCase() !== selectedCaste.toLowerCase())) {
          return false;
        }
        if (selectedCity !== 'All' && p.city.toLowerCase() !== selectedCity.toLowerCase()) {
          return false;
        }
        if (selectedProfession !== 'All') {
          const cat = PROFESSION_CATEGORIES.find((c) => c.label === selectedProfession);
          if (cat && cat.keywords.length > 0) {
            const pProf = p.profession.toLowerCase();
            const hasMatch = cat.keywords.some((kw) => pProf.includes(kw));
            if (!hasMatch) return false;
          } else if (!p.profession.toLowerCase().includes(selectedProfession.toLowerCase())) {
            return false;
          }
        }
        if (selectedMaritalStatus !== 'All' && p.maritalStatus !== selectedMaritalStatus) {
          return false;
        }
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.profession.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q) ||
          p.community.toLowerCase().includes(q) ||
          p.education.toLowerCase().includes(q) ||
          String(p.age).includes(q)
        );
      });
  }, [
    dailyMatches,
    profiles,
    ignoredProfiles,
    activeNav,
    shortlistedIds,
    activeFilter,
    searchQuery,
    photoOnly,
    maxAge,
    selectedReligion,
    selectedCaste,
    selectedCity,
    selectedProfession,
    selectedMaritalStatus
  ]);

  const filterPills = ['All', 'Verified', 'Near Me', 'With Photo'];

  // Avatar photo & initials for display
  const userPhoto =
    registeredUser?.photos && registeredUser.photos.length > 0
      ? typeof registeredUser.photos[0] === 'string'
        ? registeredUser.photos[0]
        : registeredUser.photos[0]?.url
      : null;

  const userInitials = (registeredUser?.fullName || 'VK')
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();

  return (
    <div className="vk-pv-root">
      {/* ================= TOP NAVIGATION BAR ================= */}
      <header className="vk-pv-header">
        <div className="vk-pv-header-container">
          {/* Brand Logo & Mobile Toggle */}
          <div className="vk-pv-brand-wrap">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="vk-pv-mobile-menu-btn"
              aria-label="Toggle Menu"
            >
              <Menu className="vk-pv-icon-sm" />
            </button>
            <div
              onClick={() => {
                setActiveNav('matches');
                setActiveFilter('All');
              }}
              className="vk-pv-logo-link"
              title="VK Fest Hub Matrimony"
            >
              <img src={logoImg} alt="VK Fest Hub Logo" className="vk-pv-brand-logo-img" />
              <div className="vk-pv-brand-title-box">
                <span className="vk-pv-brand-title">
                  VK <span className="vk-pv-brand-highlight">Matrimony</span>
                </span>
              </div>
            </div>
          </div>

          {/* Center Search Bar */}
          <div className="vk-pv-search-box-desktop">
            <div className="vk-pv-search-input-wrap">
              <Search className="vk-pv-search-icon" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search with details"
                className="vk-pv-search-input"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="vk-pv-search-clear">
                  <X className="vk-pv-icon-sm" />
                </button>
              )}
            </div>
          </div>

          {/* Right User Actions */}
          <div className="vk-pv-header-actions">
            <button
              onClick={() => setActiveNav('activity')}
              className="vk-pv-icon-btn"
              title="Notifications & Activity"
            >
              <Bell className="vk-pv-icon-sm" />
              <span className="vk-pv-notification-badge" />
            </button>

            <div className="vk-pv-header-divider" />

            {/* Quick Link back to Matrimony Portal */}
            <button
              onClick={() => navigate('/matrimony')}
              className="vk-pv-portal-link"
              title="Back to Matrimony Home"
            >
              <span>Matrimony Home</span>
              <ExternalLink className="vk-pv-icon-xs" />
            </button>

            {/* Logged in User Profile Dropdown */}
            <div className="vk-pv-user-dropdown-wrap" ref={profileDropdownRef}>
              <button
                type="button"
                onClick={() => setIsProfileDropdownOpen((prev) => !prev)}
                className="vk-pv-user-pill"
                title="Account menu"
                aria-expanded={isProfileDropdownOpen}
              >
                <div className="vk-pv-user-avatar">
                  {userPhoto ? (
                    <img
                      src={userPhoto}
                      alt={registeredUser?.fullName || 'User'}
                      className="vk-pv-avatar-img-circle"
                    />
                  ) : (
                    userInitials
                  )}
                </div>
                <div className="vk-pv-user-meta-header">
                  <span className="vk-pv-user-name-short">{registeredUser?.fullName || 'Candidate'}</span>
                  <span className="vk-pv-user-id-short">{registeredUser?.regId || 'VK-User'}</span>
                </div>
                <ChevronDown className={`vk-pv-icon-xs vk-pv-chevron ${isProfileDropdownOpen ? 'open' : ''}`} />
              </button>

              {isProfileDropdownOpen && (
                <div className="vk-pv-profile-dropdown" role="menu">
                  <div className="vk-pv-dropdown-header">
                    <span className="vk-pv-dropdown-name">{registeredUser?.fullName || 'Candidate Profile'}</span>
                    <div className="vk-pv-dropdown-id-badge">
                      <ShieldCheck className="vk-pv-icon-xs text-gold" />
                      <span>Matrimony ID: <strong>{registeredUser?.regId || 'VK-50767'}</strong></span>
                    </div>
                  </div>

                  <div className="vk-pv-dropdown-divider" />

                  <button
                    type="button"
                    className="vk-pv-dropdown-item"
                    onClick={handleEditProfile}
                    role="menuitem"
                  >
                    <Edit3 className="vk-pv-icon-sm text-maroon" />
                    <span>Edit Profile</span>
                  </button>

                  <div className="vk-pv-dropdown-divider" />

                  <button
                    type="button"
                    className="vk-pv-dropdown-item vk-pv-dropdown-logout"
                    onClick={handleLogout}
                    role="menuitem"
                  >
                    <LogOut className="vk-pv-icon-sm text-red" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="vk-pv-search-box-mobile">
          <div className="vk-pv-search-input-wrap">
            <Search className="vk-pv-search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search with details"
              className="vk-pv-search-input"
            />
          </div>
        </div>
      </header>

      {/* ================= MAIN THREE-COLUMN CONTAINER ================= */}
      <div className="vk-pv-main-container">
        <div className="vk-pv-grid-layout">
          {/* ---------------- LEFT SIDEBAR (USER SUMMARY & NAV) ---------------- */}
          <aside
            className={`vk-pv-left-col ${mobileMenuOpen ? 'vk-pv-mobile-open' : 'vk-pv-mobile-closed'}`}
          >
            {/* Logged-in User Profile Card */}
            <div className="vk-pv-card vk-pv-user-summary-card">
              <div className="vk-pv-user-card-header">
                <div className="vk-pv-avatar-box">
                  <div className="vk-pv-avatar-circle">
                    {userPhoto ? (
                      <img
                        src={userPhoto}
                        alt={registeredUser?.fullName || 'User'}
                        className="vk-pv-avatar-img-circle"
                      />
                    ) : (
                      userInitials
                    )}
                  </div>
                  <span className="vk-pv-status-indicator" title="Profile Active" />
                </div>
                <div className="vk-pv-user-info-text">
                  <h2 className="vk-pv-user-greeting">Hi, {registeredUser?.fullName?.split(' ')[0] || 'Vijay'}!</h2>
                  <p className="vk-pv-user-id-text">ID: {registeredUser?.regId || 'VK-90428'}</p>
                  <button
                    onClick={() => navigate('/edit-profile', { state: { profileData: registeredUser } })}
                    className="vk-pv-edit-btn"
                    title="Edit Candidate Profile"
                  >
                    <Edit3 className="vk-pv-icon-xs" />
                    <span>Edit Profile</span>
                  </button>
                </div>
              </div>

              {/* Profile Completion Meter */}
              <div className="vk-pv-profile-meter">
                <div className="vk-pv-meter-label-row">
                  <span className="vk-pv-meter-title">Profile Strength</span>
                  <span className="vk-pv-meter-value">85%</span>
                </div>
                <div className="vk-pv-meter-track">
                  <div className="vk-pv-meter-fill" style={{ width: '85%' }} />
                </div>
              </div>
            </div>

            {/* Navigation Menu */}
            <nav className="vk-pv-nav-menu">
              {/* 1. Dashboard */}
              <button
                type="button"
                onClick={() => {
                  setActiveNav('dashboard');
                  setMobileMenuOpen(false);
                }}
                className={`vk-pv-nav-item ${activeNav === 'dashboard' ? 'vk-pv-nav-item-active' : ''}`}
              >
                <span className="vk-pv-nav-label-box">
                  <LayoutDashboard className="vk-pv-icon-sm" />
                  <span>Dashboard</span>
                </span>
              </button>

              {/* 2. Daily Matches */}
              <button
                type="button"
                onClick={() => {
                  setActiveNav('matches');
                  setMobileMenuOpen(false);
                }}
                className={`vk-pv-nav-item ${activeNav === 'matches' ? 'vk-pv-nav-item-active' : ''}`}
              >
                <span className="vk-pv-nav-label-box">
                  <Users className="vk-pv-icon-sm" />
                  <span>Daily Matches</span>
                </span>
                <span className="vk-pv-counter-badge">
                  {dailyMatches.length}
                </span>
              </button>

              {/* 3. Search Partners */}
              <button
                type="button"
                onClick={() => {
                  setActiveNav('search');
                  setMobileMenuOpen(false);
                }}
                className={`vk-pv-nav-item ${activeNav === 'search' ? 'vk-pv-nav-item-active' : ''}`}
              >
                <span className="vk-pv-nav-label-box">
                  <Search className="vk-pv-icon-sm" />
                  <span>Search Partners</span>
                </span>
              </button>

              {/* 4. Favorites */}
              <button
                type="button"
                onClick={() => {
                  setActiveNav('shortlisted');
                  setMobileMenuOpen(false);
                }}
                className={`vk-pv-nav-item ${activeNav === 'shortlisted' ? 'vk-pv-nav-item-active' : ''}`}
              >
                <span className="vk-pv-nav-label-box">
                  <Star className="vk-pv-icon-sm" />
                  <span>Favorites</span>
                </span>
                <span className="vk-pv-counter-badge vk-pv-counter-amber">
                  {shortlistedIds.length}
                </span>
              </button>

              {/* 5. Sent Interests */}
              <button
                type="button"
                onClick={() => {
                  setActiveNav('activity');
                  setMobileMenuOpen(false);
                }}
                className={`vk-pv-nav-item ${activeNav === 'activity' ? 'vk-pv-nav-item-active' : ''}`}
              >
                <span className="vk-pv-nav-label-box">
                  <Heart className="vk-pv-icon-sm" />
                  <span>Sent Interests</span>
                </span>
                <span className="vk-pv-counter-badge vk-pv-counter-maroon">
                  {interestedIds.length}
                </span>
              </button>

              {/* 6. How Others See Me? */}
              <button
                type="button"
                onClick={() => {
                  setActiveNav('preview');
                  setMobileMenuOpen(false);
                }}
                className={`vk-pv-nav-item ${activeNav === 'preview' ? 'vk-pv-nav-item-active' : ''}`}
              >
                <span className="vk-pv-nav-label-box">
                  <Eye className="vk-pv-icon-sm" />
                  <span>How Others See Me?</span>
                </span>
              </button>

              {/* 7. Messenger */}
              <button
                type="button"
                onClick={() => {
                  setActiveNav('messenger');
                  setMobileMenuOpen(false);
                }}
                className={`vk-pv-nav-item ${activeNav === 'messenger' ? 'vk-pv-nav-item-active' : ''}`}
              >
                <span className="vk-pv-nav-label-box">
                  <MessageCircle className="vk-pv-icon-sm" />
                  <span>Messenger</span>
                </span>
                <ChevronRight className="vk-pv-icon-xs text-slate-400" />
              </button>

              {/* 8. Upgrade Plans */}
              <button
                type="button"
                onClick={() => {
                  setActiveNav('upgrade');
                  setMobileMenuOpen(false);
                }}
                className={`vk-pv-nav-item ${activeNav === 'upgrade' ? 'vk-pv-nav-item-active' : ''}`}
              >
                <span className="vk-pv-nav-label-box">
                  <Crown className="vk-pv-icon-sm text-amber-600" />
                  <span>Upgrade Plans</span>
                  <span className="vk-pv-badge-offer">55% OFF</span>
                </span>
                <ChevronRight className="vk-pv-icon-xs text-slate-400" />
              </button>

              {/* Divider & Logout Button */}
              <div className="vk-pv-nav-divider" />
              <button
                type="button"
                onClick={handleLogout}
                className="vk-pv-nav-item vk-pv-nav-logout"
                title="Log out of Matrimony"
              >
                <span className="vk-pv-nav-label-box">
                  <LogOut className="vk-pv-icon-sm" />
                  <span>Logout</span>
                </span>
              </button>
            </nav>

            {/* Interactive Search & Match Filters Card (Search Partners only) */}
            {activeNav === 'search' && (
            <div className="vk-pv-card vk-pv-filter-sidebar-card">
              <div className="vk-pv-filter-sidebar-head">
                <div className="vk-pv-filter-sidebar-title-box">
                  <SlidersHorizontal className="vk-pv-icon-sm text-maroon" />
                  <h3 className="vk-pv-filter-sidebar-title">Refine Matches</h3>
                </div>
                {activeFilterCount > 0 && (
                  <button
                    onClick={handleResetFilters}
                    className="vk-pv-filter-reset-btn"
                    title="Reset all filters"
                  >
                    <Undo2 className="vk-pv-icon-xs" />
                    <span>Reset</span>
                  </button>
                )}
              </div>

              {/* Photos Only Checkbox */}
              <div className="vk-pv-filter-group">
                <label className="vk-pv-checkbox-label">
                  <input
                    type="checkbox"
                    checked={photoOnly}
                    onChange={(e) => setPhotoOnly(e.target.checked)}
                    className="vk-pv-checkbox"
                  />
                  <span>Profiles with Photo only</span>
                </label>
              </div>

              {/* Religion Filter */}
              <div className="vk-pv-filter-group">
                <label className="vk-pv-filter-label-sub">Religion</label>
                <div className="vk-pv-filter-chip-wrap">
                  {RELIGION_OPTIONS.map((rel) => (
                    <button
                      key={rel}
                      type="button"
                      onClick={() => setSelectedReligion(rel)}
                      className={`vk-pv-chip-btn ${selectedReligion === rel ? 'active vk-pv-chip-active' : ''}`}
                    >
                      {rel}
                    </button>
                  ))}
                </div>
              </div>

              {/* Caste Filter */}
              <div className="vk-pv-filter-group">
                <label className="vk-pv-filter-label-sub">Caste</label>
                <div className="vk-pv-filter-chip-wrap">
                  {CASTE_OPTIONS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setSelectedCaste(c)}
                      className={`vk-pv-chip-btn ${selectedCaste === c ? 'active vk-pv-chip-active' : ''}`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* City / Location Filter */}
              <div className="vk-pv-filter-group">
                <label className="vk-pv-filter-label-sub">Location / City</label>
                <div className="vk-pv-filter-chip-wrap">
                  {['All', 'Chennai', 'Bengaluru', 'Coimbatore', 'Hyderabad', 'Madurai'].map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => setSelectedCity(city)}
                      className={`vk-pv-chip-btn ${selectedCity === city ? 'active vk-pv-chip-active' : ''}`}
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>

              {/* Profession Filter */}
              <div className="vk-pv-filter-group">
                <label className="vk-pv-filter-label-sub">Profession</label>
                <div className="vk-pv-filter-chip-wrap">
                  {PROFESSION_CATEGORIES.map((cat) => (
                    <button
                      key={cat.label}
                      type="button"
                      onClick={() => setSelectedProfession(cat.label)}
                      className={`vk-pv-chip-btn ${selectedProfession === cat.label ? 'active vk-pv-chip-active' : ''}`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Age Range Slider */}
              <div className="vk-pv-filter-group">
                <div className="vk-pv-filter-slider-head">
                  <label className="vk-pv-filter-label-sub">Maximum Age</label>
                  <span className="vk-pv-filter-val-badge">{maxAge} years</span>
                </div>
                <input
                  type="range"
                  min="25"
                  max="35"
                  value={maxAge}
                  onChange={(e) => setMaxAge(Number(e.target.value))}
                  className="vk-pv-range-slider"
                />
              </div>

              {/* Marital Status Filter */}
              <div className="vk-pv-filter-group">
                <label className="vk-pv-filter-label-sub">Marital Status</label>
                <div className="vk-pv-filter-chip-wrap">
                  {['All', 'Never Married', 'Divorced'].map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setSelectedMaritalStatus(status)}
                      className={`vk-pv-chip-btn ${
                        selectedMaritalStatus === status ? 'active vk-pv-chip-active' : ''
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            )}

            {/* Quick Matrimony Helpline Card */}
            <div className="vk-pv-card vk-pv-helpline-card">
              <div className="vk-pv-helpline-icon-wrap">
                <Phone className="vk-pv-icon-sm text-maroon" />
              </div>
              <div className="vk-pv-helpline-info">
                <p className="vk-pv-helpline-title">Matrimony Helpline</p>
                <a href="tel:+916369122716" className="vk-pv-helpline-number">
                  +91 63691 22716
                </a>
                <a href="mailto:vkadmin0211@gmail.com" className="vk-pv-helpline-email">
                  <Mail className="vk-pv-icon-xs text-maroon" />
                  <span>vkadmin0211@gmail.com</span>
                </a>
                <p className="vk-pv-helpline-time">9:00 AM - 9:00 PM</p>
              </div>
            </div>
          </aside>

          {/* ---------------- CENTER MAIN CONTENT ---------------- */}
          <main className="vk-pv-center-col">
            {/* VIEW 0: DASHBOARD OVERVIEW */}
            {activeNav === 'dashboard' ? (
              <div className="vk-pv-dashboard-panel">
                {/* Dashboard Welcome Banner */}
                <div className="vk-pv-card vk-pv-dash-welcome-card">
                  <div className="vk-pv-dash-welcome-content">
                    <div className="vk-pv-dash-welcome-text">
                      <div className="vk-pv-dash-badge-row">
                        <span className="vk-pv-dash-status-pill">
                          <span className="vk-pv-dash-pulse-dot" /> Verified Profile
                        </span>
                        <span className="vk-pv-dash-id-pill">
                          ID: {registeredUser?.regId || 'VK-58644'}
                        </span>
                      </div>
                      <h1 className="vk-pv-dash-heading">
                        Welcome to your Partner Dashboard, {registeredUser?.fullName ? registeredUser.fullName.split(' ')[0] : 'Vijay'}!
                      </h1>
                      <p className="vk-pv-dash-subheading">
                        Here is an overview of your matrimonial profile strength, daily curated matches, and connection activity.
                      </p>
                    </div>
                    <div className="vk-pv-dash-welcome-actions">
                      <button
                        type="button"
                        onClick={handleEditProfile}
                        className="vk-pv-btn-dash-edit"
                      >
                        <Edit3 className="vk-pv-icon-xs" />
                        <span>Edit Profile</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveNav('matches')}
                        className="vk-pv-btn-dash-primary"
                      >
                        <span>Explore Daily Matches</span>
                        <ArrowRight className="vk-pv-icon-xs" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* 4 Quick KPI Summary Cards */}
                <div className="vk-pv-dash-kpi-grid">
                  {/* KPI 1: Daily Matches */}
                  <div
                    className="vk-pv-card vk-pv-dash-kpi-card"
                    onClick={() => setActiveNav('matches')}
                    role="button"
                    tabIndex={0}
                  >
                    <div className="vk-pv-dash-kpi-top">
                      <div className="vk-pv-dash-kpi-icon-wrap vk-pv-kpi-maroon">
                        <Users className="vk-pv-icon-md" />
                      </div>
                      <span className="vk-pv-dash-kpi-arrow">
                        <ChevronRight className="vk-pv-icon-xs" />
                      </span>
                    </div>
                    <div className="vk-pv-dash-kpi-val">
                      {dailyMatches.length}
                    </div>
                    <div className="vk-pv-dash-kpi-title">Daily Matches</div>
                    <p className="vk-pv-dash-kpi-desc">
                      New verified partner profiles matching your criteria today
                    </p>
                    <div className="vk-pv-dash-kpi-cta">Browse Matches &rarr;</div>
                  </div>

                  {/* KPI 2: Favorites */}
                  <div
                    className="vk-pv-card vk-pv-dash-kpi-card"
                    onClick={() => setActiveNav('shortlisted')}
                    role="button"
                    tabIndex={0}
                  >
                    <div className="vk-pv-dash-kpi-top">
                      <div className="vk-pv-dash-kpi-icon-wrap vk-pv-kpi-amber">
                        <Star className="vk-pv-icon-md" />
                      </div>
                      <span className="vk-pv-dash-kpi-arrow">
                        <ChevronRight className="vk-pv-icon-xs" />
                      </span>
                    </div>
                    <div className="vk-pv-dash-kpi-val">{shortlistedIds.length}</div>
                    <div className="vk-pv-dash-kpi-title">Favorites</div>
                    <p className="vk-pv-dash-kpi-desc">
                      Candidates you have saved & shortlisted for review
                    </p>
                    <div className="vk-pv-dash-kpi-cta">View Favorites &rarr;</div>
                  </div>

                  {/* KPI 3: Sent Interests */}
                  <div
                    className="vk-pv-card vk-pv-dash-kpi-card"
                    onClick={() => setActiveNav('activity')}
                    role="button"
                    tabIndex={0}
                  >
                    <div className="vk-pv-dash-kpi-top">
                      <div className="vk-pv-dash-kpi-icon-wrap vk-pv-kpi-rose">
                        <Heart className="vk-pv-icon-md" />
                      </div>
                      <span className="vk-pv-dash-kpi-arrow">
                        <ChevronRight className="vk-pv-icon-xs" />
                      </span>
                    </div>
                    <div className="vk-pv-dash-kpi-val">{interestedIds.length}</div>
                    <div className="vk-pv-dash-kpi-title">Sent Interests</div>
                    <p className="vk-pv-dash-kpi-desc">
                      Expressed interests awaiting mutual response
                    </p>
                    <div className="vk-pv-dash-kpi-cta">View Activity &rarr;</div>
                  </div>

                  {/* KPI 4: Messenger */}
                  <div
                    className="vk-pv-card vk-pv-dash-kpi-card"
                    onClick={() => setActiveNav('messenger')}
                    role="button"
                    tabIndex={0}
                  >
                    <div className="vk-pv-dash-kpi-top">
                      <div className="vk-pv-dash-kpi-icon-wrap vk-pv-kpi-emerald">
                        <MessageCircle className="vk-pv-icon-md" />
                      </div>
                      <span className="vk-pv-dash-kpi-arrow">
                        <ChevronRight className="vk-pv-icon-xs" />
                      </span>
                    </div>
                    <div className="vk-pv-dash-kpi-val">1 Active</div>
                    <div className="vk-pv-dash-kpi-title">Messenger</div>
                    <p className="vk-pv-dash-kpi-desc">
                      Direct conversations with prospective partners
                    </p>
                    <div className="vk-pv-dash-kpi-cta">Open Chats &rarr;</div>
                  </div>
                </div>

                {/* Top Recommended Matches Section */}
                <div className="vk-pv-card vk-pv-dash-section-card">
                  <div className="vk-pv-dash-section-head">
                    <div>
                      <div className="vk-pv-dash-section-tag">
                        <Sparkles className="vk-pv-icon-xs text-amber-500" />
                        <span>High Compatibility</span>
                      </div>
                      <h2 className="vk-pv-dash-section-title">
                        Recommended For You
                      </h2>
                      <p className="vk-pv-dash-section-subtitle">
                        Profiles curated according to your horoscope and community preferences
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveNav('matches')}
                      className="vk-pv-dash-viewall-btn"
                    >
                      <span>View All ({dailyMatches.length})</span>
                      <ChevronRight className="vk-pv-icon-xs" />
                    </button>
                  </div>

                  <div className="vk-pv-dash-preview-grid">
                    {profiles.slice(0, 3).map((profile) => {
                      const isInterested = interestedIds.includes(profile.id);
                      const isFav = shortlistedIds.includes(profile.id);
                      return (
                        <div
                          key={profile.id}
                          className="vk-pv-dash-match-card"
                          onClick={() => setSelectedProfile(profile)}
                        >
                          <div className="vk-pv-dash-match-photo-wrap">
                            {profile.hasPhoto ? (
                              <img
                                src={profile.photoUrl}
                                alt={profile.name}
                                className="vk-pv-dash-match-img"
                              />
                            ) : (
                              <div className={`vk-pv-dash-match-avatar-fallback ${profile.avatarBg}`}>
                                <span>{profile.avatarInitials}</span>
                              </div>
                            )}
                            <span className="vk-pv-dash-match-verified">
                              <ShieldCheck className="vk-pv-icon-xs" /> Verified
                            </span>
                          </div>

                          <div className="vk-pv-dash-match-info">
                            <h3 className="vk-pv-dash-match-name">
                              {profile.name}, {profile.age}
                            </h3>
                            <p className="vk-pv-dash-match-sub">
                              {profile.height} • {profile.city} • {profile.community}
                            </p>
                            <p className="vk-pv-dash-match-job">
                              <Briefcase className="vk-pv-icon-xs text-slate-400" />
                              <span>{profile.profession}</span>
                            </p>

                            <div className="vk-pv-dash-match-actions">
                              <button
                                type="button"
                                onClick={(e) => handleToggleInterest(profile, e)}
                                className={`vk-pv-dash-btn-interest ${
                                  isInterested ? 'vk-pv-dash-btn-interested' : ''
                                }`}
                              >
                                <Heart className={`vk-pv-icon-xs ${isInterested ? 'fill-current' : ''}`} />
                                <span>{isInterested ? 'Interested' : 'Express Interest'}</span>
                              </button>
                              <button
                                type="button"
                                onClick={(e) => handleToggleShortlist(profile, e)}
                                className={`vk-pv-dash-btn-fav ${
                                  isFav ? 'vk-pv-dash-btn-fav-active' : ''
                                }`}
                                title={isFav ? 'Remove from Favorites' : 'Add to Favorites'}
                              >
                                <Star className={`vk-pv-icon-xs ${isFav ? 'vk-pv-star-filled' : ''}`} />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Profile Completion & Quick Links 2-Column Banner */}
                <div className="vk-pv-dash-two-col">
                  {/* Left: Profile Strength */}
                  <div className="vk-pv-card vk-pv-dash-widget-card">
                    <div className="vk-pv-dash-widget-head">
                      <div className="vk-pv-dash-widget-title-box">
                        <Award className="vk-pv-icon-sm text-maroon" />
                        <h3 className="vk-pv-dash-widget-title">Profile Strength: 85%</h3>
                      </div>
                      <span className="vk-pv-dash-widget-badge">Very Good</span>
                    </div>
                    <div className="vk-pv-meter-track vk-pv-dash-meter">
                      <div className="vk-pv-meter-fill" style={{ width: '85%' }} />
                    </div>
                    <ul className="vk-pv-dash-checklist">
                      <li className="vk-pv-dash-check-done">
                        <CheckCircle2 className="vk-pv-icon-xs text-emerald-600" />
                        <span>Basic details & personal biodata completed</span>
                      </li>
                      <li className="vk-pv-dash-check-done">
                        <CheckCircle2 className="vk-pv-icon-xs text-emerald-600" />
                        <span>Religion, horoscope & nakshatra verified</span>
                      </li>
                      <li className="vk-pv-dash-check-done">
                        <CheckCircle2 className="vk-pv-icon-xs text-emerald-600" />
                        <span>Profile photos added and approved</span>
                      </li>
                      <li className="vk-pv-dash-check-pending">
                        <Sparkles className="vk-pv-icon-xs text-amber-500" />
                        <span>Add ID document for 100% verified badge</span>
                      </li>
                    </ul>
                    <button
                      type="button"
                      onClick={handleEditProfile}
                      className="vk-pv-btn-widget-action"
                    >
                      <Edit3 className="vk-pv-icon-xs" />
                      <span>Update Full Profile</span>
                    </button>
                  </div>

                  {/* Right: Premium Membership Upgrade Promo */}
                  <div className="vk-pv-card vk-pv-dash-widget-card vk-pv-dash-promo-card">
                    <div className="vk-pv-dash-widget-head">
                      <div className="vk-pv-dash-widget-title-box">
                        <Crown className="vk-pv-icon-sm text-amber-600" />
                        <h3 className="vk-pv-dash-widget-title">VK Matrimony Premium</h3>
                      </div>
                      <span className="vk-pv-badge-offer">55% OFF</span>
                    </div>
                    <p className="vk-pv-dash-promo-desc">
                      Upgrade to view direct phone numbers, send unlimited personalized chats, and request horoscope matching.
                    </p>
                    <div className="vk-pv-dash-promo-features">
                      <div className="vk-pv-dash-promo-item">
                        <Check className="vk-pv-icon-xs text-emerald-600" />
                        <span>Direct Contact Numbers</span>
                      </div>
                      <div className="vk-pv-dash-promo-item">
                        <Check className="vk-pv-icon-xs text-emerald-600" />
                        <span>Unlimited Direct Messaging</span>
                      </div>
                      <div className="vk-pv-dash-promo-item">
                        <Check className="vk-pv-icon-xs text-emerald-600" />
                        <span>Horoscope Matching Report</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveNav('upgrade')}
                      className="vk-pv-btn-promo-action"
                    >
                      <Crown className="vk-pv-icon-xs" />
                      <span>Upgrade Plan Now</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : activeNav === 'upgrade' ? (
              <div className="vk-pv-card vk-pv-upgrade-panel">
                <div className="vk-pv-upgrade-header">
                  <div>
                    <div className="vk-pv-badge-pill-header">
                      <Sparkles className="vk-pv-icon-xs text-amber-500" />
                      <span>Membership Plans</span>
                    </div>
                    <h1 className="vk-pv-view-title">Upgrade Your Plan</h1>
                    <p className="vk-pv-view-subtitle">
                      Compare Free Plan benefits with our Paid Plan to unlock direct contact & messaging.
                    </p>
                  </div>
                  <button onClick={() => setActiveNav('matches')} className="vk-pv-btn-secondary">
                    Back to Matches
                  </button>
                </div>

                {/* Two Plan Cards Grid: Free Plan & Paid Plan */}
                <div className="vk-pv-two-plans-grid">
                  {/* CARD 1: FREE PLAN */}
                  <div className="vk-pv-plan-card vk-pv-plan-free">
                    <div className="vk-pv-plan-head-wrap">
                      <div className="vk-pv-plan-badge vk-pv-plan-badge-free">
                        <span>FREE PLAN</span>
                      </div>
                      <span className="vk-pv-plan-status-pill vk-pv-status-free">
                        Current Plan (Active)
                      </span>
                    </div>

                    <h2 className="vk-pv-plan-title">Free Plan</h2>
                    <p className="vk-pv-plan-desc">
                      Standard matrimony profile registration with basic exploration features.
                    </p>

                    <div className="vk-pv-plan-pricing-box">
                      <div className="vk-pv-plan-price-row">
                        <span className="vk-pv-plan-main-price">₹0</span>
                        <span className="vk-pv-plan-cycle">/ Free Forever</span>
                      </div>
                      <p className="vk-pv-plan-billing-note">No payment required</p>
                    </div>

                    {/* Free Plan Benefits */}
                    <div className="vk-pv-plan-features-block">
                      <h4 className="vk-pv-features-title">Free Plan Benefits:</h4>
                      <ul className="vk-pv-features-list">
                        <li className="vk-pv-feat-included">
                          <CheckCircle2 className="vk-pv-feat-icon-ok" />
                          <span>Verified Profile & Trust Badge</span>
                        </li>
                        <li className="vk-pv-feat-included">
                          <CheckCircle2 className="vk-pv-feat-icon-ok" />
                          <span>Browse Daily Matches</span>
                        </li>
                        <li className="vk-pv-feat-included">
                          <CheckCircle2 className="vk-pv-feat-icon-ok" />
                          <span>Search Partners & Save to Favorites</span>
                        </li>
                        <li className="vk-pv-feat-included">
                          <CheckCircle2 className="vk-pv-feat-icon-ok" />
                          <span>Send & Receive Express Interests</span>
                        </li>
                      </ul>
                    </div>

                    <div className="vk-pv-plan-footer-action">
                      <button disabled className="vk-pv-btn-free-active">
                        <Check className="vk-pv-icon-xs" />
                        <span>Current Active Plan</span>
                      </button>
                    </div>
                  </div>

                  {/* CARD 2: PAID PLAN */}
                  <div className="vk-pv-plan-card vk-pv-plan-paid">
                    <div className="vk-pv-plan-head-wrap">
                      <div className="vk-pv-plan-badge vk-pv-plan-badge-paid">
                        <Crown className="vk-pv-icon-xs" />
                        <span>PAID PLAN</span>
                      </div>
                      <span className="vk-pv-plan-status-pill vk-pv-status-paid">
                        RECOMMENDED
                      </span>
                    </div>

                    <h2 className="vk-pv-plan-title">Paid Plan</h2>
                    <p className="vk-pv-plan-desc">
                      Unlock full contact details, direct messaging, and priority match visibility.
                    </p>

                    <div className="vk-pv-plan-pricing-box vk-pv-paid-pricing-box">
                      <div className="vk-pv-plan-price-row">
                        <span className="vk-pv-plan-main-price text-maroon">₹xxxx</span>
                        <span className="vk-pv-plan-cycle">/ {paidDuration}</span>
                      </div>
                      <p className="vk-pv-plan-billing-note">
                        Includes all premium matchmaking features
                      </p>
                    </div>

                    {/* Paid Plan Benefits */}
                    <div className="vk-pv-plan-features-block">
                      <h4 className="vk-pv-features-title">Paid Plan Benefits:</h4>
                      <ul className="vk-pv-features-list">
                        <li className="vk-pv-feat-included">
                          <CheckCircle2 className="vk-pv-feat-icon-ok" />
                          <span>Unlimited Verified Mobile & WhatsApp Numbers</span>
                        </li>
                        <li className="vk-pv-feat-included">
                          <CheckCircle2 className="vk-pv-feat-icon-ok" />
                          <span>Direct Real-Time Messenger Chat</span>
                        </li>
                        <li className="vk-pv-feat-included">
                          <CheckCircle2 className="vk-pv-feat-icon-ok" />
                          <span>Full 10/10 Porutham & Horoscope Report</span>
                        </li>
                        <li className="vk-pv-feat-included">
                          <CheckCircle2 className="vk-pv-feat-icon-ok" />
                          <span>Top Search Feed Profile Spotlight</span>
                        </li>
                      </ul>
                    </div>

                    {/* Duration Options: 1 Month, 3 Months, 6 Months, 1 Year */}
                    <div className="vk-pv-custom-step-card">
                      <div className="vk-pv-custom-step-title">
                        <span>Select Duration:</span>
                      </div>
                      <div className="vk-pv-custom-durations-row">
                        {PAID_CUSTOM_DURATIONS.map((dur) => {
                          const isSelected = paidDuration === dur.id;
                          return (
                            <button
                              key={dur.id}
                              type="button"
                              onClick={() => setPaidDuration(dur.id)}
                              className={`vk-pv-custom-dur-chip ${
                                isSelected ? 'vk-pv-custom-dur-chip-active' : ''
                              }`}
                            >
                              {dur.popular && <span className="vk-pv-dur-badge">Popular</span>}
                              <span className="vk-pv-dur-name">{dur.label}</span>
                              <span className="vk-pv-dur-price">₹xxxx</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="vk-pv-plan-footer-action">
                      <button
                        type="button"
                        disabled={isPaidMember}
                        onClick={() => {
                          setIsPaidMember(true);
                          showToast(`Payment successful for Paid Plan (${paidDuration})! Full partner details are now unlocked.`);
                          setActiveNav(returnNavAfterUpgrade || 'search');
                        }}
                        className="vk-pv-btn-paid-checkout"
                      >
                        {isPaidMember ? (
                          <>
                            <Check className="vk-pv-icon-sm" />
                            <span>Paid Plan Active ✓</span>
                          </>
                        ) : (
                          <>
                            <Zap className="vk-pv-icon-sm" />
                            <span>Proceed to Pay ₹xxxx ({paidDuration}) →</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : activeNav === 'activity' ? (
              /* VIEW 2: ACTIVITY / SENT INTERESTS */
              <div className="vk-pv-card vk-pv-view-panel">
                <div className="vk-pv-panel-head">
                  <h1 className="vk-pv-view-title">Sent Interests & Activity</h1>
                  <p className="vk-pv-view-subtitle">
                    Profiles where you have expressed interest ({interestedIds.length})
                  </p>
                </div>
                {interestedIds.length === 0 ? (
                  <div className="vk-pv-empty-state">
                    <Heart className="vk-pv-empty-icon" />
                    <p className="vk-pv-empty-title">No Interests Sent Yet</p>
                    <p className="vk-pv-empty-desc">
                      Browse through Daily Matches and tap "Express Interest" to connect with potential life partners.
                    </p>
                    <button onClick={() => setActiveNav('matches')} className="vk-pv-btn-primary">
                      Explore Daily Matches
                    </button>
                  </div>
                ) : (
                  <div className="vk-pv-activity-list">
                    {profiles
                      .filter((p) => interestedIds.includes(p.id))
                      .map((p) => (
                        <div
                          key={p.id}
                          onClick={() => setSelectedProfile(p)}
                          className="vk-pv-activity-item"
                        >
                          <div className="vk-pv-activity-left">
                            <div className="vk-pv-activity-avatar">
                              {p.hasPhoto ? (
                                <img src={p.photoUrl} alt={p.name} className="vk-pv-thumb-img" />
                              ) : (
                                <span>{p.avatarInitials}</span>
                              )}
                            </div>
                            <div>
                              <p className="vk-pv-activity-name">
                                {p.name}, {p.age}
                              </p>
                              <p className="vk-pv-activity-meta">
                                {p.profession} • {p.city}
                              </p>
                            </div>
                          </div>
                          <div className="vk-pv-activity-right">
                            <span className="vk-pv-tag-sent">Interest Expressed ✓</span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setChatProfile(p);
                              }}
                              className="vk-pv-btn-chat-outline"
                            >
                              Message
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            ) : activeNav === 'messenger' ? (
              /* VIEW 3: MESSENGER */
              <div className="vk-pv-card vk-pv-view-panel">
                <div className="vk-pv-panel-head">
                  <h1 className="vk-pv-view-title">Messenger & Chats</h1>
                  <p className="vk-pv-view-subtitle">
                    Direct conversations with mutual matches and connections
                  </p>
                </div>
                <div className="vk-pv-chat-conversations">
                  {profiles.slice(0, 4).map((p) => (
                    <div
                      key={p.id}
                      onClick={() => setChatProfile(p)}
                      className="vk-pv-chat-contact-row"
                    >
                      <div className="vk-pv-contact-left">
                        <div className="vk-pv-contact-avatar-box">
                          {p.hasPhoto ? (
                            <img src={p.photoUrl} alt={p.name} className="vk-pv-thumb-img" />
                          ) : (
                            <span>{p.avatarInitials}</span>
                          )}
                          {p.onlineStatus === 'Online' && (
                            <span className="vk-pv-online-dot" />
                          )}
                        </div>
                        <div className="vk-pv-contact-info">
                          <div className="vk-pv-contact-name-row">
                            <span className="vk-pv-contact-name">{p.name}</span>
                            <span className="vk-pv-contact-id">{p.id}</span>
                          </div>
                          <p className="vk-pv-contact-lastmsg">
                            {chatMessages[p.id]?.slice(-1)[0]?.text || 'Tap to start a respectful conversation...'}
                          </p>
                        </div>
                      </div>
                      <span className="vk-pv-btn-open-chat">Chat →</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : activeNav === 'preview' ? (
              /* VIEW: HOW OTHERS SEE ME? */
              <div className="vk-pv-card vk-pv-view-panel">
                <div className="vk-pv-panel-head vk-pv-preview-head">
                  <div className="vk-pv-preview-title-wrap">
                    <div className="vk-pv-preview-badges">
                      <span className="vk-pv-preview-badge-visitor">
                        <Eye className="vk-pv-icon-xs" />
                        <span>Public Visitor Mode</span>
                      </span>
                      <span className="vk-pv-preview-badge-verified">
                        <ShieldCheck className="vk-pv-icon-xs" />
                        <span>ID Verified</span>
                      </span>
                    </div>
                    <h1 className="vk-pv-view-title" style={{ margin: '0 0 4px 0' }}>How Others See Me?</h1>
                    <p className="vk-pv-view-subtitle" style={{ margin: 0 }}>
                      Live preview of how your card and detailed biodata appear to prospective brides, grooms, and their families
                    </p>
                  </div>

                  {/* Toggle Preview View Tabs */}
                  <div className="vk-pv-preview-tabs">
                    <button
                      type="button"
                      onClick={() => setPreviewTab('full')}
                      className={`vk-pv-pill vk-pv-preview-tab-btn ${previewTab === 'full' ? 'vk-pv-pill-active' : ''}`}
                    >
                      <UserCheck className="vk-pv-icon-xs" />
                      <span>Full Biodata View</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewTab('card')}
                      className={`vk-pv-pill vk-pv-preview-tab-btn ${previewTab === 'card' ? 'vk-pv-pill-active' : ''}`}
                    >
                      <LayoutGrid className="vk-pv-icon-xs" />
                      <span>Search & Daily Matches Card View</span>
                    </button>
                  </div>
                </div>

                {/* Privacy & Visibility Callout Bar */}
                <div style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '14px 18px',
                  marginBottom: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '50%',
                      background: '#fff',
                      boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#64748b'
                    }}>
                      <Lock className="vk-pv-icon-sm" />
                    </div>
                    <div>
                      <p style={{ margin: 0, fontWeight: 600, fontSize: '0.88rem', color: '#1e293b' }}>
                        Contact Privacy Protected
                      </p>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b' }}>
                        Your phone number ({registeredUser?.mobileNumber ? `+91 ${registeredUser.mobileNumber.slice(0, 2)}******${registeredUser.mobileNumber.slice(-2)}` : '+91 98******10'}) and email are confidential and only shared upon mutual family interest.
                      </p>
                    </div>
                  </div>
                  <span style={{
                    fontSize: '0.78rem',
                    color: '#800020',
                    background: 'rgba(128, 0, 32, 0.06)',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    fontWeight: 600
                  }}>
                    Profile Strength: 85%
                  </span>
                </div>

                {/* TAB 1: FULL BIODATA PREVIEW */}
                {previewTab === 'full' && (
                  <div style={{
                    background: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.04)'
                  }}>
                    {/* Hero Banner Header */}
                    <div className="vk-pv-modal-banner" style={{ minHeight: '260px' }}>
                      {userPhoto ? (
                        <img
                          src={userPhoto}
                          alt={registeredUser?.fullName || 'Vijay'}
                          className="vk-pv-modal-hero-img"
                        />
                      ) : (
                        <div className="vk-pv-modal-no-photo" style={{ minHeight: '260px' }}>
                          <Camera className="vk-pv-icon-lg text-white/50" />
                          <p>Profile Photo</p>
                        </div>
                      )}
                      <div className="vk-pv-modal-hero-overlay" />

                      <div className="vk-pv-modal-hero-info">
                        <div className="vk-pv-modal-badges">
                          <span className="vk-pv-badge-verified">
                            <ShieldCheck className="vk-pv-icon-xs" /> ID Verified Member
                          </span>
                          <span className="vk-pv-badge-id">{registeredUser?.regId || 'VK-90428'}</span>
                        </div>
                        <h2 className="vk-pv-modal-title">
                          {maskName(registeredUser?.fullName || 'Vijay')}, {registeredUser?.age || 28} Yrs
                        </h2>
                        <p className="vk-pv-modal-subtitle">
                          {registeredUser?.height || '5ft 10in'} • {registeredUser?.city || 'Chennai'}, {registeredUser?.state || 'Tamil Nadu'} •{' '}
                          {registeredUser?.community || 'Brahmin - Iyer'}{registeredUser?.caste ? ` (${registeredUser.caste})` : ''}
                        </p>
                      </div>
                    </div>

                    {/* Biodata Body */}
                    <div className="vk-pv-modal-body" style={{ padding: '24px' }}>
                      {/* About Candidate */}
                      <div className="vk-pv-modal-section">
                        <h4 className="vk-pv-section-heading">About Candidate</h4>
                        <p className="vk-pv-about-box">
                          {registeredUser?.aboutCandidate ||
                            'Warm, intellectually curious and family-oriented Senior Software Architect based in Chennai. Values mutual respect, Carnatic music, weekend road trips and close-knit traditional family celebrations. Looking for a kind-hearted, educated partner with shared values.'}
                        </p>
                      </div>

                      {/* Partner Expectations */}
                      {registeredUser?.partnerExpectations && (
                        <div className="vk-pv-modal-section">
                          <h4 className="vk-pv-section-heading">Partner Expectations</h4>
                          <p className="vk-pv-about-box" style={{ background: '#fdf4f4', borderColor: '#fecaca', color: '#7f1d1d' }}>
                            {registeredUser.partnerExpectations}
                          </p>
                        </div>
                      )}

                      {/* Career & Education */}
                      <div className="vk-pv-modal-section">
                        <h4 className="vk-pv-section-heading">Education & Professional Background</h4>
                        <div className="vk-pv-career-grid">
                          <div className="vk-pv-career-item">
                            <p className="vk-pv-career-label">Current Role / Occupation</p>
                            <p className="vk-pv-career-val">{registeredUser?.occupation || 'Senior Software Architect'}</p>
                            <p className="vk-pv-career-sub">{registeredUser?.companyName || 'Tier 1 Global Cloud Tech'}</p>
                          </div>
                          <div className="vk-pv-career-item">
                            <p className="vk-pv-career-label">Highest Qualification</p>
                            <p className="vk-pv-career-val">{registeredUser?.highestQualification || 'B.Tech / B.E.'}</p>
                            <p className="vk-pv-career-sub">
                              {registeredUser?.educationStream || 'Computer Science & Engineering'} • Package: {registeredUser?.annualIncome || '₹26 - 32 Lakhs'}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Family Background */}
                      <div className="vk-pv-modal-section">
                        <h4 className="vk-pv-section-heading">Family Background</h4>
                        <div className="vk-pv-family-grid">
                          <div>
                            <span className="vk-pv-family-label">Father’s Profession</span>
                            <span className="vk-pv-family-val">{registeredUser?.fatherOccupation || 'Retired Chief General Manager (SBI)'}</span>
                          </div>
                          <div>
                            <span className="vk-pv-family-label">Mother’s Profession</span>
                            <span className="vk-pv-family-val">{registeredUser?.motherOccupation || 'Homemaker'}</span>
                          </div>
                          <div>
                            <span className="vk-pv-family-label">Siblings</span>
                            <span className="vk-pv-family-val">{registeredUser?.siblings || '1 Younger Sister (Married)'}</span>
                          </div>
                          <div>
                            <span className="vk-pv-family-label">Family Values & Origin</span>
                            <span className="vk-pv-family-val">
                              {registeredUser?.familyType || 'Nuclear Family'} • {registeredUser?.nativePlace || 'Mylapore, Chennai'}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Horoscope Details */}
                      <div className="vk-pv-modal-section">
                        <h4 className="vk-pv-section-heading">Horoscope (Jathagam) Details</h4>
                        <div className="vk-pv-horoscope-grid">
                          <div className="vk-pv-horo-item">
                            <p className="vk-pv-horo-label">Rasi</p>
                            <p className="vk-pv-horo-val">{registeredUser?.rasi || 'Thulam (Libra)'}</p>
                          </div>
                          <div className="vk-pv-horo-item">
                            <p className="vk-pv-horo-label">Nakshatra / Star</p>
                            <p className="vk-pv-horo-val">{registeredUser?.star || 'Swathi'}</p>
                          </div>
                          <div className="vk-pv-horo-item">
                            <p className="vk-pv-horo-label">Gothram</p>
                            <p className="vk-pv-horo-val">{registeredUser?.gothram || 'Kashyapa'}</p>
                          </div>
                          <div className="vk-pv-horo-item">
                            <p className="vk-pv-horo-label">Dosham Status</p>
                            <p className="vk-pv-horo-val">{registeredUser?.dosham === 'Yes' ? (registeredUser.doshamType || 'Dosham Present') : 'No Dosham (Non-Manglik)'}</p>
                          </div>
                        </div>
                      </div>

                      {/* Lifestyle & Habits */}
                      <div className="vk-pv-modal-section">
                        <h4 className="vk-pv-section-heading">Lifestyle & Habits</h4>
                        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                          <span style={{
                            background: '#f1f5f9',
                            padding: '6px 14px',
                            borderRadius: '20px',
                            fontSize: '0.85rem',
                            color: '#334155'
                          }}>
                            Diet: <strong>{registeredUser?.eatingHabits || 'Vegetarian'}</strong>
                          </span>
                          <span style={{
                            background: '#f1f5f9',
                            padding: '6px 14px',
                            borderRadius: '20px',
                            fontSize: '0.85rem',
                            color: '#334155'
                          }}>
                            Smoking: <strong>{registeredUser?.smokingHabits || 'No'}</strong>
                          </span>
                          <span style={{
                            background: '#f1f5f9',
                            padding: '6px 14px',
                            borderRadius: '20px',
                            fontSize: '0.85rem',
                            color: '#334155'
                          }}>
                            Drinking: <strong>{registeredUser?.drinkingHabits || 'No'}</strong>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Visitor Action Simulation Footer */}
                    <div style={{
                      padding: '16px 24px',
                      background: '#f8fafc',
                      borderTop: '1px solid #e2e8f0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '12px'
                    }}>
                      <div style={{ fontSize: '0.82rem', color: '#64748b' }}>
                        Actions available to prospective matches when viewing your profile:
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <button
                          type="button"
                          disabled
                          className="vk-pv-btn-modal-interest"
                          style={{ opacity: 0.85, cursor: 'default' }}
                        >
                          <Heart className="vk-pv-icon-sm" />
                          <span>Send Express Interest</span>
                        </button>
                        <button
                          type="button"
                          disabled
                          className="vk-pv-btn-modal-secondary"
                          style={{ opacity: 0.85, cursor: 'default' }}
                        >
                          <Star className="vk-pv-icon-sm" />
                          <span>Add to Favorites</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 2: SEARCH & DAILY MATCHES CARD PREVIEW */}
                {previewTab === 'card' && (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 0' }}>
                    <p style={{ color: '#64748b', fontSize: '0.88rem', marginBottom: '20px', textAlign: 'center' }}>
                      Here is the card that appears in partner recommendation feeds, daily match queues, and search lists:
                    </p>

                    <div style={{ maxWidth: '360px', width: '100%' }}>
                      <article className="vk-pv-card vk-pv-grid-card" style={{ cursor: 'default' }}>
                        {/* Photo Container */}
                        <div className="vk-pv-grid-photo-wrap">
                          {userPhoto ? (
                            <>
                              <img
                                src={userPhoto}
                                alt={registeredUser?.fullName || 'Vijay'}
                                className="vk-pv-grid-img"
                              />
                              <div className="vk-pv-grid-photo-gradient" />
                            </>
                          ) : (
                            <div className="vk-pv-grid-placeholder">
                              <div className="vk-pv-camera-circle">
                                <Camera className="vk-pv-icon-md text-white/80" />
                              </div>
                              <span style={{ fontSize: '0.82rem', color: '#94a3b8' }}>Profile Photo</span>
                            </div>
                          )}

                          {/* Floating Top Badges */}
                          <div className="vk-pv-grid-top-badges">
                            <span className="vk-pv-grid-badge-verified">
                              <ShieldCheck className="vk-pv-icon-xs" />
                              <span>Verified</span>
                            </span>
                          </div>

                          {/* Floating Bottom Badges */}
                          <div className="vk-pv-grid-bottom-badges">
                            <span className="vk-pv-grid-badge-photos">
                              <Camera className="vk-pv-icon-xs" />
                              <span>{registeredUser?.photos?.length || 1} Photos</span>
                            </span>
                          </div>
                        </div>

                        {/* Grid Card Body */}
                        <div className="vk-pv-grid-body">
                          <div className="vk-pv-grid-head-row">
                            <div>
                              <h3 className="vk-pv-grid-name">
                                {maskName(registeredUser?.fullName || 'Vijay')}, {registeredUser?.age || 28}
                              </h3>
                              <p className="vk-pv-grid-vital">
                                <span>{registeredUser?.height || '5ft 10in'}</span>
                                <span className="vk-pv-vital-sep">•</span>
                                <span>{registeredUser?.city || 'Chennai'}</span>
                                <span className="vk-pv-vital-sep">•</span>
                                <span>{registeredUser?.community || 'Brahmin - Iyer'}</span>
                              </p>
                            </div>
                            {registeredUser?.motherTongue && (
                              <span className="vk-pv-mother-tongue-chip">
                                {registeredUser.motherTongue}
                              </span>
                            )}
                          </div>

                          {/* Metadata Chips */}
                          <div className="vk-pv-grid-chips">
                            <div className="vk-pv-grid-chip" title={registeredUser?.occupation || 'Senior Software Architect'}>
                              <Briefcase className="vk-pv-icon-xs text-[#8E0D12]" />
                              <span className="vk-pv-chip-text">{registeredUser?.occupation || 'Senior Software Architect'}</span>
                            </div>
                            <div className="vk-pv-grid-chip" title={registeredUser?.highestQualification || 'B.Tech / B.E.'}>
                              <GraduationCap className="vk-pv-icon-xs text-[#B45309]" />
                              <span className="vk-pv-chip-text">{registeredUser?.highestQualification || 'B.Tech / B.E.'}</span>
                            </div>
                            <div className="vk-pv-grid-chip" title={registeredUser?.city || 'Chennai'}>
                              <MapPin className="vk-pv-icon-xs text-[#059669]" />
                              <span className="vk-pv-chip-text">{registeredUser?.city || 'Chennai'}, {registeredUser?.state || 'Tamil Nadu'}</span>
                            </div>
                          </div>

                          {/* Actions Bar (Simulated visitor view) */}
                          <div className="vk-pv-grid-actions-block" style={{ marginTop: '16px' }}>
                            <button
                              type="button"
                              disabled
                              className="vk-pv-action-btn vk-pv-btn-interest"
                              style={{ opacity: 0.85, cursor: 'default' }}
                            >
                              <Heart className="vk-pv-icon-xs" />
                              <span>Express Interest</span>
                            </button>
                            <button
                              type="button"
                              disabled
                              className="vk-pv-action-btn vk-pv-btn-shortlist"
                              style={{ opacity: 0.85, cursor: 'default' }}
                            >
                              <Star className="vk-pv-icon-xs" />
                            </button>
                          </div>
                        </div>
                      </article>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* VIEW 4: DAILY MATCHES / SEARCH PARTNERS / SHORTLISTED FEED */
              <>
                {/* Daily Matches Header (Auto-generated 10 matches, no filters) */}
                {activeNav === 'matches' && (
                  <div
                    className="vk-pv-card vk-pv-view-panel"
                    style={{ padding: '18px 22px', marginBottom: '16px' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                          <span style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            background: 'rgba(128, 0, 32, 0.08)',
                            color: '#800020',
                            padding: '3px 10px',
                            borderRadius: '999px',
                            fontSize: '0.78rem',
                            fontWeight: 600
                          }}>
                            <Sparkles className="vk-pv-icon-xs" /> Auto-Curated Daily 10
                          </span>
                        </div>
                        <h1 className="vk-pv-view-title" style={{ margin: '0 0 2px 0' }}>Daily Matches</h1>
                        <p className="vk-pv-view-subtitle" style={{ margin: 0 }}>
                          10 verified partner profiles automatically selected for you today based on your profile compatibility
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Search Partners Top Search Bar */}
                {activeNav === 'search' && (
                  <div
                    className="vk-pv-card vk-pv-view-panel"
                    style={{ padding: '18px 22px', marginBottom: '14px' }}
                  >
                    <div style={{ marginBottom: '12px' }}>
                      <h1 className="vk-pv-view-title" style={{ margin: '0 0 2px 0' }}>Search Partners</h1>
                      <p className="vk-pv-view-subtitle" style={{ margin: 0 }}>
                        Explore partner profiles using keyword search and sidebar filters
                      </p>
                    </div>
                    <div className="vk-pv-search-wrap" style={{ maxWidth: '100%', width: '100%' }}>
                      <Search className="vk-pv-search-icon" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search by name, profession, city, community, education, or age..."
                        className="vk-pv-search-input"
                        style={{ width: '100%' }}
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={() => setSearchQuery('')}
                          className="vk-pv-search-clear"
                          aria-label="Clear search"
                        >
                          <X className="vk-pv-icon-xs" />
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Filter Pill Bar (Only in Search Partners & Favorites, hidden in Daily Matches) */}
                {activeNav !== 'matches' && (
                  <div className="vk-pv-card vk-pv-filter-bar">
                    <div className="vk-pv-filter-scroll">
                      <span className="vk-pv-filter-label">
                        <SlidersHorizontal className="vk-pv-icon-xs" />
                        <span>Filters:</span>
                      </span>
                      {filterPills.map((pill) => {
                        const active = activeFilter === pill;
                        return (
                          <button
                            key={pill}
                            onClick={() => setActiveFilter(pill)}
                            className={`vk-pv-pill ${active ? 'vk-pv-pill-active' : ''}`}
                          >
                            {pill}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Section Header Count & View Switcher */}
                <div className="vk-pv-matches-summary-bar">
                  <p className="vk-pv-summary-text">
                    Showing <strong className="vk-pv-highlight-num">{visibleProfiles.length}</strong>{' '}
                    {activeNav === 'shortlisted'
                      ? 'favorite candidates'
                      : activeNav === 'search'
                        ? 'partner profiles'
                        : 'auto-generated daily matches'}
                  </p>
                  <div className="vk-pv-summary-actions">
                    {ignoredProfiles.length > 0 && (
                      <button
                        onClick={() => setIgnoredProfiles([])}
                        className="vk-pv-restore-btn"
                      >
                        Restore {ignoredProfiles.length} hidden profiles
                      </button>
                    )}
                    <div className="vk-pv-view-switcher">
                      <button
                        onClick={() => setViewMode('grid')}
                        className={`vk-pv-view-btn ${viewMode === 'grid' ? 'vk-pv-view-btn-active' : ''}`}
                        title="Showcase Grid View"
                      >
                        <LayoutGrid className="vk-pv-icon-xs" />
                        <span>Grid</span>
                      </button>
                      <button
                        onClick={() => setViewMode('list')}
                        className={`vk-pv-view-btn ${viewMode === 'list' ? 'vk-pv-view-btn-active' : ''}`}
                        title="Compact List View"
                      >
                        <List className="vk-pv-icon-xs" />
                        <span>List</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Empty State */}
                {visibleProfiles.length === 0 ? (
                  <div className="vk-pv-card vk-pv-empty-state">
                    <Search className="vk-pv-empty-icon" />
                    <h3 className="vk-pv-empty-title">No matching profiles found</h3>
                    <p className="vk-pv-empty-desc">
                      Try clearing your search query or reset the filter pill to "All" to view more verified profiles.
                    </p>
                    <button
                      onClick={() => {
                        setActiveFilter('All');
                        setSearchQuery('');
                        setActiveNav('matches');
                      }}
                      className="vk-pv-btn-primary"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  /* Match Cards Feed */
                  <div className={viewMode === 'grid' ? 'vk-pv-feed-grid' : 'vk-pv-feed-list'}>
                    {visibleProfiles.map((profile) => {
                      const isInterested = interestedIds.includes(profile.id);
                      const isShortlisted = shortlistedIds.includes(profile.id);
                      const isPhotoRequested = photoRequestedIds.includes(profile.id);

                      /* ---------------- GRID SHOWCASE CARD ---------------- */
                      if (viewMode === 'grid') {
                        return (
                          <article
                            key={profile.id}
                            onClick={() => handleProfileCardClick(profile)}
                            className="vk-pv-card vk-pv-grid-card"
                          >
                            {/* Photo Container */}
                            <div className="vk-pv-grid-photo-wrap">
                              {isProfileLocked ? (
                                <div className="vk-pv-grid-placeholder" style={{ background: '#f1f5f9', color: '#64748b' }}>
                                  <div className="vk-pv-camera-circle" style={{ background: '#e2e8f0', color: '#64748b' }}>
                                    <Lock className="vk-pv-icon-md" />
                                  </div>
                                  <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#475569' }}>
                                    Photo Locked
                                  </span>
                                  <span style={{ fontSize: '0.74rem', color: '#94a3b8' }}>
                                    Upgrade to View
                                  </span>
                                </div>
                              ) : profile.hasPhoto ? (
                                <>
                                  <img
                                    src={profile.photoUrl}
                                    alt={profile.name}
                                    className="vk-pv-grid-img"
                                  />
                                  <div className="vk-pv-grid-photo-gradient" />
                                </>
                              ) : (
                                <div className="vk-pv-grid-placeholder">
                                  <div className="vk-pv-camera-circle">
                                    <Camera className="vk-pv-icon-md text-white/80" />
                                  </div>
                                  <button
                                    onClick={(e) => handleRequestPhoto(profile, e)}
                                    className={`vk-pv-request-photo-btn ${
                                      isPhotoRequested ? 'vk-pv-requested-state' : ''
                                    }`}
                                  >
                                    {isPhotoRequested ? 'Photo Requested ✓' : 'Request Photo'}
                                  </button>
                                </div>
                              )}

                              {/* Floating Top Badges */}
                              {!isProfileLocked && profile.isVerified && (
                                <div className="vk-pv-grid-top-badges">
                                  <span className="vk-pv-grid-badge-verified">
                                    <ShieldCheck className="vk-pv-icon-xs" />
                                    <span>Verified</span>
                                  </span>
                                </div>
                              )}

                              {/* Floating Bottom Badges */}
                              {!isProfileLocked && profile.photoCount > 0 && (
                                <div className="vk-pv-grid-bottom-badges">
                                  <span className="vk-pv-grid-badge-photos">
                                    <Camera className="vk-pv-icon-xs" />
                                    <span>{profile.photoCount} Photos</span>
                                  </span>
                                </div>
                              )}
                            </div>

                            {/* Grid Card Body */}
                            {isProfileLocked ? (
                              <div className="vk-pv-grid-body">
                                <div className="vk-pv-grid-head-row" style={{ marginBottom: '12px' }}>
                                  <div>
                                    <h3 className="vk-pv-grid-name" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                      <span>{profile.name.charAt(0)}••••••</span>
                                      <Lock className="vk-pv-icon-xs text-slate-400" />
                                    </h3>
                                  </div>
                                  {profile.motherTongue && (
                                    <span className="vk-pv-mother-tongue-chip">
                                      {profile.motherTongue}
                                    </span>
                                  )}
                                </div>

                                <div className="vk-pv-grid-chips" style={{ marginBottom: '14px' }}>
                                  <div className="vk-pv-grid-chip">
                                    <span className="vk-pv-chip-text">
                                      <strong>Gender:</strong> {profile.gender || '—'}
                                    </span>
                                  </div>
                                  <div className="vk-pv-grid-chip">
                                    <span className="vk-pv-chip-text">
                                      <strong>Mother Tongue:</strong> {profile.motherTongue || '—'}
                                    </span>
                                  </div>
                                  <div className="vk-pv-grid-chip">
                                    <span className="vk-pv-chip-text">
                                      <strong>Height:</strong> {profile.height || '—'}
                                    </span>
                                  </div>
                                  <div className="vk-pv-grid-chip">
                                    <span className="vk-pv-chip-text">
                                      <strong>Weight:</strong> {profile.weight || '—'}
                                    </span>
                                  </div>
                                </div>

                                <div className="vk-pv-grid-actions-block">
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleProfileCardClick(profile);
                                    }}
                                    className="vk-pv-action-btn vk-pv-btn-interest vk-pv-grid-interest-btn"
                                  >
                                    <Lock className="vk-pv-icon-xs" />
                                    <span>View Full Profile (Upgrade)</span>
                                  </button>
                                </div>
                              </div>
                            ) : (
                            <div className="vk-pv-grid-body">
                              <div className="vk-pv-grid-head-row">
                                <div>
                                  <h3 className="vk-pv-grid-name">
                                    {getDisplayName(profile.name)}, {profile.age}
                                  </h3>
                                  <p className="vk-pv-grid-vital">
                                    <span>{profile.height}</span>
                                    <span className="vk-pv-vital-sep">•</span>
                                    <span>{profile.city}</span>
                                    <span className="vk-pv-vital-sep">•</span>
                                    <span>{profile.community}{profile.casteCategory ? ` (${profile.casteCategory})` : ''}</span>
                                  </p>
                                </div>
                                {profile.motherTongue && (
                                  <span className="vk-pv-mother-tongue-chip">
                                    {profile.motherTongue}
                                  </span>
                                )}
                              </div>

                              {/* Metadata Chips */}
                              <div className="vk-pv-grid-chips">
                                <div className="vk-pv-grid-chip" title={profile.profession}>
                                  <Briefcase className="vk-pv-icon-xs text-[#8E0D12]" />
                                  <span className="vk-pv-chip-text">{profile.profession}</span>
                                </div>
                                <div className="vk-pv-grid-chip" title={profile.education}>
                                  <GraduationCap className="vk-pv-icon-xs text-[#B45309]" />
                                  <span className="vk-pv-chip-text">{profile.education}</span>
                                </div>
                                <div className="vk-pv-grid-chip" title={profile.income}>
                                  <Award className="vk-pv-icon-xs text-emerald-600" />
                                  <span className="vk-pv-chip-text">{profile.income}</span>
                                </div>
                              </div>

                              {/* About snippet */}
                              {profile.about && (
                                <p className="vk-pv-grid-bio" title={profile.about}>
                                  "{profile.about}"
                                </p>
                              )}

                              {/* Actions Bar */}
                              <div className="vk-pv-grid-actions-block">
                                <button
                                  onClick={(e) => handleToggleInterest(profile, e)}
                                  className={`vk-pv-action-btn vk-pv-btn-interest vk-pv-grid-interest-btn ${
                                    isInterested ? 'vk-pv-btn-interest-sent' : ''
                                  }`}
                                  title={isInterested ? 'Interest sent' : 'Express Interest'}
                                >
                                  {isInterested ? (
                                    <>
                                      <Check className="vk-pv-icon-xs" />
                                      <span>Interest Sent</span>
                                    </>
                                  ) : (
                                    <>
                                      <Heart className="vk-pv-icon-xs" />
                                      <span>Express Interest</span>
                                    </>
                                  )}
                                </button>

                                <div className="vk-pv-grid-sub-row">
                                  <button
                                    onClick={(e) => handleToggleShortlist(profile, e)}
                                    className={`vk-pv-action-btn vk-pv-btn-shortlist ${
                                      isShortlisted ? 'vk-pv-shortlisted-active' : ''
                                    }`}
                                    title={isShortlisted ? 'Remove from Favorites' : 'Add to Favorites'}
                                  >
                                    <Star
                                      className={`vk-pv-icon-xs ${
                                        isShortlisted ? 'vk-pv-star-filled' : ''
                                      }`}
                                    />
                                    <span>{isShortlisted ? 'Favorited' : 'Favorite'}</span>
                                  </button>

                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setChatProfile(profile);
                                    }}
                                    className="vk-pv-action-btn vk-pv-btn-chat"
                                    title="Chat with candidate"
                                  >
                                    <MessageCircle className="vk-pv-icon-xs" />
                                    <span>Chat</span>
                                  </button>

                                  <button
                                    onClick={(e) => handleIgnoreProfile(profile, e)}
                                    className="vk-pv-action-btn vk-pv-btn-ignore"
                                    title="Ignore candidate"
                                  >
                                    <X className="vk-pv-icon-xs" />
                                    <span>Pass</span>
                                  </button>
                                </div>
                              </div>
                            </div>
                            )}
                          </article>
                        );
                      }

                      /* ---------------- LIST VIEW CARD ---------------- */
                      return (
                        <article
                          key={profile.id}
                          onClick={() => handleProfileCardClick(profile)}
                          className="vk-pv-card vk-pv-match-card"
                        >
                          <div className="vk-pv-match-layout">
                            {/* Left Photo Container */}
                            <div className="vk-pv-card-photo-box">
                              {isProfileLocked ? (
                                <div className="vk-pv-photo-placeholder" style={{ background: '#f1f5f9', color: '#64748b' }}>
                                  <div className="vk-pv-camera-circle" style={{ background: '#e2e8f0', color: '#64748b' }}>
                                    <Lock className="vk-pv-icon-md" />
                                  </div>
                                  <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#475569' }}>
                                    Photo Locked
                                  </span>
                                </div>
                              ) : profile.hasPhoto ? (
                                <>
                                  <img
                                    src={profile.photoUrl}
                                    alt={profile.name}
                                    className="vk-pv-card-img"
                                  />
                                  <span className="vk-pv-photo-count-tag">
                                    <Camera className="vk-pv-icon-xs" />
                                    <span>{profile.photoCount}</span>
                                  </span>
                                </>
                              ) : (
                                /* Request Photo State */
                                <div className="vk-pv-photo-placeholder">
                                  <div className="vk-pv-camera-circle">
                                    <Camera className="vk-pv-icon-md text-white/80" />
                                  </div>
                                  <button
                                    onClick={(e) => handleRequestPhoto(profile, e)}
                                    className={`vk-pv-request-photo-btn ${
                                      isPhotoRequested ? 'vk-pv-requested-state' : ''
                                    }`}
                                  >
                                    {isPhotoRequested ? 'Photo Requested ✓' : 'Request Photo'}
                                  </button>
                                </div>
                              )}

                              {/* Verified Badge Overlay */}
                              {!isProfileLocked && profile.isVerified && (
                                <span className="vk-pv-verified-badge">
                                  <ShieldCheck className="vk-pv-icon-xs" />
                                  <span>ID Verified</span>
                                </span>
                              )}
                            </div>

                            {/* Right Content & Action Bar */}
                            {isProfileLocked ? (
                              <div className="vk-pv-card-info-box">
                                <div>
                                  <div className="vk-pv-card-name-wrap" style={{ marginBottom: '10px' }}>
                                    <h3 className="vk-pv-card-name" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                      <span>{profile.name.charAt(0)}••••••</span>
                                      <Lock className="vk-pv-icon-xs text-slate-400" />
                                    </h3>
                                    {profile.motherTongue && (
                                      <span className="vk-pv-mother-tongue-chip">{profile.motherTongue}</span>
                                    )}
                                  </div>

                                  <div className="vk-pv-details-grid" style={{ marginBottom: '12px' }}>
                                    <div className="vk-pv-detail-item">
                                      <span className="vk-pv-detail-text">
                                        <strong>Gender:</strong> {profile.gender || '—'}
                                      </span>
                                    </div>
                                    <div className="vk-pv-detail-item">
                                      <span className="vk-pv-detail-text">
                                        <strong>Mother Tongue:</strong> {profile.motherTongue || '—'}
                                      </span>
                                    </div>
                                    <div className="vk-pv-detail-item">
                                      <span className="vk-pv-detail-text">
                                        <strong>Height:</strong> {profile.height || '—'}
                                      </span>
                                    </div>
                                    <div className="vk-pv-detail-item">
                                      <span className="vk-pv-detail-text">
                                        <strong>Weight:</strong> {profile.weight || '—'}
                                      </span>
                                    </div>
                                  </div>
                                </div>

                                <div className="vk-pv-actions-row">
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleProfileCardClick(profile);
                                    }}
                                    className="vk-pv-action-btn vk-pv-btn-interest"
                                  >
                                    <Lock className="vk-pv-icon-xs" />
                                    <span>View Full Profile (Upgrade)</span>
                                  </button>
                                </div>
                              </div>
                            ) : (
                            <div className="vk-pv-card-info-box">
                              <div>
                                {/* Top Meta Row: Profile ID */}
                                <div className="vk-pv-card-top-row">
                                  <div className="vk-pv-status-indicator-row">
                                    <span className="vk-pv-id-tag">{profile.id}</span>
                                  </div>
                                </div>

                                {/* Name & Age */}
                                <div className="vk-pv-card-name-wrap">
                                  <h3 className="vk-pv-card-name">
                                    {getDisplayName(profile.name)}, {profile.age}
                                  </h3>
                                  {profile.motherTongue && (
                                    <span className="vk-pv-mother-tongue-chip">{profile.motherTongue}</span>
                                  )}
                                </div>

                                {/* Core Vital Line */}
                                <p className="vk-pv-card-vital">
                                  <span>{profile.height}</span>
                                  <span className="vk-pv-vital-sep">•</span>
                                  <span>{profile.city}, {profile.state}</span>
                                  <span className="vk-pv-vital-sep">•</span>
                                  <span>{profile.community}{profile.casteCategory ? ` (${profile.casteCategory})` : ''}</span>
                                </p>

                                {/* Structured Details Grid */}
                                <div className="vk-pv-details-grid">
                                  <div className="vk-pv-detail-item" title={profile.profession}>
                                    <div className="vk-pv-detail-icon-wrap vk-pv-icon-maroon">
                                      <Briefcase className="vk-pv-icon-detail" />
                                    </div>
                                    <span className="vk-pv-detail-text">{profile.profession}</span>
                                  </div>
                                  <div className="vk-pv-detail-item" title={profile.education}>
                                    <div className="vk-pv-detail-icon-wrap vk-pv-icon-amber">
                                      <GraduationCap className="vk-pv-icon-detail" />
                                    </div>
                                    <span className="vk-pv-detail-text">{profile.education}</span>
                                  </div>
                                  <div className="vk-pv-detail-item" title={profile.income}>
                                    <div className="vk-pv-detail-icon-wrap vk-pv-icon-green">
                                      <Award className="vk-pv-icon-detail" />
                                    </div>
                                    <span className="vk-pv-detail-text">{profile.income}</span>
                                  </div>
                                  <div className="vk-pv-detail-item" title={profile.maritalStatus}>
                                    <div className="vk-pv-detail-icon-wrap vk-pv-icon-slate">
                                      <UserCheck className="vk-pv-icon-detail" />
                                    </div>
                                    <span className="vk-pv-detail-text">{profile.maritalStatus}</span>
                                  </div>
                                </div>

                                {/* Short Bio Snippet */}
                                {profile.about && (
                                  <p className="vk-pv-card-bio" title={profile.about}>
                                    "{profile.about}"
                                  </p>
                                )}
                              </div>

                              {/* Bottom Action Bar */}
                              <div className="vk-pv-actions-row">
                                <button
                                  onClick={(e) => handleToggleInterest(profile, e)}
                                  className={`vk-pv-action-btn vk-pv-btn-interest ${
                                    isInterested ? 'vk-pv-btn-interest-sent' : ''
                                  }`}
                                  title={isInterested ? 'Interest already sent' : 'Send Express Interest'}
                                >
                                  {isInterested ? (
                                    <>
                                      <Check className="vk-pv-icon-xs" />
                                      <span>Interest Sent</span>
                                    </>
                                  ) : (
                                    <>
                                      <Heart className="vk-pv-icon-xs" />
                                      <span>Express Interest</span>
                                    </>
                                  )}
                                </button>

                                <button
                                  onClick={(e) => handleToggleShortlist(profile, e)}
                                  className={`vk-pv-action-btn vk-pv-btn-shortlist ${
                                    isShortlisted ? 'vk-pv-shortlisted-active' : ''
                                  }`}
                                  title={isShortlisted ? 'Remove from Favorites' : 'Add to Favorites'}
                                >
                                  <Star
                                    className={`vk-pv-icon-xs ${
                                      isShortlisted ? 'vk-pv-star-filled' : ''
                                    }`}
                                  />
                                  <span>{isShortlisted ? 'Favorited' : 'Favorite'}</span>
                                </button>

                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setChatProfile(profile);
                                  }}
                                  className="vk-pv-action-btn vk-pv-btn-chat"
                                  title="Chat with candidate"
                                >
                                  <MessageCircle className="vk-pv-icon-xs" />
                                  <span>Chat</span>
                                </button>

                                <button
                                  onClick={(e) => handleIgnoreProfile(profile, e)}
                                  className="vk-pv-action-btn vk-pv-btn-ignore"
                                  title="Ignore profile"
                                >
                                  <X className="vk-pv-icon-xs" />
                                  <span>Pass</span>
                                </button>
                              </div>
                            </div>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>

      {/* ================= DETAILED PARTNER PROFILE MODAL ================= */}
      {selectedProfile && (
        <div onClick={() => setSelectedProfile(null)} className="vk-pv-modal-overlay">
          <div onClick={(e) => e.stopPropagation()} className="vk-pv-modal-content">
            {/* Modal Top Banner */}
            <div className="vk-pv-modal-banner">
              {selectedProfile.hasPhoto ? (
                <img
                  src={selectedProfile.photoUrl}
                  alt={selectedProfile.name}
                  className="vk-pv-modal-hero-img"
                />
              ) : (
                <div className="vk-pv-modal-no-photo">
                  <Camera className="vk-pv-icon-lg text-white/50" />
                  <p>Photos Protected by Member</p>
                </div>
              )}
              <div className="vk-pv-modal-hero-overlay" />

              <button
                onClick={() => setSelectedProfile(null)}
                className="vk-pv-modal-close-btn"
                aria-label="Close"
              >
                <X className="vk-pv-icon-sm" />
              </button>

              <div className="vk-pv-modal-hero-info">
                <div className="vk-pv-modal-badges">
                  {selectedProfile.isVerified && (
                    <span className="vk-pv-badge-verified">
                      <ShieldCheck className="vk-pv-icon-xs" /> ID Verified
                    </span>
                  )}
                  <span className="vk-pv-badge-id">{selectedProfile.id}</span>
                </div>
                <h2 className="vk-pv-modal-title">
                  {getDisplayName(selectedProfile.name)}, {selectedProfile.age}
                </h2>
                <p className="vk-pv-modal-subtitle">
                  {selectedProfile.height} • {selectedProfile.city}, {selectedProfile.state} •{' '}
                  {selectedProfile.community}{selectedProfile.casteCategory ? ` (${selectedProfile.casteCategory})` : ''}
                </p>
              </div>
            </div>

            {/* Modal Body */}
            <div className="vk-pv-modal-body">
              {/* About Section */}
              <div className="vk-pv-modal-section">
                <h4 className="vk-pv-section-heading">About {getDisplayName(selectedProfile.name)}</h4>
                <p className="vk-pv-about-box">{selectedProfile.about}</p>
              </div>

              {/* Career & Education */}
              <div className="vk-pv-modal-section">
                <h4 className="vk-pv-section-heading">Education & Professional Background</h4>
                <div className="vk-pv-career-grid">
                  <div className="vk-pv-career-item">
                    <p className="vk-pv-career-label">Current Role</p>
                    <p className="vk-pv-career-val">{selectedProfile.profession}</p>
                    <p className="vk-pv-career-sub">{selectedProfile.company}</p>
                  </div>
                  <div className="vk-pv-career-item">
                    <p className="vk-pv-career-label">Highest Qualification</p>
                    <p className="vk-pv-career-val">{selectedProfile.education}</p>
                    <p className="vk-pv-career-sub">Annual Package: {selectedProfile.income}</p>
                  </div>
                </div>
              </div>

              {/* Family Background */}
              <div className="vk-pv-modal-section">
                <h4 className="vk-pv-section-heading">Family Background</h4>
                <div className="vk-pv-family-grid">
                  <div>
                    <span className="vk-pv-family-label">Father’s Profession</span>
                    <span className="vk-pv-family-val">{selectedProfile.family.father}</span>
                  </div>
                  <div>
                    <span className="vk-pv-family-label">Mother’s Profession</span>
                    <span className="vk-pv-family-val">{selectedProfile.family.mother}</span>
                  </div>
                  <div>
                    <span className="vk-pv-family-label">Siblings</span>
                    <span className="vk-pv-family-val">{selectedProfile.family.siblings}</span>
                  </div>
                  <div>
                    <span className="vk-pv-family-label">Family Values & Origin</span>
                    <span className="vk-pv-family-val">
                      {selectedProfile.family.familyType} • {selectedProfile.family.nativePlace}
                    </span>
                  </div>
                </div>
              </div>

              {/* Horoscope & Community */}
              <div className="vk-pv-modal-section">
                <h4 className="vk-pv-section-heading">Horoscope (Jathagam) Details</h4>
                <div className="vk-pv-horoscope-grid">
                  <div className="vk-pv-horo-item">
                    <p className="vk-pv-horo-label">Rashi</p>
                    <p className="vk-pv-horo-val">{selectedProfile.horoscope.rashi}</p>
                  </div>
                  <div className="vk-pv-horo-item">
                    <p className="vk-pv-horo-label">Nakshatra</p>
                    <p className="vk-pv-horo-val">{selectedProfile.horoscope.nakshatra}</p>
                  </div>
                  <div className="vk-pv-horo-item">
                    <p className="vk-pv-horo-label">Dosham Status</p>
                    <p className="vk-pv-horo-val">{selectedProfile.horoscope.manglik}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Bottom Modal Actions */}
            <div className="vk-pv-modal-footer">
              <button
                onClick={(e) => handleToggleInterest(selectedProfile, e)}
                className={`vk-pv-btn-modal-interest ${
                  interestedIds.includes(selectedProfile.id) ? 'vk-pv-interest-active' : ''
                }`}
              >
                <Heart className="vk-pv-icon-sm" />
                <span>
                  {interestedIds.includes(selectedProfile.id)
                    ? 'Interest Expressed ✓'
                    : 'Send Express Interest'}
                </span>
              </button>

              <button
                onClick={(e) => handleToggleShortlist(selectedProfile, e)}
                className="vk-pv-btn-modal-secondary"
              >
                <Star
                  className={`vk-pv-icon-sm ${
                    shortlistedIds.includes(selectedProfile.id) ? 'vk-pv-star-filled' : ''
                  }`}
                />
                <span>
                  {shortlistedIds.includes(selectedProfile.id) ? 'Favorited' : 'Favorite'}
                </span>
              </button>

              <button
                onClick={() => {
                  setSelectedProfile(null);
                  setActiveNav('upgrade');
                }}
                className="vk-pv-btn-modal-unlock"
              >
                <Phone className="vk-pv-icon-sm" />
                <span>Unlock Contact</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= QUICK CHAT DRAWER / POPUP ================= */}
      {chatProfile && (
        <div onClick={() => setChatProfile(null)} className="vk-pv-chat-overlay">
          <div onClick={(e) => e.stopPropagation()} className="vk-pv-chat-drawer">
            {/* Header */}
            <div className="vk-pv-chat-header">
              <div className="vk-pv-chat-header-user">
                <div className="vk-pv-chat-avatar">
                  {chatProfile.hasPhoto ? (
                    <img
                      src={chatProfile.photoUrl}
                      alt={chatProfile.name}
                      className="vk-pv-chat-avatar-img"
                    />
                  ) : (
                    <span>{chatProfile.avatarInitials}</span>
                  )}
                </div>
                <div className="vk-pv-chat-user-meta">
                  <div className="vk-pv-chat-name-row">
                    <p className="vk-pv-chat-title">{chatProfile.name}</p>
                    <span className="vk-pv-chat-id-tag">{chatProfile.id}</span>
                  </div>
                  <p className="vk-pv-chat-sub">
                    <span className="vk-pv-chat-status-dot" />
                    <span>Active Now</span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatProfile(null)}
                className="vk-pv-chat-close-btn"
                aria-label="Close Chat"
              >
                <X className="vk-pv-icon-sm" />
              </button>
            </div>

            {/* Messages */}
            <div className="vk-pv-chat-body">
              <div className="vk-pv-chat-notice">
                <ShieldCheck className="vk-pv-icon-xs text-amber-600 flex-shrink-0" />
                <span>Please maintain mutual courtesy while connecting with prospective families</span>
              </div>

              {(chatMessages[chatProfile.id] || []).length === 0 ? (
                <div className="vk-pv-chat-empty-convo">
                  <MessageCircle className="vk-pv-chat-empty-icon" />
                  <p className="vk-pv-chat-empty-title">
                    Start a conversation with {chatProfile.name}
                  </p>
                  <p className="vk-pv-chat-empty-desc">
                    Express your interest respectfully or ask about family traditions, hobbies, or career goals.
                  </p>
                </div>
              ) : (
                (chatMessages[chatProfile.id] || []).map((m, idx) => (
                  <div
                    key={idx}
                    className={`vk-pv-msg-bubble ${
                      m.sender === 'me' ? 'vk-pv-msg-me' : 'vk-pv-msg-them'
                    }`}
                  >
                    <div className="vk-pv-msg-text">{m.text}</div>
                    <span className="vk-pv-msg-time">{m.time}</span>
                  </div>
                ))
              )}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendChatMessage} className="vk-pv-chat-footer">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder={`Write a message to ${chatProfile.name}...`}
                className="vk-pv-chat-input"
                autoFocus
              />
              <button
                type="submit"
                disabled={!newMessage.trim()}
                className="vk-pv-chat-send"
                title="Send message"
              >
                <Send className="vk-pv-icon-xs" />
                <span>Send</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ================= TOAST NOTIFICATION FEEDBACK ================= */}
      {toast && (
        <div className="vk-pv-toast-banner">
          <span className="vk-pv-toast-text">{toast.message}</span>
          {toast.undoProfile && (
            <button
              onClick={() => handleUndoIgnore(toast.undoProfile)}
              className="vk-pv-toast-undo-btn"
            >
              <Undo2 className="vk-pv-icon-xs" />
              <span>Undo</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
