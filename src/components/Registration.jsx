import React, { useState } from 'react';
import { Send, MessageSquare, Loader, X } from 'lucide-react'; 

export default function Registration({ isOpen, onClose }) { 
  const [formData, setFormData] = useState({
    email: '',
    fullName: '',
    phone: '',
    course: '',
    branch: '',
    year: '',
    universityMail: '',
    joinWhatsapp: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  // SheetDB API Endpoint provided by the user
  const SHEETDB_URL = "https://sheetdb.io/api/v1/1gagsabcrg9xb"; 
  // --- UPDATED WHATSAPP LINK ---
  const WHATSAPP_GROUP_LINK = "https://chat.whatsapp.com/KzvDs2W2qjkKEuZjbN1cE3"; 
  // ------------------------------

  // Handlers for input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleYearChange = (year) => {
    setFormData((prevData) => ({ ...prevData, year }));
  };
  
  const handleWhatsappChange = (value) => {
    setFormData((prevData) => ({ ...prevData, joinWhatsapp: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // 1. Map form state keys to SheetDB column names
    const dataToSubmit = {
      timestamp: new Date().toLocaleString(),
      full_name: formData.fullName,
      email: formData.email,
      phone_whatsapp: formData.phone,
      course: formData.course,
      branch: formData.branch,
      university_mail: formData.universityMail,
      academic_year: formData.year,
      join_whatsapp: formData.joinWhatsapp,
    };

    try {
      const response = await fetch(SHEETDB_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data: dataToSubmit }),
      });

      if (!response.ok) {
        throw new Error(`SheetDB submission failed with status: ${response.status}`);
      }

      setSubmitted(true);
    } catch (err) {
      console.error('Submission Error:', err);
      setError('Registration failed. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null; 

  // Submission Success State
  if (submitted) {
    return (
      <div className="fixed inset-0 bg-[#000003]/90 z-[100] flex items-center justify-center p-4">
          <div className="max-w-xl mx-auto text-center p-10 bg-white/5 border border-purple-500/30 rounded-2xl shadow-[0_0_45px_rgba(139,43,226,0.35)] relative">
            <button onClick={onClose} className="absolute top-4 right-4 text-white/70 hover:text-white transition">
              <X size={24} />
            </button>
            <h2 className="text-4xl font-extrabold text-purple-400 mb-4">Registration Successful!</h2>
            <p className="text-white/70 text-lg mb-8">
                Your details have been recorded. Please join our official group for immediate updates on interviews and selection.
            </p>
            
            {/* --- WHATSAPP BUTTON --- */}
            <a
              href={WHATSAPP_GROUP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-[#25D366] text-white font-bold px-6 py-3 rounded-full transition duration-300
                         hover:shadow-lg hover:shadow-[#25D366]/40 shadow-md shadow-white/20"
            >
              <MessageSquare className="w-5 h-5 mr-3"/> Join WhatsApp Group Now
            </a>
            
          </div>
      </div>
    );
  }

  return (
    // Modal Overlay and Container
    <div className="fixed inset-0 bg-[#000003]/90 z-[100] flex items-center justify-center p-4"> 
      
      {/* Modal Content Box (Scrollable) */}
      <section className="relative w-full max-w-2xl min-w-[400px] max-h-[95vh] overflow-y-auto bg-transparent text-white font-sans rounded-3xl"> 

        <div className="relative z-10 mx-auto w-full">
          
          {/* Close Button at top right of modal box */}
          <button onClick={onClose} className="absolute top-4 right-4 text-white/70 hover:text-white transition z-50">
            <X size={24} />
          </button>

          {/* --- Heading Section --- (Simplified for Modal) */}
          <div className="text-center pt-8 pb-4">
            <h1 className="text-3xl font-extrabold text-purple-400 mb-2">
              DROID CLUB - Hiring 2025
            </h1>
            <p className="text-sm text-white/70 leading-relaxed max-w-xl mx-auto">
              Please fill out the form carefully to complete your application.
            </p>
          </div>
          
          {/* BLUR SHAPES */}
          <div className="absolute inset-0">
             <div className="absolute top-[-50px] left-[-50px] w-60 h-60 bg-purple-600/20 blur-[100px] rounded-full -z-10"></div>
             <div className="absolute bottom-[-50px] right-[-50px] w-52 h-52 bg-purple-500/15 blur-[90px] rounded-full -z-10"></div>
          </div>


          {/* --- Form Container (The only box) --- */}
          <form 
            onSubmit={handleSubmit} 
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 sm:p-12 shadow-[0_0_45px_rgba(139,43,226,0.35)]"
          >
            
            <p className="text-sm text-red-400 mb-8">* Indicates required question</p>

            {/* Email & Full Name Row */}
            <div className="grid sm:grid-cols-2 gap-6 mb-6">
              <InputField label="Email *" name="email" type="email" value={formData.email} onChange={handleChange} required />
              <InputField label="Full Name *" name="fullName" type="text" value={formData.fullName} onChange={handleChange} required />
            </div>

            {/* Phone Number & Course Row */}
            <div className="grid sm:grid-cols-2 gap-6 mb-6">
              <InputField label="Phone Number (Whatsapp Number) *" name="phone" type="tel" value={formData.phone} onChange={handleChange} pattern="[0-9]{10,15}" required />
              <InputField label="Course *" name="course" type="text" value={formData.course} onChange={handleChange} required />
            </div>

            {/* Branch & University Mail Row */}
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <InputField label="Branch *" name="branch" type="text" value={formData.branch} onChange={handleChange} required />
              <InputField label="University Mail *" name="universityMail" type="email" value={formData.universityMail} onChange={handleChange} required />
            </div>

            {/* Year Selection (Radio Buttons) */}
            <div className="mb-10 p-5 border border-purple-500/30 rounded-xl bg-white/5">
              <label className="block text-white text-lg font-semibold mb-4">Year *</label>
              <div className="grid grid-cols-3 gap-4">
                {['1st Year', '2nd Year', '3rd Year'].map((yearOption) => (
                  <YearRadio key={yearOption} year={yearOption} selectedYear={formData.year} onChange={handleYearChange}/>
                ))}
              </div>
            </div>
            
            {/* --- WHATSAPP SECTION (Final Steps) --- */}

            {/* 1. WHATSAPP GROUP LINK BUTTON */}
            <div className="text-center pt-6 mt-6 border-t border-white/10">
              <p className="text-white/70 mb-4 text-base font-medium">Please join the group before submitting your form:</p>
              <a
                href={WHATSAPP_GROUP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-black text-white font-bold px-6 py-3 rounded-full transition duration-300 border border-white/30
                          hover:shadow-lg hover:shadow-white/20 shadow-md shadow-white/10"
              >
                <MessageSquare className="w-5 h-5 mr-3 text-[#25D366]"/> Join WhatsApp Group
              </a>
            </div>

            {/* 2. WhatsApp Group Join Question (Verification) */}
            <div className="mb-10 mt-6 p-5 border border-purple-500/30 rounded-xl bg-white/5">
              <label className="block text-white text-lg font-semibold mb-4">
                  Did you successfully join the official WhatsApp group? *
              </label>
              <div className="flex gap-6">
                  <YesNoRadio label="Yes, I joined" value="Yes" selectedValue={formData.joinWhatsapp} onChange={handleWhatsappChange} />
                  <YesNoRadio label="No" value="No" selectedValue={formData.joinWhatsapp} onChange={handleWhatsappChange} />
              </div>
            </div>
            
            {/* Error Message */}
            {error && (
              <div className="text-center p-3 mb-4 bg-red-900/50 border border-red-400/50 rounded-lg text-red-300">
                {error}
              </div>
            )}

            {/* 3. Submission Button */}
            <div className="text-center">
              <button
                type="submit"
                disabled={loading || !formData.joinWhatsapp}
                className={`
                  bg-purple-600 px-10 py-4 rounded-full font-extrabold text-xl tracking-wide flex items-center justify-center mx-auto max-w-xs transition duration-300
                  ${loading
                    ? 'opacity-60 cursor-wait'
                    : (!formData.joinWhatsapp ? 'opacity-50 cursor-not-allowed' : 'hover:bg-purple-700 shadow-[0_0_25px_rgba(139,43,226,0.6)]')
                  }
                `}
              >
                {loading ? <><Loader className="w-5 h-5 mr-3 animate-spin"/> Submitting...</> : <><Send className="w-5 h-5 mr-3"/> Finalize Registration</>}
              </button>
            </div>

          </form>
        </div>
      </section>
    </div>
  );
}

// Reusable Input Field Component
const InputField = ({ label, name, type, value, onChange, required, pattern }) => (
  <div>
    <label className="block text-white/90 text-sm font-medium mb-2">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      pattern={pattern}
      className="w-full p-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-white/50 focus:border-purple-500 focus:outline-none transition"
      placeholder={`Your answer`}
    />
  </div>
);

const YearRadio = ({ year, selectedYear, onChange }) => (
  <label className="flex items-center cursor-pointer p-3 bg-white/5 rounded-lg transition border border-white/10 hover:border-purple-400">
    <input
      type="radio"
      name="year"
      value={year}
      checked={selectedYear === year}
      onChange={() => onChange(year)}
      className="form-radio h-4 w-4 text-purple-600 bg-white/10 border-white/30 checked:bg-purple-600 focus:ring-0"
    />
    <span className="ml-3 text-white/90 text-sm">{year}</span>
  </label>
);

const YesNoRadio = ({ label, value, selectedValue, onChange }) => (
    <label className="flex items-center cursor-pointer p-3 bg-white/5 rounded-lg transition border border-white/10 hover:border-purple-400 min-w-[120px]">
        <input
            type="radio"
            name="joinWhatsapp"
            value={value}
            checked={selectedValue === value}
            onChange={() => onChange(value)}
            required
            className="form-radio h-4 w-4 text-purple-600 bg-white/10 border-white/30 checked:bg-purple-600 focus:ring-0"
        />
        <span className="ml-3 text-white/90 text-sm">{label}</span>
    </label>
);