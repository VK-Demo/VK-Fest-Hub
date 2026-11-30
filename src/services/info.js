/**
 * LocalStorage Service for VK Fest Hub Matrimony
 * Provides dummy data for candidate profile registration
 * and handles storing/retrieving profile info in LocalStorage.
 */

export const VK_PROFILE_STORAGE_KEY = 'vk_matrimony_profile';
export const VK_PROFILES_LIST_KEY = 'vk_matrimony_profiles_list';
export const VK_DUMMY_INFO_KEY = 'vk_dummy_profile_info';

/**
 * Pre-seeded Dummy User for testing role-based login routing:
 * DUMMY_PARTNER_VIEW_USER: Registered candidate with email & mobile -> Routes to Partner_view.jsx
 */
export const DUMMY_PARTNER_VIEW_USER = {
  id: 'user_partner_001',
  username: 'partner_user',
  fullName: 'Vijay (Registered Candidate)',
  email: 'partner@vk.com',
  secondaryEmail: 'vijay@example.com',
  mobileNo: '9876543210',
  password: 'user@123',
  destination: '/partner-view',
  description: 'Registered Matrimony Candidate -> Opens Partner_view.jsx',
};

/**
 * Realistic dummy profile details for VK Matrimony registration
 */
export const DUMMY_PROFILE_DATA = {
  // Step 1: Account & Profile Setup
  lookingFor: 'Bride',
  accountCreatedFor: 'Myself',
  photos: [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80'
  ],
  aboutCandidate:
    'Warm, intellectually curious and family-oriented Senior Software Architect based in Chennai. Values mutual respect, Carnatic music, weekend road trips and close-knit traditional family celebrations. Looking for a kind-hearted, educated partner with shared values.',
  partnerExpectations:
    'Seeking an educated, independent, and compassionate partner who appreciates traditional family values with a progressive mindset. Mutual respect and open communication are very important to me.',

  // Step 2: Basic & Personal Details
  fullName: 'Vijay',
  gender: 'Male',
  maritalStatus: 'Never Married',
  dob: '1998-05-14',
  age: '28',
  height: '5ft 10in',
  weight: '72',
  motherTongue: 'Tamil',

  // Step 3: Religious & Astrological Details
  religion: 'Hindu',
  community: 'Brahmin - Iyer',
  caste: 'Vadama',
  gothram: 'Kashyapa',
  rasi: 'Thulam (Libra)',
  star: 'Swathi',
  dosham: 'No',
  doshamType: '',
  doshamCustom: '',
  birthTime: '06:45 AM',
  birthPlace: 'Chennai, Tamil Nadu',
  horoscopeFile: null,

  // Step 4: Education & Career
  highestQualification: 'B.Tech / B.E.',
  educationStream: 'Computer Science & Engineering (Anna University)',
  occupation: 'Senior Software Architect',
  companyName: 'Tier 1 Global Cloud Tech',
  annualIncome: '₹26 - 32 Lakhs',
  workLocation: 'Chennai / Bengaluru',

  // Step 5: Family Details
  fatherName: 'Balachander Sundaresan',
  fatherOccupation: 'Retired Chief General Manager (SBI)',
  motherName: 'Meenakshi Balachander',
  motherOccupation: 'Homemaker',
  siblings: '1 Younger Sister (Married, Pediatrician in USA)',
  familyType: 'Nuclear Family',
  nativePlace: 'Mylapore, Chennai',

  // Step 6: Lifestyle & Habits
  eatingHabits: 'Vegetarian',
  smokingHabits: 'No',
  drinkingHabits: 'No',

  // Step 7: Contact & Residential Details
  mobileNumber: '9876543210',
  secondaryContact: '9123456780',
  email: 'vijay@example.com',
  residentialAddress: 'Old No. 14, New No. 28, 2nd Main Road, Mylapore',
  city: 'Chennai',
  state: 'Tamil Nadu',
  country: 'India',
  pincode: '600004'
};

/**
 * Initialize dummy profile data into LocalStorage if not already present
 */
export const initDummyInfoStorage = () => {
  if (typeof window === 'undefined') return DUMMY_PROFILE_DATA;
  try {
    const existing = localStorage.getItem(VK_DUMMY_INFO_KEY);
    if (!existing) {
      localStorage.setItem(VK_DUMMY_INFO_KEY, JSON.stringify(DUMMY_PROFILE_DATA));
    }
  } catch (err) {
    console.warn('LocalStorage not accessible:', err);
  }
  return DUMMY_PROFILE_DATA;
};

