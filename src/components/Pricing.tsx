import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface CurrencyOption {
  code: string;
  name: string;
  flag: string;
  symbol: string;
  locale: string;
}

const currencies: CurrencyOption[] = [
  { code: 'ETB', name: 'Ethiopian Birr', flag: '🇪🇹', symbol: 'ETB', locale: 'en-ET' },
  { code: 'USD', name: 'US Dollar', flag: '🇺🇸', symbol: '$', locale: 'en-US' },
  { code: 'EUR', name: 'Euro', flag: '🇪🇺', symbol: '€', locale: 'en-IE' },
  { code: 'GBP', name: 'British Pound', flag: '🇬🇧', symbol: '£', locale: 'en-GB' },
  { code: 'AED', name: 'UAE Dirham', flag: '🇦🇪', symbol: 'AED', locale: 'en-AE' },
  { code: 'AUD', name: 'Australian Dollar', flag: '🇦🇺', symbol: 'A$', locale: 'en-AU' },
  { code: 'BRL', name: 'Brazilian Real', flag: '🇧🇷', symbol: 'R$', locale: 'pt-BR' },
  { code: 'CAD', name: 'Canadian Dollar', flag: '🇨🇦', symbol: 'CA$', locale: 'en-CA' },
  { code: 'CHF', name: 'Swiss Franc', flag: '🇨🇭', symbol: 'CHF', locale: 'de-CH' },
  { code: 'CNY', name: 'Chinese Yuan', flag: '🇨🇳', symbol: '¥', locale: 'zh-CN' },
  { code: 'EGP', name: 'Egyptian Pound', flag: '🇪🇬', symbol: 'EGP', locale: 'ar-EG' },
  { code: 'GHS', name: 'Ghanaian Cedi', flag: '🇬🇭', symbol: 'GH₵', locale: 'en-GH' },
  { code: 'HKD', name: 'Hong Kong Dollar', flag: '🇭🇰', symbol: 'HK$', locale: 'zh-HK' },
  { code: 'IDR', name: 'Indonesian Rupiah', flag: '🇮🇩', symbol: 'Rp', locale: 'id-ID' },
  { code: 'INR', name: 'Indian Rupee', flag: '🇮🇳', symbol: '₹', locale: 'en-IN' },
  { code: 'JPY', name: 'Japanese Yen', flag: '🇯🇵', symbol: '¥', locale: 'ja-JP' },
  { code: 'KES', name: 'Kenyan Shilling', flag: '🇰🇪', symbol: 'KSh', locale: 'en-KE' },
  { code: 'KRW', name: 'South Korean Won', flag: '🇰🇷', symbol: '₩', locale: 'ko-KR' },
  { code: 'KWD', name: 'Kuwaiti Dinar', flag: '🇰🇼', symbol: 'KD', locale: 'ar-KW' },
  { code: 'MXN', name: 'Mexican Peso', flag: '🇲🇽', symbol: 'Mex$', locale: 'es-MX' },
  { code: 'MYR', name: 'Malaysian Ringgit', flag: '🇲🇾', symbol: 'RM', locale: 'ms-MY' },
  { code: 'NGN', name: 'Nigerian Naira', flag: '🇳🇬', symbol: '₦', locale: 'en-NG' },
  { code: 'NOK', name: 'Norwegian Krone', flag: '🇳🇴', symbol: 'kr', locale: 'no-NO' },
  { code: 'NZD', name: 'New Zealand Dollar', flag: '🇳🇿', symbol: 'NZ$', locale: 'en-NZ' },
  { code: 'QAR', name: 'Qatari Riyal', flag: '🇶🇦', symbol: 'QR', locale: 'ar-QA' },
  { code: 'RWF', name: 'Rwandan Franc', flag: '🇷🇼', symbol: 'FRw', locale: 'rw-RW' },
  { code: 'SAR', name: 'Saudi Riyal', flag: '🇸🇦', symbol: 'SAR', locale: 'en-SA' },
  { code: 'SEK', name: 'Swedish Krona', flag: '🇸🇪', symbol: 'kr', locale: 'sv-SE' },
  { code: 'SGD', name: 'Singapore Dollar', flag: '🇸🇬', symbol: 'S$', locale: 'en-SG' },
  { code: 'THB', name: 'Thai Baht', flag: '🇹🇭', symbol: '฿', locale: 'th-TH' },
  { code: 'TRY', name: 'Turkish Lira', flag: '🇹🇷', symbol: '₺', locale: 'tr-TR' },
  { code: 'UGX', name: 'Ugandan Shilling', flag: '🇺🇬', symbol: 'USh', locale: 'en-UG' },
  { code: 'ZAR', name: 'South African Rand', flag: '🇿🇦', symbol: 'R', locale: 'en-ZA' },
];

