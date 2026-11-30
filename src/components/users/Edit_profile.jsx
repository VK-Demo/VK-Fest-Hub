import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Save,
  CheckCircle2,
  User,
  Heart,
  Camera,
  Upload,
  Trash2,
  Plus,
  Phone,
  Mail,
  MapPin,
  GraduationCap,
  Users,
  Sparkles,
  ShieldCheck,
  Clock,
  Compass,
  FileText,
  X,
  Undo2,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import logoImg from '../../assets/images/common/Logo.jpeg';
import {
  getProfileFromStorage,
  getDummyProfileData,
  saveProfileToStorage
} from '../../services/info.js';
import '../../style/users/Edit_profile.css';

const TABS = [
  { id: 'basic', label: 'Basic Details', icon: User },
  { id: 'about', label: 'About & Expectations', icon: Heart },
  { id: 'religion', label: 'Horoscope & Astrology', icon: Compass },
  { id: 'education', label: 'Education & Career', icon: GraduationCap },
  { id: 'family', label: 'Family Details', icon: Users },
  { id: 'lifestyle', label: 'Lifestyle & Habits', icon: Sparkles },
  { id: 'contact', label: 'Contact & Address', icon: MapPin }
];

export default function Edit_profile() {
  const navigate = useNavigate();
  const location = useLocation();

  // Load candidate profile from storage or fallback
  const initialData = useMemo(() => {
    if (location.state && location.state.profileData) {
      return location.state.profileData;
    }
    const stored = getProfileFromStorage();
    if (stored) return stored;
    return getDummyProfileData();
  }, [location.state]);

  const [formData, setFormData] = useState({ ...initialData });
  const [activeTab, setActiveTab] = useState('basic');
  const [isSaved, setIsSaved] = useState(false);
  const [saveToast, setSaveToast] = useState(null);
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [showAddUrlInput, setShowAddUrlInput] = useState(false);

  // Sync state if initialData changes
  useEffect(() => {
    setFormData({ ...initialData });
  }, [initialData]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value
    }));
    setIsSaved(false);
  };

  // Auto calculate age if DOB changes
  const handleDobChange = (e) => {
    const dobVal = e.target.value;
    let computedAge = formData.age;
    if (dobVal) {
      const birth = new Date(dobVal);
      const diff = Date.now() - birth.getTime();
      const ageDate = new Date(diff);
      const years = Math.abs(ageDate.getUTCFullYear() - 1970);
      if (!isNaN(years) && years > 0 && years < 120) {
        computedAge = String(years);
      }
    }
    setFormData((prev) => ({
      ...prev,
      dob: dobVal,
      age: computedAge
    }));
    setIsSaved(false);
  };

  // Handle Photo Upload
  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        setFormData((prev) => ({
          ...prev,
          photos: [...(prev.photos || []), event.target.result]
        }));
      };
      reader.readAsDataURL(file);
    });
    setIsSaved(false);
  };

  // Add Photo URL manually
  const handleAddPhotoUrl = () => {
    if (!newPhotoUrl.trim()) return;
    setFormData((prev) => ({
      ...prev,
      photos: [...(prev.photos || []), newPhotoUrl.trim()]
    }));
    setNewPhotoUrl('');
    setShowAddUrlInput(false);
    setIsSaved(false);
  };

  // Remove Photo
  const handleRemovePhoto = (index) => {
    setFormData((prev) => {
      const updated = [...(prev.photos || [])];
      updated.splice(index, 1);
      return { ...prev, photos: updated };
    });
    setIsSaved(false);
  };

  // Save profile changes
  const handleSave = (e) => {
    if (e) e.preventDefault();
    const updated = saveProfileToStorage(formData);
    setFormData(updated);
    setIsSaved(true);
    setSaveToast({
      title: 'Profile Saved Successfully!',
      message: 'Your candidate details have been updated.'
    });

    setTimeout(() => {
      setSaveToast(null);
    }, 6000);
  };

  // Discard changes
  const handleDiscard = () => {
    if (window.confirm('Are you sure you want to discard your unsaved changes?')) {
      setFormData({ ...initialData });
      setIsSaved(false);
    }
  };

  // Return to Partner View
  const handleReturnToPartnerView = () => {
    navigate('/partner-view', {
      state: { profileData: formData }
    });
  };

  // Avatar Initials
  const userInitials = (formData.fullName || 'VK')
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  // Primary photo
  const primaryPhoto =
    formData.photos && formData.photos.length > 0
      ? typeof formData.photos[0] === 'string'
        ? formData.photos[0]
        : formData.photos[0].url
      : null;

  return (
    <div className="vk-ep-wrapper">
      {/* ---------------- TOP NAVBAR ---------------- */}
      <header className="vk-ep-header">
        <div className="vk-ep-header-inner">
          <div className="vk-ep-header-left">
            <div className="vk-ep-brand-box">
              <img src={logoImg} alt="VK Kalyanam" className="vk-ep-logo" />
              <div>
                <h1 className="vk-ep-title">Edit Candidate Profile</h1>
                <p className="vk-ep-subtitle">
                  Manage your matrimony registration, partner expectations & bio
                </p>
              </div>
            </div>
          </div>

          <div className="vk-ep-header-actions">
            <span className="vk-ep-reg-badge">
              <ShieldCheck className="vk-ep-icon-xs text-gold" />
              <span>ID: {formData.regId || 'VK-90428'}</span>
            </span>
          </div>
        </div>
      </header>

      {/* ---------------- TOAST NOTIFICATION ---------------- */}
      {saveToast && (
        <div className="vk-ep-toast-overlay">
          <div className="vk-ep-toast-card">
            <div className="vk-ep-toast-icon">
              <CheckCircle2 className="vk-ep-icon-md text-emerald" />
            </div>
            <div className="vk-ep-toast-content">
              <h4>{saveToast.title}</h4>
              <p>{saveToast.message}</p>
            </div>
            <div className="vk-ep-toast-actions">
              <button
                onClick={handleReturnToPartnerView}
                className="vk-ep-toast-cta"
              >
                Go to Partner View <ChevronRight className="vk-ep-icon-xs" />
              </button>
              <button
                onClick={() => setSaveToast(null)}
                className="vk-ep-toast-close"
              >
                <X className="vk-ep-icon-xs" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- MAIN CONTENT ---------------- */}
      <main className="vk-ep-main">
        {/* Profile Header Hero Card */}
        <div className="vk-ep-hero-card">
          <div className="vk-ep-hero-inner">
            <div className="vk-ep-avatar-container">
              {primaryPhoto ? (
                <img
                  src={primaryPhoto}
                  alt={formData.fullName}
                  className="vk-ep-avatar-img"
                />
              ) : (
                <div className="vk-ep-avatar-fallback">{userInitials}</div>
              )}
              <label className="vk-ep-avatar-badge" title="Upload new photo">
                <Camera className="vk-ep-icon-xs" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  style={{ display: 'none' }}
                />
              </label>
            </div>

            <div className="vk-ep-hero-info">
              <div className="vk-ep-hero-name-row">
                <h2>{formData.fullName || 'Candidate Name'}</h2>
                <span className="vk-ep-status-pill">Active Candidate</span>
                <span className="vk-ep-id-pill">{formData.regId || 'VK-90428'}</span>
              </div>
            </div>

            <div className="vk-ep-hero-meter-box">
              <div className="vk-ep-meter-header">
                <span className="vk-ep-meter-title">Profile Completeness</span>
                <span className="vk-ep-meter-percent">95%</span>
              </div>
              <div className="vk-ep-meter-bar">
                <div className="vk-ep-meter-fill" style={{ width: '95%' }} />
              </div>
              <p className="vk-ep-meter-tip">
                Complete profiles receive <strong>4.8x more verified partner interests</strong>!
              </p>
            </div>
          </div>
        </div>

        {/* Two Column Layout: Tabs on Left, Active Form on Right */}
        <div className="vk-ep-content-grid">
          {/* LEFT TABS SIDEBAR */}
          <aside className="vk-ep-tabs-sidebar">
            <h3 className="vk-ep-sidebar-heading">Profile Sections</h3>
            <div className="vk-ep-nav-tabs">
              {TABS.map((tab) => {
                const IconComponent = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`vk-ep-tab-item ${isActive ? 'vk-ep-tab-active' : ''}`}
                  >
                    <div className="vk-ep-tab-icon-wrap">
                      <IconComponent className="vk-ep-icon-sm" />
                    </div>
                    <span className="vk-ep-tab-label">{tab.label}</span>
                    <ChevronRight className="vk-ep-tab-chevron" />
                  </button>
                );
              })}
            </div>
          </aside>

          {/* RIGHT EDIT FORM SECTION */}
          <div className="vk-ep-form-container">
            <form onSubmit={handleSave}>
              {/* TAB 1: BASIC DETAILS */}
              {activeTab === 'basic' && (
                <div className="vk-ep-section-card">
                  <div className="vk-ep-section-header">
                    <User className="vk-ep-section-icon" />
                    <div>
                      <h3>Personal & Basic Details</h3>
                      <p>Candidate's fundamental identity, age and physical attributes</p>
                    </div>
                  </div>

                  <div className="vk-ep-grid-2">
                    <div className="vk-ep-field">
                      <label>Full Name *</label>
                      <input
                        type="text"
                        value={formData.fullName || ''}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        placeholder="e.g. Vijay"
                        required
                      />
                    </div>

                    <div className="vk-ep-field">
                      <label>Gender *</label>
                      <select
                        value={formData.gender || 'Male'}
                        onChange={(e) => handleChange('gender', e.target.value)}
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="vk-ep-field">
                      <label>Marital Status</label>
                      <select
                        value={formData.maritalStatus || 'Never Married'}
                        onChange={(e) => handleChange('maritalStatus', e.target.value)}
                      >
                        <option value="Never Married">Never Married</option>
                        <option value="Divorced">Divorced</option>
                        <option value="Widowed">Widowed</option>
                        <option value="Awaiting Divorce">Awaiting Divorce</option>
                      </select>
                    </div>

                    <div className="vk-ep-field">
                      <label>Date of Birth</label>
                      <input
                        type="date"
                        value={formData.dob || ''}
                        onChange={handleDobChange}
                      />
                    </div>

                    <div className="vk-ep-field">
                      <label>Age (Years)</label>
                      <input
                        type="number"
                        value={formData.age || ''}
                        onChange={(e) => handleChange('age', e.target.value)}
                        placeholder="e.g. 28"
                      />
                    </div>

                    <div className="vk-ep-field">
                      <label>Height</label>
                      <input
                        type="text"
                        value={formData.height || ''}
                        onChange={(e) => handleChange('height', e.target.value)}
                        placeholder="e.g. 5ft 10in"
                      />
                    </div>

                    <div className="vk-ep-field">
                      <label>Weight (kg)</label>
                      <input
                        type="text"
                        value={formData.weight || ''}
                        onChange={(e) => handleChange('weight', e.target.value)}
                        placeholder="e.g. 72"
                      />
                    </div>

                    <div className="vk-ep-field">
                      <label>Mother Tongue</label>
                      <select
                        value={formData.motherTongue || 'Tamil'}
                        onChange={(e) => handleChange('motherTongue', e.target.value)}
                      >
                        <option value="Tamil">Tamil</option>
                        <option value="Telugu">Telugu</option>
                        <option value="Malayalam">Malayalam</option>
                        <option value="Kannada">Kannada</option>
                        <option value="Hindi">Hindi</option>
                        <option value="Bengali">Bengali</option>
                        <option value="Marathi">Marathi</option>
                        <option value="Gujarati">Gujarati</option>
                        <option value="English">English</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: ABOUT & EXPECTATIONS */}
              {activeTab === 'about' && (
                <div className="vk-ep-section-card">
                  <div className="vk-ep-section-header">
                    <Heart className="vk-ep-section-icon" />
                    <div>
                      <h3>About & Partner Expectations</h3>
                      <p>Express personality, lifestyle outlook and partner criteria</p>
                    </div>
                  </div>

                  <div className="vk-ep-grid-2">
                    <div className="vk-ep-field">
                      <label>Looking For</label>
                      <select
                        value={formData.lookingFor || 'Bride'}
                        onChange={(e) => handleChange('lookingFor', e.target.value)}
                      >
                        <option value="Bride">Bride (Seeking Female Partner)</option>
                        <option value="Groom">Groom (Seeking Male Partner)</option>
                      </select>
                    </div>

                    <div className="vk-ep-field">
                      <label>Account Created For</label>
                      <select
                        value={formData.accountCreatedFor || 'Myself'}
                        onChange={(e) => handleChange('accountCreatedFor', e.target.value)}
                      >
                        <option value="Myself">Myself</option>
                        <option value="Son">Son</option>
                        <option value="Daughter">Daughter</option>
                        <option value="Brother">Brother</option>
                        <option value="Sister">Sister</option>
                        <option value="Relative / Friend">Relative / Friend</option>
                      </select>
                    </div>
                  </div>

                  <div className="vk-ep-field mt-4">
                    <label>About Candidate</label>
                    <textarea
                      rows={4}
                      value={formData.aboutCandidate || ''}
                      onChange={(e) => handleChange('aboutCandidate', e.target.value)}
                      placeholder="Describe your background, personality, hobbies, family values and interests..."
                    />
                  </div>

                  <div className="vk-ep-field mt-4">
                    <label>Partner Expectations</label>
                    <textarea
                      rows={4}
                      value={formData.partnerExpectations || ''}
                      onChange={(e) => handleChange('partnerExpectations', e.target.value)}
                      placeholder="Describe desired qualities, educational background, location preferences and family values in your future partner..."
                    />
                  </div>

                  {/* Photos Section */}
                  <div className="vk-ep-photo-gallery-section mt-5">
                    <div className="vk-ep-photo-gallery-header">
                      <div>
                        <h4>Profile Photos</h4>
                        <p>Upload clear, high-resolution portrait photos (max 6 photos)</p>
                      </div>
                      <div className="vk-ep-photo-action-buttons">
                        <label className="vk-ep-btn-upload">
                          <Upload className="vk-ep-icon-xs" />
                          <span>Upload File</span>
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={handlePhotoUpload}
                            style={{ display: 'none' }}
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => setShowAddUrlInput(!showAddUrlInput)}
                          className="vk-ep-btn-add-url"
                        >
                          <Plus className="vk-ep-icon-xs" />
                          <span>Add Photo Link</span>
                        </button>
                      </div>
                    </div>

                    {showAddUrlInput && (
                      <div className="vk-ep-url-input-bar">
                        <input
                          type="url"
                          value={newPhotoUrl}
                          onChange={(e) => setNewPhotoUrl(e.target.value)}
                          placeholder="Paste image link (e.g. https://images.unsplash.com/...)"
                        />
                        <button
                          type="button"
                          onClick={handleAddPhotoUrl}
                          className="vk-ep-btn-primary"
                        >
                          Add Link
                        </button>
                      </div>
                    )}

                    <div className="vk-ep-photos-grid">
                      {formData.photos &&
                        formData.photos.map((item, idx) => {
                          const src = typeof item === 'string' ? item : item?.url;
                          return (
                            <div key={idx} className="vk-ep-photo-thumb-card">
                              <img src={src} alt={`Profile photo ${idx + 1}`} />
                              <div className="vk-ep-photo-badge">
                                {idx === 0 ? 'Primary' : `#${idx + 1}`}
                              </div>
                              <button
                                type="button"
                                onClick={() => handleRemovePhoto(idx)}
                                className="vk-ep-photo-delete-btn"
                                title="Remove photo"
                              >
                                <Trash2 className="vk-ep-icon-xs" />
                              </button>
                            </div>
                          );
                        })}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: RELIGION & ASTROLOGY */}
              {activeTab === 'religion' && (
                <div className="vk-ep-section-card">
                  <div className="vk-ep-section-header">
                    <Compass className="vk-ep-section-icon" />
                    <div>
                      <h3>Religious & Astrological Details</h3>
                      <p>Vedic horoscope, gothram, rasi, nakshatram and dosham details</p>
                    </div>
                  </div>

                  <div className="vk-ep-grid-2">
                    <div className="vk-ep-field">
                      <label>Religion</label>
                      <select
                        value={formData.religion || 'Hindu'}
                        onChange={(e) => handleChange('religion', e.target.value)}
                      >
                        <option value="Hindu">Hindu</option>
                        <option value="Christian">Christian</option>
                        <option value="Muslim">Muslim</option>
                        <option value="Jain">Jain</option>
                        <option value="Sikh">Sikh</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="vk-ep-field">
                      <label>Community / Caste</label>
                      <input
                        type="text"
                        value={formData.community || ''}
                        onChange={(e) => handleChange('community', e.target.value)}
                        placeholder="e.g. Brahmin - Iyer"
                      />
                    </div>

                    <div className="vk-ep-field">
                      <label>Sub-Caste / Sect</label>
                      <input
                        type="text"
                        value={formData.caste || ''}
                        onChange={(e) => handleChange('caste', e.target.value)}
                        placeholder="e.g. Vadama / Vathima / Brahacharanam"
                      />
                    </div>

                    <div className="vk-ep-field">
                      <label>Gothram</label>
                      <input
                        type="text"
                        value={formData.gothram || ''}
                        onChange={(e) => handleChange('gothram', e.target.value)}
                        placeholder="e.g. Kashyapa, Bharadwaja, Vadhula"
                      />
                    </div>

                    <div className="vk-ep-field">
                      <label>Rasi (Moon Sign)</label>
                      <select
                        value={formData.rasi || 'Thulam (Libra)'}
                        onChange={(e) => handleChange('rasi', e.target.value)}
                      >
                        <option value="Mesham (Aries)">Mesham (Aries)</option>
                        <option value="Rishabam (Taurus)">Rishabam (Taurus)</option>
                        <option value="Mithunam (Gemini)">Mithunam (Gemini)</option>
                        <option value="Kadagam (Cancer)">Kadagam (Cancer)</option>
                        <option value="Simmam (Leo)">Simmam (Leo)</option>
                        <option value="Kanya (Virgo)">Kanya (Virgo)</option>
                        <option value="Thulam (Libra)">Thulam (Libra)</option>
                        <option value="Vrichigam (Scorpio)">Vrichigam (Scorpio)</option>
                        <option value="Dhanusu (Sagittarius)">Dhanusu (Sagittarius)</option>
                        <option value="Makaram (Capricorn)">Makaram (Capricorn)</option>
                        <option value="Kumbam (Aquarius)">Kumbam (Aquarius)</option>
                        <option value="Meenam (Pisces)">Meenam (Pisces)</option>
                      </select>
                    </div>

                    <div className="vk-ep-field">
                      <label>Star / Nakshatram</label>
                      <input
                        type="text"
                        value={formData.star || ''}
                        onChange={(e) => handleChange('star', e.target.value)}
                        placeholder="e.g. Swathi, Rohini, Hastham, Aswini"
                      />
                    </div>

                    <div className="vk-ep-field">
                      <label>Dosham / Chevvai</label>
                      <select
                        value={formData.dosham || 'No'}
                        onChange={(e) => handleChange('dosham', e.target.value)}
                      >
                        <option value="No">No Dosham</option>
                        <option value="Yes">Yes (Chevvai / Manglik / Rahu-Ketu)</option>
                        <option value="Don't Know">Don't Know</option>
                      </select>
                    </div>

                    <div className="vk-ep-field">
                      <label>Time of Birth</label>
                      <input
                        type="text"
                        value={formData.birthTime || ''}
                        onChange={(e) => handleChange('birthTime', e.target.value)}
                        placeholder="e.g. 06:45 AM"
                      />
                    </div>

                    <div className="vk-ep-field">
                      <label>Place of Birth</label>
                      <input
                        type="text"
                        value={formData.birthPlace || ''}
                        onChange={(e) => handleChange('birthPlace', e.target.value)}
                        placeholder="e.g. Chennai, Tamil Nadu"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: EDUCATION & CAREER */}
              {activeTab === 'education' && (
                <div className="vk-ep-section-card">
                  <div className="vk-ep-section-header">
                    <GraduationCap className="vk-ep-section-icon" />
                    <div>
                      <h3>Education & Career Details</h3>
                      <p>Academic qualifications, current profession and income scale</p>
                    </div>
                  </div>

                  <div className="vk-ep-grid-2">
                    <div className="vk-ep-field">
                      <label>Highest Qualification</label>
                      <select
                        value={formData.highestQualification || 'B.Tech / B.E.'}
                        onChange={(e) => handleChange('highestQualification', e.target.value)}
                      >
                        <option value="B.Tech / B.E.">B.Tech / B.E.</option>
                        <option value="M.Tech / M.E.">M.Tech / M.E.</option>
                        <option value="MBA / PGDM">MBA / PGDM</option>
                        <option value="MS / M.Sc">MS / M.Sc</option>
                        <option value="CA / CS / ICWA">CA / CS / ICWA</option>
                        <option value="MBBS / MD / MS">MBBS / MD / MS</option>
                        <option value="Ph.D / Doctorate">Ph.D / Doctorate</option>
                        <option value="B.Sc / BCA / B.Com">B.Sc / BCA / B.Com</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="vk-ep-field">
                      <label>Education Stream / College</label>
                      <input
                        type="text"
                        value={formData.educationStream || ''}
                        onChange={(e) => handleChange('educationStream', e.target.value)}
                        placeholder="e.g. Computer Science (Anna University)"
                      />
                    </div>

                    <div className="vk-ep-field">
                      <label>Occupation / Designation</label>
                      <input
                        type="text"
                        value={formData.occupation || ''}
                        onChange={(e) => handleChange('occupation', e.target.value)}
                        placeholder="e.g. Senior Software Architect"
                      />
                    </div>

                    <div className="vk-ep-field">
                      <label>Company / Organization</label>
                      <input
                        type="text"
                        value={formData.companyName || ''}
                        onChange={(e) => handleChange('companyName', e.target.value)}
                        placeholder="e.g. Tier 1 Global Cloud Tech"
                      />
                    </div>

                    <div className="vk-ep-field">
                      <label>Annual Income</label>
                      <select
                        value={formData.annualIncome || '₹26 - 32 Lakhs'}
                        onChange={(e) => handleChange('annualIncome', e.target.value)}
                      >
                        <option value="₹5 - 10 Lakhs">₹5 - 10 Lakhs</option>
                        <option value="₹10 - 15 Lakhs">₹10 - 15 Lakhs</option>
                        <option value="₹15 - 20 Lakhs">₹15 - 20 Lakhs</option>
                        <option value="₹20 - 25 Lakhs">₹20 - 25 Lakhs</option>
                        <option value="₹26 - 32 Lakhs">₹26 - 32 Lakhs</option>
                        <option value="₹32 - 45 Lakhs">₹32 - 45 Lakhs</option>
                        <option value="₹45+ Lakhs">₹45+ Lakhs</option>
                      </select>
                    </div>

                    <div className="vk-ep-field">
                      <label>Work Location</label>
                      <input
                        type="text"
                        value={formData.workLocation || ''}
                        onChange={(e) => handleChange('workLocation', e.target.value)}
                        placeholder="e.g. Chennai / Bengaluru"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: FAMILY DETAILS */}
              {activeTab === 'family' && (
                <div className="vk-ep-section-card">
                  <div className="vk-ep-section-header">
                    <Users className="vk-ep-section-icon" />
                    <div>
                      <h3>Family Background & Details</h3>
                      <p>Parents' profession, siblings, family type and native ancestral home</p>
                    </div>
                  </div>

                  <div className="vk-ep-grid-2">
                    <div className="vk-ep-field">
                      <label>Father's Name</label>
                      <input
                        type="text"
                        value={formData.fatherName || ''}
                        onChange={(e) => handleChange('fatherName', e.target.value)}
                        placeholder="e.g. Balachander Sundaresan"
                      />
                    </div>

                    <div className="vk-ep-field">
                      <label>Father's Occupation</label>
                      <input
                        type="text"
                        value={formData.fatherOccupation || ''}
                        onChange={(e) => handleChange('fatherOccupation', e.target.value)}
                        placeholder="e.g. Retired Chief General Manager (SBI)"
                      />
                    </div>

                    <div className="vk-ep-field">
                      <label>Mother's Name</label>
                      <input
                        type="text"
                        value={formData.motherName || ''}
                        onChange={(e) => handleChange('motherName', e.target.value)}
                        placeholder="e.g. Meenakshi Balachander"
                      />
                    </div>

                    <div className="vk-ep-field">
                      <label>Mother's Occupation</label>
                      <input
                        type="text"
                        value={formData.motherOccupation || ''}
                        onChange={(e) => handleChange('motherOccupation', e.target.value)}
                        placeholder="e.g. Homemaker / Teacher"
                      />
                    </div>

                    <div className="vk-ep-field">
                      <label>Siblings</label>
                      <input
                        type="text"
                        value={formData.siblings || ''}
                        onChange={(e) => handleChange('siblings', e.target.value)}
                        placeholder="e.g. 1 Younger Sister (Married, Pediatrician)"
                      />
                    </div>

                    <div className="vk-ep-field">
                      <label>Family Type</label>
                      <select
                        value={formData.familyType || 'Nuclear Family'}
                        onChange={(e) => handleChange('familyType', e.target.value)}
                      >
                        <option value="Nuclear Family">Nuclear Family</option>
                        <option value="Joint Family">Joint Family</option>
                      </select>
                    </div>

                    <div className="vk-ep-field">
                      <label>Native Place / Ancestral Town</label>
                      <input
                        type="text"
                        value={formData.nativePlace || ''}
                        onChange={(e) => handleChange('nativePlace', e.target.value)}
                        placeholder="e.g. Mylapore, Chennai / Thanjavur"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 6: LIFESTYLE & HABITS */}
              {activeTab === 'lifestyle' && (
                <div className="vk-ep-section-card">
                  <div className="vk-ep-section-header">
                    <Sparkles className="vk-ep-section-icon" />
                    <div>
                      <h3>Lifestyle, Diet & Habits</h3>
                      <p>Dietary preferences and personal routine</p>
                    </div>
                  </div>

                  <div className="vk-ep-grid-3">
                    <div className="vk-ep-field">
                      <label>Diet / Eating Habits</label>
                      <select
                        value={formData.eatingHabits || 'Vegetarian'}
                        onChange={(e) => handleChange('eatingHabits', e.target.value)}
                      >
                        <option value="Vegetarian">Vegetarian</option>
                        <option value="Non-Vegetarian">Non-Vegetarian</option>
                        <option value="Eggetarian">Eggetarian</option>
                        <option value="Vegan">Vegan</option>
                      </select>
                    </div>

                    <div className="vk-ep-field">
                      <label>Smoking Habits</label>
                      <select
                        value={formData.smokingHabits || 'No'}
                        onChange={(e) => handleChange('smokingHabits', e.target.value)}
                      >
                        <option value="No">No / Non-Smoker</option>
                        <option value="Occasionally">Occasionally</option>
                        <option value="Yes">Yes</option>
                      </select>
                    </div>

                    <div className="vk-ep-field">
                      <label>Drinking Habits</label>
                      <select
                        value={formData.drinkingHabits || 'No'}
                        onChange={(e) => handleChange('drinkingHabits', e.target.value)}
                      >
                        <option value="No">No / Non-Drinker</option>
                        <option value="Socially">Socially</option>
                        <option value="Yes">Yes</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 7: CONTACT & RESIDENCE */}
              {activeTab === 'contact' && (
                <div className="vk-ep-section-card">
                  <div className="vk-ep-section-header">
                    <MapPin className="vk-ep-section-icon" />
                    <div>
                      <h3>Contact & Residential Details</h3>
                      <p>Verified contact numbers, email address and residence location</p>
                    </div>
                  </div>

                  <div className="vk-ep-grid-2">
                    <div className="vk-ep-field">
                      <label>Primary Mobile Number *</label>
                      <input
                        type="tel"
                        value={formData.mobileNumber || ''}
                        onChange={(e) => handleChange('mobileNumber', e.target.value)}
                        placeholder="e.g. 9876543210"
                        required
                      />
                    </div>

                    <div className="vk-ep-field">
                      <label>Secondary / Parent Contact</label>
                      <input
                        type="tel"
                        value={formData.secondaryContact || ''}
                        onChange={(e) => handleChange('secondaryContact', e.target.value)}
                        placeholder="e.g. 9123456780"
                      />
                    </div>

                    <div className="vk-ep-field">
                      <label>Email Address *</label>
                      <input
                        type="email"
                        value={formData.email || ''}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="e.g. vijay@example.com"
                        required
                      />
                    </div>

                    <div className="vk-ep-field">
                      <label>City</label>
                      <input
                        type="text"
                        value={formData.city || ''}
                        onChange={(e) => handleChange('city', e.target.value)}
                        placeholder="e.g. Chennai"
                      />
                    </div>

                    <div className="vk-ep-field">
                      <label>State</label>
                      <input
                        type="text"
                        value={formData.state || ''}
                        onChange={(e) => handleChange('state', e.target.value)}
                        placeholder="e.g. Tamil Nadu"
                      />
                    </div>

                    <div className="vk-ep-field">
                      <label>Pincode</label>
                      <input
                        type="text"
                        value={formData.pincode || ''}
                        onChange={(e) => handleChange('pincode', e.target.value)}
                        placeholder="e.g. 600004"
                      />
                    </div>

                    <div className="vk-ep-field full-width">
                      <label>Residential Address</label>
                      <textarea
                        rows={2}
                        value={formData.residentialAddress || ''}
                        onChange={(e) => handleChange('residentialAddress', e.target.value)}
                        placeholder="e.g. Old No. 14, New No. 28, 2nd Main Road, Mylapore"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STICKY FOOTER ACTIONS */}
              <div className="vk-ep-sticky-footer">
                <div className="vk-ep-footer-btns">
                  <button
                    type="button"
                    onClick={handleDiscard}
                    className="vk-ep-btn-discard"
                  >
                    <Undo2 className="vk-ep-icon-xs" />
                    <span>Reset</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReturnToPartnerView}
                    className="vk-ep-btn-secondary"
                  >
                    <span>Back to Partner View</span>
                  </button>

                  <button
                    type="submit"
                    className="vk-ep-btn-primary"
                  >
                    <Save className="vk-ep-icon-xs" />
                    <span>Save Changes</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
