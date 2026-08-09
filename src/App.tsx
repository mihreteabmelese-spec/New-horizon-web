import { useEffect, useState, useRef, Suspense } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HeroStory } from './components/HeroStory';
import PremiumAmbientVisuals from './components/PremiumAmbientVisuals';
import { lazy } from 'react';
import { Diamond, TrendingUp, Handshake, Bot, Sparkles } from 'lucide-react';

const ProjectModal = lazy(() => import('./components/ProjectModal').then(module => ({ default: module.ProjectModal })));
const Pricing = lazy(() => import('./components/Pricing').then(module => ({ default: module.Pricing })));
const WhyNeedWebsite = lazy(() => import('./components/WhyNeedWebsite').then(module => ({ default: module.WhyNeedWebsite })));
const FAQ = lazy(() => import('./components/FAQ').then(module => ({ default: module.FAQ })));
const DeveloperPortfolio = lazy(() => import('./components/DeveloperPortfolio'));
const AIChatAgent = lazy(() => import('./components/AIChatAgent'));

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<string>('Starter');
  const [activePage, setActivePage] = useState<'home' | 'why'>('home');

  const handleOpenModal = (pkgName: string = 'Starter') => {
    setSelectedPackage(pkgName);
    setIsModalOpen(true);
  };

  const handleNavigateToPricing = () => {
    setActivePage('home');
    setTimeout(() => {
      const pricingSection = document.getElementById('pricing');
      if (pricingSection) {
        pricingSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleNavigateToPortfolio = () => {
    setActivePage('home');
    setTimeout(() => {
      const workSection = document.getElementById('work');
      if (workSection) {
        workSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  useEffect(() => {
    // 1. Initialize AOS animation library
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic',
      // Disable AOS scroll animations entirely on mobile screens to guarantee ultra-smooth buttery scrolling and faster layout paint times
      disable: typeof window !== 'undefined' && window.innerWidth < 768,
    });

    if (typeof window === 'undefined') return;

    // 2. Dynamically Inject Preconnects and DNS-Prefetches to optimize DNS/TCP handshakes
    const preconnectOrigins = [
      'https://fonts.googleapis.com',
      'https://fonts.gstatic.com'
    ];
    preconnectOrigins.forEach((origin) => {
      if (!document.querySelector(`link[href="${origin}"]`)) {
        const link = document.createElement('link');
        link.rel = 'preconnect';
        link.href = origin;
        link.crossOrigin = 'anonymous';
        document.head.appendChild(link);
      }
    });

    // 3. (Dynamic preloading removed as all main sections are statically imported for 100% render reliability)
  }, [activePage]);

  return (
    <div className="min-h-screen text-white relative">
      <PremiumAmbientVisuals />
      <Suspense fallback={null}><ProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} initialPackage={selectedPackage} /></Suspense>
      
      {/* Fixed continuous futuristic background across the entire viewport */}
      <div className="fixed inset-0 -z-10 bg-black overflow-hidden">
        {/* Soft orange radial glow near the top center that fades naturally into black */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[650px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-500/20 via-orange-950/10 to-transparent blur-3xl pointer-events-none opacity-100"></div>
        {/* Continuous subtle background grid spanning the entire page */}
        <div className="absolute inset-0 premium-grid pointer-events-none"></div>
      </div>

      <div className="overflow-hidden relative">
        <Header onOpenModal={handleOpenModal} activePage={activePage} onPageChange={setActivePage} />

        {activePage === 'why' ? (
          <Suspense fallback={<div className="min-h-screen" />}><WhyNeedWebsite 
            onBackToHome={() => { setActivePage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
            onNavigateToPricing={handleNavigateToPricing} 
          /></Suspense>
        ) : (
          <>
            <section id="home" className="sm:pt-16 mb-[80px] pt-24 relative z-10 overflow-hidden lg:overflow-visible">
              <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
                <div className="xl:ml-auto xl:mr-auto xl:mt-16 xl:mb-24 text-center max-w-4xl mt-16 mr-auto mb-20 ml-auto relative">
                  <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1 text-[11px] uppercase tracking-wider font-semibold text-orange-300 mb-6">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                      </span>
                      <span className="font-geist">Accepting New Clients</span>
                    </div>
                    <h1 className="sm:text-6xl md:text-7xl text-5xl font-medium tracking-tight font-geist mt-2 text-transparent bg-clip-text bg-gradient-to-b from-white via-white/90 to-white/60 pb-2" data-aos="fade-up">
                      <span className="sr-only">Horizon Web Development: </span>
                      Build the web of
                      <br className="hidden sm:block" />
                      <span className="lg:italic font-medium text-orange-400 font-instrument-serif relative">
                        tomorrow.
                        <svg className="absolute w-full h-3 -bottom-1 left-0 text-orange-500/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                          <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none"></path>
                        </svg>
                      </span>
                    </h1>
                    <HeroStory />
                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-5">
                      <div className="btn-wrapper" data-aos="fade-up" data-aos-delay="200">
                        <button onClick={() => handleOpenModal('Business Pro')} className="btn px-6 py-3.5 focus:outline-none" type="button" aria-label="Start Building">
                          <svg className="btn-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5"></path>
                          </svg>
                          <div className="txt-wrapper">
                            <div className="txt-1 text-sm font-semibold tracking-wide">
                              <span className="btn-letter">S</span>
                              <span className="btn-letter">t</span>
                              <span className="btn-letter">a</span>
                              <span className="btn-letter">r</span>
                              <span className="btn-letter">t</span>
                              <span className="pl-2"></span>
                              <span className="btn-letter">N</span>
                              <span className="btn-letter">o</span>
                              <span className="btn-letter">w</span>
                            </div>
                            <div className="txt-2 text-sm font-semibold tracking-wide">
                              <span className="btn-letter">L</span>
                              <span className="btn-letter">e</span>
                              <span className="btn-letter">t</span>
                              <span className="btn-letter">'</span>
                              <span className="btn-letter">s</span>
                              <span className="pl-2"></span>
                              <span className="btn-letter">G</span>
                              <span className="btn-letter">o</span>
                            </div>
                          </div>
                        </button>
                      </div>
                      <div className="inline-block group text-sm rounded-full relative" data-aos="fade-up" data-aos-delay="300">
                        <button 
                          onClick={() => window.dispatchEvent(new CustomEvent('open-ai-chat'))} 
                          className="group inline-flex min-w-[160px] cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:text-white border border-orange-500/30 bg-orange-500/10 hover:bg-orange-500/20 rounded-full px-5 py-3 relative backdrop-blur-xl items-center justify-center gap-2"
                          type="button"
                          aria-label="Chat with AI Assistant"
                        >
                          <Sparkles className="w-4 h-4 text-orange-400 group-hover:scale-110 transition-transform" />
                          <span className="z-10 text-xs font-semibold rounded-full relative text-white/90 group-hover:text-white transition-colors">
                            Chat with AI Assistant
                          </span>
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-orange-400 transition-transform group-hover:translate-x-1">
                            <path d="M5 12h14"></path>
                            <path d="m12 5 7 7-7 7"></path>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>





        <section id="why-horizon" className="py-24 relative z-10 overflow-hidden bg-black/40 backdrop-blur-md border-b border-white/5">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-medium text-white font-geist mb-4">
                Why should I choose Horizon Web instead of another web development company?
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="relative p-8 rounded-3xl border border-white/10 bg-black/65 backdrop-blur-md overflow-hidden group hover:border-orange-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgb(249,115,22,0.12)]" data-aos="fade-up">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400 mb-6 relative z-10 group-hover:scale-110 group-hover:text-orange-300 transition-all duration-500 group-hover:shadow-[0_0_15px_rgba(249,115,22,0.3)]">
                   <Diamond className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-medium text-white font-geist mb-3 relative z-10 group-hover:text-orange-50 transition-colors duration-300">
                  Premium Custom Design
                </h3>
                <p className="text-sm text-white/60 leading-relaxed relative z-10 group-hover:text-white/80 transition-colors duration-300">
                  Every website is uniquely crafted to match your brand, business goals, and customers. We do not use generic templates, ensuring a custom experience that makes your business stand out from the competition.
                </p>
              </div>
              
              <div className="relative p-8 rounded-3xl border border-white/10 bg-black/65 backdrop-blur-md overflow-hidden group hover:border-orange-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgb(249,115,22,0.12)]" data-aos="fade-up" data-aos-delay="100">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400 mb-6 relative z-10 group-hover:scale-110 group-hover:text-orange-300 transition-all duration-500 group-hover:shadow-[0_0_15px_rgba(249,115,22,0.3)]">
                   <TrendingUp className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-medium text-white font-geist mb-3 relative z-10 group-hover:text-orange-50 transition-colors duration-300">
                  Designed to Convert
                </h3>
                <p className="text-sm text-white/60 leading-relaxed relative z-10 group-hover:text-white/80 transition-colors duration-300">
                  Beautiful design is only the beginning. Every section is strategically built to earn trust, engage visitors, and turn them into loyal customers.
                </p>
              </div>
              
              <div className="relative p-8 rounded-3xl border border-white/10 bg-black/65 backdrop-blur-md overflow-hidden group hover:border-orange-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgb(249,115,22,0.12)]" data-aos="fade-up" data-aos-delay="200">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400 mb-6 relative z-10 group-hover:scale-110 group-hover:text-orange-300 transition-all duration-500 group-hover:shadow-[0_0_15px_rgba(249,115,22,0.3)]">
                   <Handshake className="w-6 h-6" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-medium text-white font-geist mb-3 relative z-10 group-hover:text-orange-50 transition-colors duration-300">
                  Your Success Is Our Priority
                </h3>
                <p className="text-sm text-white/60 leading-relaxed relative z-10 group-hover:text-white/80 transition-colors duration-300">
                  From planning and design to launch and ongoing support, we work with you every step of the way to ensure your website helps your business grow.
                </p>
              </div>
            </div>
          </div>
        </section>

        <Suspense fallback={<div className="min-h-[50vh]" />}><DeveloperPortfolio onOpenModal={handleOpenModal} /></Suspense>

        <Suspense fallback={<div className="min-h-[50vh]" />}><Pricing onOpenModal={handleOpenModal} /></Suspense>

        <Suspense fallback={<div className="min-h-[50vh]" />}><FAQ onOpenModal={() => handleOpenModal('Business Pro')} /></Suspense>

        <section className="py-32 relative overflow-hidden bg-black/55 backdrop-blur-md border-t border-white/5 z-10">
          <div className="absolute inset-0 bg-orange-900/5"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/10 blur-[100px] rounded-full pointer-events-none"></div>

          <div className="mx-auto max-w-4xl px-6 lg:px-8 relative z-10 text-center" data-aos="zoom-in">
            <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-white font-geist">
              Ready to elevate your digital presence?
            </h2>
            <p className="mt-6 text-lg text-white/60 font-geist max-w-2xl mx-auto">
              Join the visionaries who trust Horizon web to build their future. We
              turn complex requirements into elegant, high-performance websites.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button onClick={() => handleOpenModal('Business Pro')} className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-8 py-4 text-sm font-semibold text-black shadow-lg shadow-orange-500/20 hover:bg-orange-400 transition duration-300">
                Start Your Project
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </button>
              <a href="https://t.me/Horizon_web" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-sm font-semibold text-white hover:bg-white/10 transition duration-300">
                Book Consultation
              </a>
            </div>
          </div>
        </section>
          </>
        )}

        <Suspense fallback={null}><AIChatAgent onOpenModal={handleOpenModal} /></Suspense>
        <Footer />
      </div>
    </div>
  );
}