const fallbackRates: { [key: string]: number } = {
  ETB: 1.0,
  USD: 0.0083,
  EUR: 0.0077,
  GBP: 0.0065,
  AED: 0.0305,
  AUD: 0.0125,
  BRL: 0.046,
  CAD: 0.0114,
  CHF: 0.0074,
  CNY: 0.060,
  EGP: 0.40,
  GHS: 0.12,
  HKD: 0.065,
  IDR: 135.0,
  INR: 0.70,
  JPY: 1.30,
  KES: 1.07,
  KRW: 11.5,
  KWD: 0.0025,
  MXN: 0.15,
  MYR: 0.039,
  NGN: 12.5,
  NOK: 0.088,
  NZD: 0.0135,
  QAR: 0.030,
  RWF: 11.0,
  SAR: 0.031,
  SEK: 0.088,
  SGD: 0.0112,
  THB: 0.30,
  TRY: 0.27,
  UGX: 31.0,
  ZAR: 0.15,
};

const countryToCurrency: { [key: string]: string } = {
  'ET': 'ETB',
  'US': 'USD',
  'GB': 'GBP',
  'CA': 'CAD',
  'AU': 'AUD',
  'AE': 'AED',
  'SA': 'SAR',
  'KE': 'KES',
  'IN': 'INR',
  'JP': 'JPY',
  'DE': 'EUR', 'FR': 'EUR', 'IT': 'EUR', 'ES': 'EUR', 'NL': 'EUR', 'BE': 'EUR', 'GR': 'EUR', 'FI': 'EUR', 'IE': 'EUR', 'PT': 'EUR', 'AT': 'EUR',
  'CH': 'CHF',
  'CN': 'CNY',
  'EG': 'EGP',
  'GH': 'GHS',
  'HK': 'HKD',
  'ID': 'IDR',
  'KR': 'KRW',
  'KW': 'KWD',
  'MX': 'MXN',
  'MY': 'MYR',
  'NG': 'NGN',
  'NO': 'NOK',
  'NZ': 'NZD',
  'QA': 'QAR',
  'RW': 'RWF',
  'SE': 'SEK',
  'SG': 'SGD',
  'TH': 'THB',
  'TR': 'TRY',
  'UG': 'UGX',
  'ZA': 'ZAR',
};

const checkIcon = (
  <svg className="w-5 h-5 text-orange-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
  </svg>
);

