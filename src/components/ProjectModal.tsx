import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export function ProjectModal({ isOpen, onClose, initialPackage = 'Starter' }: { isOpen: boolean; onClose: () => void; initialPackage?: string }) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    username: '',
    requirement: '',
    package: 'Starter',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Lock body scroll when modal is open to ensure smooth scrolling inside the modal
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setFormData(prev => ({
        ...prev,
        package: initialPackage
      }));
    }
  }, [isOpen, initialPackage]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const getFullPackageName = (pkg: string) => {
    const packagesMap: { [key: string]: string } = {
      'Starter': 'Starter (10,000 ETB)',
      'Professional': 'Professional (18,000 ETB)',
      'Business Pro': 'Business Pro (30,000 ETB)',
      'Elite': 'Elite (50,000 ETB)',
      'Enterprise': 'Enterprise (Custom Quote)'
    };
    return packagesMap[pkg] || pkg;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    
    try {
      // 2. React Security: Clean and validate inputs on the client before network requests
      const trimmedName = formData.name.trim();
      const trimmedCompany = formData.company.trim();
      const trimmedPhone = formData.phone.trim();
      const trimmedUsername = formData.username.trim();
      const trimmedRequirement = formData.requirement.trim();
      const trimmedMessage = formData.message.trim();

      // Full Name Validation (letters, spaces, apostrophes, periods, hyphens, max 80, supports Ethiopic & all languages)
      if (!trimmedName || !/^[\p{L}\s'\.\-]{1,80}$/u.test(trimmedName)) {
        throw new Error("Full Name must contain only letters, spaces, apostrophes, periods, and hyphens (max 80 characters).");
      }

      // Company Name Validation (Optional: letters, numbers, spaces, basic punctuation, max 80)
      if (trimmedCompany && !/^[\p{L}\p{N}\s'\.\-&,()]{1,80}$/u.test(trimmedCompany)) {
        throw new Error("Company Name must contain only alphanumeric characters, spaces, and basic punctuation (max 80 characters).");
      }

      // Phone Number Validation (International formatting, minimum 5 digits, 7-25 characters)
      if (!trimmedPhone || !/^\+?[0-9\s\-()]{7,25}$/.test(trimmedPhone) || trimmedPhone.replace(/\D/g, "").length < 5) {
        throw new Error("Please enter a valid international phone number.");
      }

      // Telegram / WhatsApp Username Validation (Valid telegram pattern or handle/phone format, 5-32 characters)
      if (!trimmedUsername || !/^@?[\p{L}\p{N}_]{5,32}$/u.test(trimmedUsername)) {
        throw new Error("Please enter a valid Telegram or WhatsApp username/number (5-32 characters, alphanumeric/underscores).");
      }

      // Website Type / Requirement (alphanumeric, spaces, basic punctuation, max 250)
      if (!trimmedRequirement || !/^[\p{L}\p{N}\s\-\.,/()]{1,250}$/u.test(trimmedRequirement)) {
        throw new Error("Website Type must be descriptive and contain only letters, numbers, spaces, and basic punctuation (max 250 characters).");
      }

      // Additional Message Validation (Optional, max 1000 characters)
      if (trimmedMessage.length > 1000) {
        throw new Error("Additional Message exceeds the maximum limit of 1000 characters.");
      }

      const payload = {
        name: trimmedName,
        company: trimmedCompany,
        phone: trimmedPhone,
        username: trimmedUsername,
        requirement: trimmedRequirement,
        package: getFullPackageName(formData.package),
        message: trimmedMessage
      };

      const endpoint = (import.meta as any).env.VITE_WORKER_URL || '/api/contact';
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000);
      let res;
      try {
        res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal
        });
      } finally {
        clearTimeout(timeoutId);
      }
      
      let data: any = {};
      const responseText = await res.text();
      if (responseText) {
        try {
          data = JSON.parse(responseText);
        } catch (e) {
          data = { error: "An unexpected response was received from the server." };
        }
      } else {
        data = { error: "The server returned an empty response." };
      }
      
      if (!res.ok || data.error) {
         throw new Error(data.error || 'Failed to submit request');
      }
      
      setSuccess(true);
      setTimeout(() => {
        onClose();
        setSuccess(false);
        setFormData({ name: '', company: '', phone: '', username: '', requirement: '', package: initialPackage || 'Starter', message: '' });
      }, 4000);
      
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-black/85 backdrop-blur-sm">
      {/* Centering container with scrolling capability */}
      <div className="flex min-h-full items-center justify-center p-4 sm:p-6 md:p-10 text-center">
        
        {/* Backdrop overlay listener to close modal on clicking outside */}
        <div className="fixed inset-0 cursor-default" onClick={onClose} />

        <div className="bg-[#0F0F0F] border border-white/10 rounded-3xl w-full max-w-xl relative shadow-2xl shadow-orange-500/10 text-left animate-in fade-in zoom-in-95 duration-200 z-10 my-auto">
          
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-white/50 hover:text-white transition-all p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 z-10 cursor-pointer"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="p-5 sm:p-8 md:p-10">
            {!success && (
              <>
                <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-white font-geist mb-1.5 pr-8">
                  Let's start your project
                </h2>
                <p className="text-white/50 text-sm mb-6 sm:mb-8 font-geist leading-relaxed">
                  Tell us a bit about what you need, and we'll get back to you immediately.
                </p>
              </>
            )}

            {success ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                {/* Checkmark Animation Container */}
                <div className="relative mb-8">
                  {/* Concentric ambient background waves */}
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: [1, 1.4, 1], opacity: [0.15, 0.25, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                    className="absolute inset-0 rounded-full bg-orange-500/20 -m-4"
                  />
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: [1, 1.7, 1], opacity: [0.1, 0.15, 0] }}
                    transition={{ duration: 2, delay: 0.6, repeat: Infinity, ease: "easeOut" }}
                    className="absolute inset-0 rounded-full bg-orange-500/10 -m-8"
                  />
                  
                  {/* Outer circle with gradient */}
                  <motion.div
                    initial={{ scale: 0.3, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="relative w-24 h-24 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(249,115,22,0.3)]"
                  >
                    <svg className="w-12 h-12 text-black" viewBox="0 0 52 52" fill="none">
                      {/* Circle drawing animation */}
                      <motion.circle
                        cx="26"
                        cy="26"
                        r="23"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.6, ease: "easeInOut" }}
                      />
                      {/* Checkmark path drawing animation */}
                      <motion.path
                        d="M16 26l7 7 13-13"
                        stroke="currentColor"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
                      />
                    </svg>
                  </motion.div>
                </div>

                {/* Animated Texts */}
                <motion.h3
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="text-2xl sm:text-3xl font-semibold text-white mb-3 font-geist tracking-tight"
                >
                  Request Received!
                </motion.h3>
                
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1.0 }}
                  className="text-white/60 text-sm max-w-sm mx-auto font-geist leading-relaxed"
                >
                  We have received your request. Our team will get back to you shortly via Telegram, WhatsApp, or Phone.
                </motion.p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm text-center">
                    {error}
                  </div>
                )}
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-medium text-white/70 mb-1.5 ml-1">Full Name *</label>
                    <input required type="text" id="name" name="name" maxLength={80} value={formData.name} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all placeholder:text-white/20" placeholder="John Doe" />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-xs font-medium text-white/70 mb-1.5 ml-1">Company Name</label>
                    <input type="text" id="company" name="company" maxLength={80} value={formData.company} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all placeholder:text-white/20" placeholder="Horizon Inc." />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-xs font-medium text-white/70 mb-1.5 ml-1">Phone Number *</label>
                    <input required type="tel" id="phone" name="phone" maxLength={25} value={formData.phone} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all placeholder:text-white/20" placeholder="+1 (555) 000-0000" />
                  </div>
                  <div>
                    <label htmlFor="username" className="block text-xs font-medium text-white/70 mb-1.5 ml-1">Telegram/WhatsApp Username *</label>
                    <input required type="text" id="username" name="username" maxLength={32} value={formData.username} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all placeholder:text-white/20" placeholder="@username" />
                  </div>
                </div>

                <div>
                  <label htmlFor="package" className="block text-xs font-medium text-white/70 mb-1.5 ml-1">Selected Package</label>
                  <div className="relative">
                    <select id="package" name="package" value={formData.package} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl pl-4 pr-10 py-3 text-white text-sm focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all appearance-none cursor-pointer">
                      <option value="Starter" className="bg-[#0F0F0F]">Starter (10,000 ETB)</option>
                      <option value="Professional" className="bg-[#0F0F0F]">Professional (18,000 ETB)</option>
                      <option value="Business Pro" className="bg-[#0F0F0F]">Business Pro (30,000 ETB)</option>
                      <option value="Elite" className="bg-[#0F0F0F]">Elite (50,000 ETB)</option>
                      <option value="Enterprise" className="bg-[#0F0F0F]">Enterprise (Custom Quote)</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-white/50">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
                      </svg>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="requirement" className="block text-xs font-medium text-white/70 mb-1.5 ml-1">What kind of website do you want? *</label>
                  <input required type="text" id="requirement" name="requirement" maxLength={100} value={formData.requirement} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all placeholder:text-white/20" placeholder="e.g. SaaS Landing Page, E-commerce, Portfolio" />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-medium text-white/70 mb-1.5 ml-1">Additional Message (Optional)</label>
                  <textarea id="message" name="message" rows={3} maxLength={1000} value={formData.message} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all placeholder:text-white/20 h-24 resize-none" placeholder="Any specific requirements or questions?"></textarea>
                </div>

                <div className="pt-2">
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full rounded-xl bg-orange-500 px-8 py-3.5 text-sm font-semibold text-black hover:bg-orange-400 active:scale-[0.99] transition-all duration-300 shadow-lg shadow-orange-500/20 disabled:opacity-50 flex justify-center items-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-black" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Request
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