/**
 * Retrieve dummy profile info
 */
export const getDummyProfileData = () => {
  if (typeof window === 'undefined') return DUMMY_PROFILE_DATA;
  try {
    const stored = localStorage.getItem(VK_DUMMY_INFO_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed && typeof parsed.fullName === 'string' && parsed.fullName.includes('Dinesh')) {
        parsed.fullName = parsed.fullName.replace(/Dinesh Balachander|Dinesh/g, 'Vijay');
        if (parsed.email && parsed.email.includes('dinesh')) {
          parsed.email = parsed.email.replace(/dinesh\.balachander|dinesh/g, 'vijay');
        }
        localStorage.setItem(VK_DUMMY_INFO_KEY, JSON.stringify(parsed));
      }
      return parsed;
    }
  } catch (err) {
    console.warn('Error reading dummy info from storage:', err);
  }
  return DUMMY_PROFILE_DATA;
};

/**
 * Save candidate registration profile to LocalStorage
 */
export const saveProfileToStorage = (profileData) => {
  if (typeof window === 'undefined') return null;
  try {
    const regId = profileData.regId || 'VK-' + Math.floor(10000 + Math.random() * 90000);
    const payload = {
      ...profileData,
      regId,
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem(VK_PROFILE_STORAGE_KEY, JSON.stringify(payload));

    // Also persist in the candidate profiles list
    let list = [];
    try {
      const storedList = localStorage.getItem(VK_PROFILES_LIST_KEY);
      if (storedList) list = JSON.parse(storedList);
    } catch {}

    const cleanEmail = (e) => (e ? String(e).trim().toLowerCase() : '');
    const cleanPhone = (p) => (p ? String(p).replace(/[^0-9]/g, '').slice(-10) : '');

    const pEmail = cleanEmail(payload.email);
    const pPhone = cleanPhone(payload.mobileNumber);

    const existingIdx = list.findIndex((p) =>
      (pEmail && cleanEmail(p.email) === pEmail) ||
      (pPhone && cleanPhone(p.mobileNumber) === pPhone)
    );

    if (existingIdx >= 0) {
      list[existingIdx] = payload;
    } else {
      list.unshift(payload);
    }
    localStorage.setItem(VK_PROFILES_LIST_KEY, JSON.stringify(list));

    return payload;
  } catch (err) {
    console.warn('Error saving profile to LocalStorage:', err);
    return profileData;
  }
};

/**
 * Check if an email, phone number or user object is registered in the Matrimony candidate profile section
 * @param {string|object} identifierOrUser - Email, phone, username or user object
 * @returns {{ isRegistered: boolean, profile: object|null }}
 */
export const isCandidateRegistered = (identifierOrUser) => {
  if (!identifierOrUser || typeof window === 'undefined') {
    return { isRegistered: false, profile: null };
  }

  const cleanPhone = (p) => (p ? String(p).replace(/[^0-9]/g, '').slice(-10) : '');
  const cleanEmail = (e) => (e ? String(e).trim().toLowerCase() : '');

  // Collect candidate profiles from storage
  const candidateProfiles = [];

  // 1. Current registered profile
  const currentProfile = getProfileFromStorage();
  if (currentProfile) candidateProfiles.push(currentProfile);

  // 2. Profiles list
  try {
    const storedList = localStorage.getItem(VK_PROFILES_LIST_KEY);
    if (storedList) {
      const parsed = JSON.parse(storedList);
      if (Array.isArray(parsed)) {
        parsed.forEach((p) => {
          if (!candidateProfiles.some((cp) => cp.regId === p.regId)) {
            candidateProfiles.push(p);
          }
        });
      }
    }
  } catch {}

  // Extract test values from identifierOrUser
  const testEmails = [];
  const testPhones = [];

  if (typeof identifierOrUser === 'string') {
    const raw = identifierOrUser.trim();
    if (raw.includes('@')) {
      testEmails.push(cleanEmail(raw));
    } else {
      const num = cleanPhone(raw);
      if (num) testPhones.push(num);
      testEmails.push(cleanEmail(raw));
    }
  } else if (typeof identifierOrUser === 'object') {
    if (identifierOrUser.email) testEmails.push(cleanEmail(identifierOrUser.email));
    if (identifierOrUser.mobileNo) testPhones.push(cleanPhone(identifierOrUser.mobileNo));
    if (identifierOrUser.mobileNumber) testPhones.push(cleanPhone(identifierOrUser.mobileNumber));
    if (identifierOrUser.username && identifierOrUser.username.includes('@')) {
      testEmails.push(cleanEmail(identifierOrUser.username));
    }
  }

  // Check matching against candidate profiles
  for (const candidate of candidateProfiles) {
    const candEmail = cleanEmail(candidate.email);
    const candPhone = cleanPhone(candidate.mobileNumber);
    const candSecPhone = cleanPhone(candidate.secondaryContact);

    const emailMatch = candEmail && testEmails.some((te) => te && te === candEmail);
    const phoneMatch =
      (candPhone && testPhones.some((tp) => tp && tp === candPhone)) ||
      (candSecPhone && testPhones.some((tp) => tp && tp === candSecPhone));

    if (emailMatch || phoneMatch) {
      return { isRegistered: true, profile: candidate };
    }
  }

  return { isRegistered: false, profile: null };
};

/**
 * Determine the destination route for a logged-in user based on email / mobile number:
 * 1. If Registered Candidate (DUMMY_PARTNER_VIEW_USER or registered in candidate section) -> '/partner-view' (Partner_view.jsx)
 * 2. Any other user -> '/services' (Services_User.jsx)
 * 
 * @param {string|object} identifierOrUser
 * @returns {{ destination: string, role: string, profile: object|null }}
 */
export const getUserLoginDestination = (identifierOrUser) => {
  if (!identifierOrUser) {
    return { destination: '/services', role: 'user', profile: null };
  }

  const cleanPhone = (p) => (p ? String(p).replace(/[^0-9]/g, '').slice(-10) : '');
  const cleanEmail = (e) => (e ? String(e).trim().toLowerCase() : '');

  // Extract test identifiers
  const tests = [];
  if (typeof identifierOrUser === 'string') {
    tests.push(cleanEmail(identifierOrUser));
    const num = cleanPhone(identifierOrUser);
    if (num) tests.push(num);
  } else if (typeof identifierOrUser === 'object') {
    if (identifierOrUser.email) tests.push(cleanEmail(identifierOrUser.email));
    if (identifierOrUser.mobileNo) tests.push(cleanPhone(identifierOrUser.mobileNo));
    if (identifierOrUser.mobileNumber) tests.push(cleanPhone(identifierOrUser.mobileNumber));
    if (identifierOrUser.username) tests.push(cleanEmail(identifierOrUser.username));
  }

  // 1. Check for Partner View User (or Candidate Profile in Storage) -> '/partner-view'
  const partnerUser = DUMMY_PARTNER_VIEW_USER;
  const isPartnerUser = tests.some(
    (t) =>
      t &&
      (t === cleanEmail(partnerUser.email) ||
        t === cleanEmail(partnerUser.secondaryEmail) ||
        t === cleanPhone(partnerUser.mobileNo) ||
        t === cleanEmail(partnerUser.username))
  );

  const candidateCheck = isCandidateRegistered(identifierOrUser);

  if (isPartnerUser || candidateCheck.isRegistered) {
    return {
      destination: '/partner-view',
      role: 'candidate',
      title: 'Partner Matches',
      profile: candidateCheck.profile || DUMMY_PROFILE_DATA,
    };
  }

  // 2. Default User -> '/services'
  return {
    destination: '/services',
    role: 'user',
    title: 'Services',
    profile: null,
  };
};

/**
 * Retrieve current registered candidate profile from LocalStorage
 */
export const getProfileFromStorage = () => {
  if (typeof window === 'undefined') return null;
  try {
    const stored = localStorage.getItem(VK_PROFILE_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed && typeof parsed.fullName === 'string' && parsed.fullName.includes('Dinesh')) {
        parsed.fullName = parsed.fullName.replace(/Dinesh Balachander|Dinesh/g, 'Vijay');
        if (parsed.email && parsed.email.includes('dinesh')) {
          parsed.email = parsed.email.replace(/dinesh\.balachander|dinesh/g, 'vijay');
        }
        localStorage.setItem(VK_PROFILE_STORAGE_KEY, JSON.stringify(parsed));
      }
      return parsed;
    }
  } catch (err) {
    console.warn('Error reading registered profile from LocalStorage:', err);
  }
  return null;
};

/**
 * Clear matrimony profile data from LocalStorage
 */
export const clearProfileStorage = () => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(VK_PROFILE_STORAGE_KEY);
  } catch (err) {
    console.warn('Error clearing profile storage:', err);
  }
};

// Auto-initialize when loaded
initDummyInfoStorage();