const renderFeature = (text: string) => {
  let icon = checkIcon;
  let label = text;
  
  if (text.startsWith('🎁')) {
    icon = <span className="text-base shrink-0 select-none">🎁</span>;
    label = text.replace('🎁', '').trim();
  } else if (text.startsWith('🤖')) {
    icon = <span className="text-base shrink-0 select-none">🤖</span>;
    label = text.replace('🤖', '').trim();
  } else if (text.startsWith('🎨')) {
    icon = <span className="text-base shrink-0 select-none">🎨</span>;
    label = text.replace('🎨', '').trim();
  } else if (text.startsWith('🌍')) {
    icon = <span className="text-base shrink-0 select-none">🌍</span>;
    label = text.replace('🌍', '').trim();
  } else if (text.startsWith('📈')) {
    icon = <span className="text-base shrink-0 select-none">📈</span>;
    label = text.replace('📈', '').trim();
  } else if (text.startsWith('🚀')) {
    icon = <span className="text-base shrink-0 select-none">🚀</span>;
    label = text.replace('🚀', '').trim();
  } else if (text.startsWith('🔒')) {
    icon = <span className="text-base shrink-0 select-none">🔒</span>;
    label = text.replace('🔒', '').trim();
  } else if (text.startsWith('⚡')) {
    icon = <span className="text-base shrink-0 select-none">⚡</span>;
    label = text.replace('⚡', '').trim();
  } else if (text.startsWith('⭐')) {
    icon = <span className="text-base shrink-0 select-none">⭐</span>;
    label = text.replace('⭐', '').trim();
  } else if (text.startsWith('🛠')) {
    icon = <span className="text-base shrink-0 select-none">🛠</span>;
    label = text.replace('🛠', '').trim();
  } else if (text.startsWith('✅')) {
    label = text.replace('✅', '').trim();
  } else if (text.startsWith('✔')) {
    label = text.replace('✔', '').trim();
  }
  
  return (
    <li key={text} className="flex items-start gap-3 text-sm text-white/70">
      {icon}
      <span>{label}</span>
    </li>
  );
};

export function Pricing({ onOpenModal }: { onOpenModal: (packageName: string) => void }) {
  const [selectedCurrency, setSelectedCurrency] = useState<string>(() => {
    return localStorage.getItem('horizon_selected_currency') || 'ETB';
  });
  const [exchangeRates, setExchangeRates] = useState<{ [key: string]: number }>(fallbackRates);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Fetch Exchange Rates
  useEffect(() => {
    const fetchRates = async () => {
      try {
        const cachedStr = localStorage.getItem('horizon_exchange_rates');
        if (cachedStr) {
          const cached = JSON.parse(cachedStr);
          if (Date.now() - cached.timestamp < 3600000) {
            setExchangeRates(cached.rates);
            return;
          }
        }

        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 8000);
        const res = await fetch('https://open.er-api.com/v6/latest/ETB', { signal: controller.signal });
        clearTimeout(timeoutId);

        if (res.ok) {
          const data = await res.json();
          if (data && data.rates) {
            const filteredRates: { [key: string]: number } = {};
            currencies.forEach(c => {
              if (data.rates[c.code] !== undefined) {
                filteredRates[c.code] = data.rates[c.code];
              } else {
                filteredRates[c.code] = fallbackRates[c.code] || 1;
              }
            });
            
            setExchangeRates(filteredRates);
            localStorage.setItem('horizon_exchange_rates', JSON.stringify({
              rates: filteredRates,
              timestamp: Date.now()
            }));
          }
        }
      } catch (err) {
        console.info('Using fallback values for exchange rates.');
        const cachedStr = localStorage.getItem('horizon_exchange_rates');
        if (cachedStr) {
          try {
            const cached = JSON.parse(cachedStr);
            setExchangeRates(cached.rates);
          } catch (_) {}
        }
      }
    };

    fetchRates();
  }, []);

  // Automatic Country & Currency Detection
  useEffect(() => {
    const detectCountry = async () => {
      const hasDetected = localStorage.getItem('horizon_currency_detected');
      const hasExplicitChoice = localStorage.getItem('horizon_selected_currency');
      
      if (hasDetected || hasExplicitChoice) return;

      try {
        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 6000);
        const res = await fetch('https://ipapi.co/json/', { signal: controller.signal });
        clearTimeout(timeoutId);

        if (res.ok) {
          const data = await res.json();
          let detectedCurrency = 'ETB';
          
          if (data && data.currency && currencies.some(c => c.code === data.currency)) {
            detectedCurrency = data.currency;
          } else if (data && data.country_code && countryToCurrency[data.country_code]) {
            detectedCurrency = countryToCurrency[data.country_code];
          }

          setSelectedCurrency(detectedCurrency);
          localStorage.setItem('horizon_selected_currency', detectedCurrency);
        }
      } catch (err) {
        console.info('Defaulting currency to local selection.');
      } finally {
        localStorage.setItem('horizon_currency_detected', 'true');
      }
    };

    detectCountry();
  }, []);

  // Click Outside Dropdown Close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const getConvertedPrice = (baseEtbPrice: number) => {
    const rate = exchangeRates[selectedCurrency] || fallbackRates[selectedCurrency] || 1;
    const converted = baseEtbPrice * rate;
    const currencyObj = currencies.find(c => c.code === selectedCurrency) || currencies[0];
    
    return new Intl.NumberFormat(currencyObj.locale, {
      style: 'currency',
      currency: currencyObj.code,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(converted);
  };

  const currentCurrencyObj = currencies.find(c => c.code === selectedCurrency) || currencies[0];
  const starterFeatures = [
    "✅ Up to 5 Custom Pages",
    "✅ Mobile Responsive Design",
    "✅ Contact Form",
    "✅ WhatsApp Integration",
    "✅ Google Maps Integration",
    "✅ Basic SEO Setup",
    "✅ SSL Security Certificate",
    "✅ Fast Loading Performance",
    "✅ Social Media Links",
    "✅ Domain & Hosting Setup Assistance",
    "✅ 2 Weeks Post-Launch Support"
  ];

  const professionalFeatures = [
    "🎁 FREE .com Domain (1 Year)",
    "✅ Domain Registration & Configuration",
    "✅ Professional Business Email (info@yourbusiness.com)",
    "✅ Up to 10 Pages",
    "✅ Google Analytics Setup",
    "✅ Blog Functionality",
    "✅ Enhanced SEO",
    "✅ Speed Optimization",
    "✅ Premium Animations",
    "✅ 1 Month Support"
  ];

  const businessProFeatures = [
    "🎁 FREE .com Domain (1 Year)",
    "🎁 FREE Business Email Setup",
    "✅ Unlimited Pages",
    "✅ Google Business Profile Setup",
    "✅ Google Search Console Setup",
    "✅ Appointment / Booking System",
    "✅ Premium Custom UI Design",
    "✅ Advanced SEO Optimization",
    "✅ Performance Optimization",
    "✅ Website Training Session",
    "✅ Priority Support",
    "✅ 3 Months Support"
  ];

  const eliteFeatures = [
    "🎁 FREE Premium Domain (1 Year)",
    "🎁 Multiple Business Email Accounts",
    "🎁 Premium Hosting Configuration",
    "🤖 AI Chatbot Integration",
    "🎨 Custom Branding Graphics",
    "🌍 Multilingual Website (Amharic & English)",
    "📈 Advanced Analytics Dashboard",
    "🚀 Conversion Optimization",
    "🔒 Advanced Security Protection",
    "⚡ Highest Performance Optimization",
    "⭐ Priority Support",
    "🛠 6 Months Maintenance"
  ];

  const enterpriseFeatures = [
    "School Management Systems",
    "Hospital Systems",
    "Hotel Booking Platforms",
    "E-commerce",
    "CRM",
    "ERP",
    "SaaS Platforms",
    "AI Solutions",
    "Custom Web Applications"
  ];

  const inclusiveFeatures = [
    "Modern Custom Design",
    "Mobile-Friendly Experience",
    "SSL Security Certificate",
    "Contact Form",
    "WhatsApp Integration",
    "Google Maps",
    "Social Media Integration",
    "Basic SEO Foundation",
    "Fast Loading Performance",
    "Launch Support"
  ];

  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-black/45 backdrop-blur-md border-b border-white/5">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white font-geist" data-aos="fade-up">
            Transparent Pricing
          </h2>
          <p className="mt-4 text-lg text-white/50 font-geist" data-aos="fade-up" data-aos-delay="100">
            Choose the perfect plan to grow your business online. No hidden fees.
          </p>
        </div>

        {/* Every Website Includes Header section */}
        <div className="mb-20 rounded-3xl border border-white/10 bg-black/60 backdrop-blur-md p-8 sm:p-10 relative overflow-hidden" data-aos="fade-up">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-500/30 to-transparent"></div>
          <div className="text-center max-w-xl mx-auto mb-10">
            <h3 className="text-xl sm:text-2xl font-bold text-white font-geist mb-2 flex items-center justify-center gap-2">
              <span className="text-orange-400">⭐</span> Every Website Includes
            </h3>
            <p className="text-sm sm:text-base text-white/60 font-geist">
              No matter which package you choose, you'll receive these essential core features:
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {inclusiveFeatures.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-2.5 bg-white/[0.02] border border-white/5 rounded-2xl p-4 hover:border-orange-500/10 hover:bg-white/[0.04] transition-all duration-300">
                <span className="text-orange-400 bg-orange-500/10 rounded-full p-1 flex items-center justify-center shrink-0">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
                  </svg>
                </span>
                <span className="text-white/80 text-xs sm:text-sm font-geist font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Elegant Global Currency Selector */}
        <div className="flex flex-col items-center justify-center mb-16 relative z-30" data-aos="fade-up" data-aos-delay="150">
          <span className="text-xs font-semibold uppercase tracking-widest text-orange-400 mb-3 flex items-center gap-1.5 font-geist">
            <span>🌍</span> Display Prices In
          </span>
          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-3 bg-black/80 border border-white/10 hover:border-orange-500/30 rounded-full px-5 py-3 text-white text-sm font-medium transition-all duration-300 shadow-xl shadow-orange-500/5 hover:shadow-orange-500/10 cursor-pointer min-w-[280px] justify-between focus:outline-none focus:ring-2 focus:ring-orange-500/20"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-lg leading-none select-none">{currentCurrencyObj.flag}</span>
                <span className="font-geist">{currentCurrencyObj.name} ({currentCurrencyObj.code})</span>
              </div>
              <svg
                className={`w-4 h-4 text-white/50 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180 text-orange-400' : ''}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute left-1/2 -translate-x-1/2 mt-3 w-72 sm:w-80 max-h-80 overflow-y-auto bg-black/95 border border-white/10 rounded-2xl p-1.5 shadow-[0_10px_40px_rgba(249,115,22,0.25)] z-50 backdrop-blur-xl divide-y divide-white/5 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent"
                >
                  <div className="py-1">
                    {currencies.map((currency) => (
                      <button
                        key={currency.code}
                        onClick={() => {
                          setSelectedCurrency(currency.code);
                          localStorage.setItem('horizon_selected_currency', currency.code);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left text-sm transition-all duration-200 cursor-pointer ${
                          selectedCurrency === currency.code
                            ? 'bg-orange-500/15 border border-orange-500/25 text-orange-400 font-semibold'
                            : 'text-white/80 hover:text-white hover:bg-white/5 border border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-lg leading-none select-none">{currency.flag}</span>
                          <div>
                            <span className="font-medium font-geist block">{currency.name}</span>
                            <span className="text-[10px] text-white/40 font-mono block leading-none mt-0.5">{currency.code}</span>
                          </div>
                        </div>
                        {selectedCurrency === currency.code && (
                          <span className="text-orange-500 font-bold text-xs">✓</span>
                        )}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-6">
          
          {/* 1. Starter */}
          <div className="rounded-3xl border border-white/10 bg-black/70 backdrop-blur-md p-8 flex flex-col hover:bg-black/85 transition-all duration-500 hover:-translate-y-1" data-aos="fade-up" data-aos-delay="100">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">🌱</span>
              <h3 className="text-xl font-medium text-white font-geist">Starter</h3>
            </div>
            <p className="text-sm text-white/50 min-h-[40px]">
              Perfect for new businesses
            </p>
            <div className="my-6 min-h-[76px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedCurrency}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className={`${selectedCurrency === 'ETB' ? 'text-4xl' : 'text-5xl'} font-bold text-white font-geist tracking-tight`}>
                    {getConvertedPrice(10000)}
                  </span>
                  {selectedCurrency !== 'ETB' && (
                    <p className="text-xs text-white/40 mt-1 font-geist">
                      ≈ 10,000 ETB
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              {starterFeatures.map(renderFeature)}
            </ul>
            <button onClick={() => onOpenModal('Starter')} className="block w-full py-3.5 px-4 rounded-full border border-white/10 bg-white/5 text-center text-sm font-medium text-white hover:bg-white/10 transition-colors cursor-pointer">
              Get Started
            </button>
          </div>

          {/* 2. Professional */}
          <div className="rounded-3xl border border-white/10 bg-black/70 backdrop-blur-md p-8 flex flex-col hover:bg-black/85 transition-all duration-500 hover:-translate-y-1" data-aos="fade-up" data-aos-delay="200">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">🚀</span>
              <h3 className="text-xl font-medium text-white font-geist">Professional</h3>
            </div>
            <p className="text-sm text-white/50 min-h-[40px]">
              Everything needed to launch professionally
            </p>
            <div className="my-6 min-h-[76px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedCurrency}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className={`${selectedCurrency === 'ETB' ? 'text-4xl' : 'text-5xl'} font-bold text-white font-geist tracking-tight`}>
                    {getConvertedPrice(18000)}
                  </span>
                  {selectedCurrency !== 'ETB' && (
                    <p className="text-xs text-white/40 mt-1 font-geist">
                      ≈ 18,000 ETB
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mb-4 text-xs font-semibold tracking-wider text-orange-400 uppercase">Everything in Starter PLUS:</div>
            <ul className="space-y-4 mb-8 flex-1">
              {professionalFeatures.map(renderFeature)}
            </ul>
            <button onClick={() => onOpenModal('Professional')} className="block w-full py-3.5 px-4 rounded-full border border-white/10 bg-white/5 text-center text-sm font-medium text-white hover:bg-white/10 transition-colors cursor-pointer">
              Get Started
            </button>
          </div>

          {/* 3. Business Pro */}
          <div className="rounded-3xl border border-orange-500/50 bg-gradient-to-b from-orange-500/20 via-black/80 to-black/85 backdrop-blur-md p-8 flex flex-col relative shadow-[0_0_40px_rgba(249,115,22,0.15)] md:-mt-4 md:mb-4 hover:shadow-[0_0_50px_rgba(249,115,22,0.25)] transition-all duration-500 hover:-translate-y-2 scale-100 lg:scale-105 z-10" data-aos="fade-up" data-aos-delay="300">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange-500 to-orange-400 text-black text-[11px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg shadow-orange-500/30 flex items-center gap-1 whitespace-nowrap">
              <span>⭐</span> MOST POPULAR
            </div>
            <div className="flex items-center gap-2 mb-2 mt-2">
              <span className="text-lg">⭐</span>
              <h3 className="text-2xl font-bold text-white font-geist">Business Pro</h3>
            </div>
            <p className="text-sm text-white/70 min-h-[40px]">
              Everything a growing business needs
            </p>
            <div className="my-6 min-h-[84px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedCurrency}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className={`${selectedCurrency === 'ETB' ? 'text-5xl' : 'text-5xl'} font-bold text-white font-geist tracking-tight`}>
                    {getConvertedPrice(30000)}
                  </span>
                  {selectedCurrency !== 'ETB' && (
                    <p className="text-xs text-white/60 mt-1 font-geist">
                      ≈ 30,000 ETB
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mb-4 text-xs font-semibold tracking-wider text-orange-400 uppercase">Everything in Professional PLUS:</div>
            <ul className="space-y-4 mb-8 flex-1">
              {businessProFeatures.map(renderFeature)}
            </ul>
            <button onClick={() => onOpenModal('Business Pro')} className="block w-full py-4 px-4 rounded-full bg-orange-500 text-center text-sm font-bold text-black hover:bg-orange-400 transition-all shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 cursor-pointer">
              Start Your Project
            </button>
          </div>

          {/* 4. Elite */}
          <div className="rounded-3xl border border-white/10 bg-black/70 backdrop-blur-md p-8 flex flex-col hover:bg-black/85 transition-all duration-500 hover:-translate-y-1 lg:col-start-1 lg:col-end-2 xl:col-auto" data-aos="fade-up" data-aos-delay="400">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">👑</span>
              <h3 className="text-xl font-medium text-white font-geist">Elite</h3>
            </div>
            <p className="text-sm text-white/50 min-h-[40px]">
              The Complete Digital Business Solution
            </p>
            <div className="my-6 min-h-[76px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedCurrency}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className={`${selectedCurrency === 'ETB' ? 'text-4xl' : 'text-5xl'} font-bold text-white font-geist tracking-tight`}>
                    {getConvertedPrice(50000)}
                  </span>
                  {selectedCurrency !== 'ETB' && (
                    <p className="text-xs text-white/40 mt-1 font-geist">
                      ≈ 50,000 ETB
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mb-4 text-xs font-semibold tracking-wider text-orange-400 uppercase">Everything in Business Pro PLUS:</div>
            <ul className="space-y-4 mb-8 flex-1">
              {eliteFeatures.map(renderFeature)}
            </ul>
            <button onClick={() => onOpenModal('Elite')} className="block w-full py-3.5 px-4 rounded-full border border-white/10 bg-white/5 text-center text-sm font-medium text-white hover:bg-white/10 transition-colors cursor-pointer">
              Build My Brand
            </button>
          </div>

          {/* 5. Enterprise */}
          <div className="rounded-3xl border border-white/10 bg-black/70 backdrop-blur-md p-8 flex flex-col hover:bg-black/85 transition-all duration-500 hover:-translate-y-1 lg:col-start-2 lg:col-end-3 xl:col-auto" data-aos="fade-up" data-aos-delay="500">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">🏢</span>
              <h3 className="text-xl font-medium text-white font-geist">Enterprise</h3>
            </div>
            <p className="text-sm text-white/50 min-h-[40px]">
              Perfect for school systems, booking sites, apps & more
            </p>
            <div className="my-6 min-h-[76px] flex flex-col justify-center">
              <span className="text-4xl font-bold text-white font-geist tracking-tight">Custom Quote</span>
            </div>
            <div className="mb-4 text-xs font-semibold tracking-wider text-orange-400 uppercase">Perfect for:</div>
            <ul className="space-y-4 mb-8 flex-1">
              {enterpriseFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-3 text-sm text-white/70">
                  <span className="text-orange-400 bg-orange-500/10 rounded-full p-1 flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <button onClick={() => onOpenModal('Enterprise')} className="block w-full py-3.5 px-4 rounded-full border border-white/10 bg-white/5 text-center text-sm font-medium text-white hover:bg-white/10 transition-colors cursor-pointer">
              Request a Quote
            </button>
          </div>

        </div>

        {/* Currency Conversions Note */}
        <div className="text-center mb-16 text-xs text-white/40 font-geist flex items-center justify-center gap-1.5" data-aos="fade-up" data-aos-delay="200">
          <span>ℹ️</span>
          <span>Prices are converted using the latest exchange rates and are approximate. Final billing is in Ethiopian Birr (ETB).</span>
        </div>

        {/* Trust Section */}
        <div className="mt-20 pt-10 border-t border-white/10" data-aos="fade-up">
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-sm text-white/60">
            <div className="flex items-center gap-2">
              <span className="text-orange-500 bg-orange-500/10 rounded-full p-1"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path></svg></span>
              No Hidden Fees
            </div>
            <div className="flex items-center gap-2">
              <span className="text-orange-500 bg-orange-500/10 rounded-full p-1"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path></svg></span>
              Transparent Pricing
            </div>
            <div className="flex items-center gap-2">
              <span className="text-orange-500 bg-orange-500/10 rounded-full p-1"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path></svg></span>
              Fast Delivery
            </div>
            <div className="flex items-center gap-2">
              <span className="text-orange-500 bg-orange-500/10 rounded-full p-1"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path></svg></span>
              Mobile Optimized
            </div>
            <div className="flex items-center gap-2">
              <span className="text-orange-500 bg-orange-500/10 rounded-full p-1"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path></svg></span>
              SEO Ready
            </div>
            <div className="flex items-center gap-2">
              <span className="text-orange-500 bg-orange-500/10 rounded-full p-1"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path></svg></span>
              Ongoing Support
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mt-24 overflow-x-auto pb-4" data-aos="fade-up">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-medium text-white font-geist">Compare Packages</h3>
            <p className="text-white/50 mt-2">See exactly what's included in every tier.</p>
          </div>
          <div className="min-w-[800px] border border-white/10 rounded-2xl bg-black/90 backdrop-blur-md overflow-hidden">
            <table className="w-full text-left text-sm text-white/70">
              <thead className="bg-white/5 border-b border-white/10 text-white font-medium">
                <tr>
                  <th className="p-5 w-1/4">Feature</th>
                  <th className="p-5 text-center">Starter</th>
                  <th className="p-5 text-center">Professional</th>
                  <th className="p-5 text-center text-orange-400 bg-orange-500/5 relative">
                    <div className="absolute top-0 left-0 w-full h-1 bg-orange-500"></div>
                    Business Pro
                  </th>
                  <th className="p-5 text-center">Elite</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-5 font-medium text-white/90">Pages Included</td>
                  <td className="p-5 text-center">Up to 5</td>
                  <td className="p-5 text-center">Up to 10</td>
                  <td className="p-5 text-center bg-orange-500/5 font-semibold text-white">Unlimited</td>
                  <td className="p-5 text-center">Unlimited</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-5 font-medium text-white/90">Mobile Responsiveness</td>
                  <td className="p-5 text-center">{checkIcon}</td>
                  <td className="p-5 text-center">{checkIcon}</td>
                  <td className="p-5 text-center bg-orange-500/5">{checkIcon}</td>
                  <td className="p-5 text-center">{checkIcon}</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-5 font-medium text-white/90">Custom Premium Design</td>
                  <td className="p-5 text-center text-white/20">—</td>
                  <td className="p-5 text-center text-white/20">—</td>
                  <td className="p-5 text-center bg-orange-500/5">{checkIcon}</td>
                  <td className="p-5 text-center">{checkIcon}</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-5 font-medium text-white/90">SEO Optimization</td>
                  <td className="p-5 text-center">Basic</td>
                  <td className="p-5 text-center">Enhanced</td>
                  <td className="p-5 text-center bg-orange-500/5 font-semibold text-white">Advanced</td>
                  <td className="p-5 text-center">Advanced + Strategy</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-5 font-medium text-white/90">Performance Optimization</td>
                  <td className="p-5 text-center">Fast Loading</td>
                  <td className="p-5 text-center">Speed Optimization</td>
                  <td className="p-5 text-center bg-orange-500/5 font-semibold text-white">90+ Score Guaranteed</td>
                  <td className="p-5 text-center">90+ Score Guaranteed</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-5 font-medium text-white/90">Booking System</td>
                  <td className="p-5 text-center text-white/20">—</td>
                  <td className="p-5 text-center text-white/20">—</td>
                  <td className="p-5 text-center bg-orange-500/5">{checkIcon}</td>
                  <td className="p-5 text-center">{checkIcon}</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-5 font-medium text-white/90">Blog Integration</td>
                  <td className="p-5 text-center text-white/20">—</td>
                  <td className="p-5 text-center">{checkIcon}</td>
                  <td className="p-5 text-center bg-orange-500/5">{checkIcon}</td>
                  <td className="p-5 text-center">{checkIcon}</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-5 font-medium text-white/90">CMS Integration</td>
                  <td className="p-5 text-center text-white/20">—</td>
                  <td className="p-5 text-center text-white/20">—</td>
                  <td className="p-5 text-center bg-orange-500/5 text-white/20">—</td>
                  <td className="p-5 text-center">{checkIcon}</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-5 font-medium text-white/90">Priority Support</td>
                  <td className="p-5 text-center text-white/20">—</td>
                  <td className="p-5 text-center text-white/20">—</td>
                  <td className="p-5 text-center bg-orange-500/5">{checkIcon}</td>
                  <td className="p-5 text-center">{checkIcon}</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-5 font-medium text-white/90">Ongoing Support</td>
                  <td className="p-5 text-center">2 Weeks</td>
                  <td className="p-5 text-center">1 Month</td>
                  <td className="p-5 text-center bg-orange-500/5 font-semibold text-white">3 Months</td>
                  <td className="p-5 text-center">6 Months</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
}
