import { useState, useEffect } from 'react';

const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'Why Horizon Web', id: 'why-horizon' },
  { label: 'Portfolio', id: 'work' },
  { label: 'Packages', id: 'pricing' },
  { label: 'FAQ', id: 'faq' },
  { label: 'Contact', id: 'contact' },
  { label: 'Why a Website?', id: 'why' }
];

export function Header({ onOpenModal, activePage = 'home', onPageChange }: { onOpenModal: (packageName?: string) => void; activePage?: string; onPageChange?: (page: string) => void }) {
  const [activeItem, setActiveItem] = useState(activePage === 'why' ? 'Why a Website?' : 'Home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (activePage === 'why') {
      setActiveItem('Why a Website?');
    } else {
      setActiveItem('Home');
    }
  }, [activePage]);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);

          if (activePage === 'why') {
            setActiveItem('Why a Website?');
            ticking = false;
            return;
          }

          // Determine active section
          const sections = navItems
            .map(item => document.getElementById(item.id))
            .filter((el): el is HTMLElement => el !== null);

          let currentActiveId = '';
          let maxVisibleScore = -1;
          const viewportHeight = window.innerHeight;
          const scrollY = window.scrollY;

          // Special case for top of page
          if (scrollY < 100) {
            setActiveItem((prev) => prev !== 'Home' ? 'Home' : prev);
            ticking = false;
            return;
          }

          sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            
            // Calculate visible height in viewport
            const visibleTop = Math.max(0, rect.top);
            const visibleBottom = Math.min(viewportHeight, rect.bottom);
            const visibleHeight = Math.max(0, visibleBottom - visibleTop);
            
            // Calculate score: percentage of viewport covered by this section
            let score = visibleHeight / viewportHeight;

            // Add bonus if section passes through the "sweet spot" (top 1/3 of viewport)
            const sweetSpotTop = viewportHeight * 0.2;
            const sweetSpotBottom = viewportHeight * 0.4;
            
            if (rect.top <= sweetSpotBottom && rect.bottom >= sweetSpotTop) {
              score += 2; // Significant bonus for being in focus
            }

            if (score > maxVisibleScore && visibleHeight > 0) {
              maxVisibleScore = score;
              currentActiveId = section.id;
            }
          });

          if (currentActiveId) {
            const matchedItem = navItems.find((item) => item.id === currentActiveId);
            if (matchedItem) {
              setActiveItem((prev) => prev !== matchedItem.label ? matchedItem.label : prev);
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Trigger once on mount
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePage]);

  // Update active item based on click, and close mobile menu
  const handleNavClick = (item: string) => {
    setActiveItem(item);
    setIsMobileMenuOpen(false);
  };

  const handleNavHover = (id: string) => {
    // (Preloading is handled statically by App.tsx for 100% reliable rendering)
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
      <div className={`relative flex items-center justify-between rounded-full bg-black/70 backdrop-blur-xl border border-white/10 px-2 py-2 transition-all duration-300 w-full max-w-5xl ${isScrolled ? 'shadow-[0_8px_30px_rgb(0,0,0,0.5)]' : 'shadow-2xl'}`}>
        
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('Home');
            onPageChange?.('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2 group pl-2"
          aria-label="Horizon Web Development - Return to Home Page"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-black font-bold font-geist tracking-tighter text-sm shadow-lg shadow-orange-500/20 group-hover:shadow-orange-500/40 transition duration-300">
            M*
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 bg-white/5 rounded-full p-1 border border-white/5 mx-auto">
          {navItems.map((item) => {
            const isActive = activeItem === item.label;
            return (
              <a
                key={item.label}
                href={`#${item.id}`}
                onMouseEnter={() => handleNavHover(item.id)}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.label);
                  if (item.id === 'why') {
                    onPageChange?.('why');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  } else {
                    onPageChange?.('home');
                    setTimeout(() => {
                      const element = document.getElementById(item.id);
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }, 50);
                  }
                }}
                className={`px-5 py-2 rounded-full text-sm font-geist transition-all duration-300 relative font-medium ${
                  isActive 
                    ? 'text-white bg-white/[0.05] backdrop-blur-[12px] border border-white/15 shadow-[0_4px_12px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.2),inset_0_-1px_1px_rgba(0,0,0,0.2)]' 
                    : 'text-white/60 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
                aria-label={`Navigate to the ${item.label} section`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Start Project Button & Mobile Toggle */}
        <div className="flex items-center">
          <div className="relative hidden md:block">
            <div className="absolute top-full mt-1.5 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce pointer-events-none">
              <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[6px] border-b-orange-500 -mb-[1px]"></div>
              <div className="bg-orange-500 text-black text-xs font-bold px-2.5 py-1 rounded-md whitespace-nowrap shadow-[0_0_10px_rgba(249,115,22,0.5)]">
                Click here to register
              </div>
            </div>

            <button
              onClick={() => { onOpenModal(); setIsMobileMenuOpen(false); }}
              className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-2 text-sm font-bold text-black hover:bg-orange-400 transition-all duration-300 font-geist shadow-[0_0_20px_rgba(249,115,22,0.5)] hover:shadow-[0_0_25px_rgba(249,115,22,0.7)] hover:-translate-y-0.5"
            >
              Start Project
            </button>
          </div>
          
          <button 
            className="md:hidden ml-2 p-2 text-white/70 hover:text-white transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="absolute top-20 left-4 right-4 bg-[#0a0a0a] border border-white/10 rounded-2xl p-4 shadow-2xl flex flex-col gap-2 md:hidden animate-in slide-in-from-top-4 duration-200">
          {navItems.map((item) => {
            const isActive = activeItem === item.label;
            return (
              <a
                key={item.label}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.label);
                  if (item.id === 'why') {
                    onPageChange?.('why');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  } else {
                    onPageChange?.('home');
                    setTimeout(() => {
                      const element = document.getElementById(item.id);
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }, 50);
                  }
                }}
                className={`px-4 py-3 rounded-xl text-sm font-geist transition-all duration-300 font-medium ${
                  isActive 
                    ? 'text-white bg-white/[0.05] backdrop-blur-[12px] border border-white/15 shadow-[0_4px_12px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.2),inset_0_-1px_1px_rgba(0,0,0,0.2)]' 
                    : 'text-white/60 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
                aria-label={`Navigate to the ${item.label} section`}
              >
                {item.label}
              </a>
            );
          })}
          <button
            onClick={() => { onOpenModal(); setIsMobileMenuOpen(false); }}
            className="mt-2 w-full text-center rounded-xl bg-orange-500 px-4 py-3 text-sm font-bold text-black transition-all duration-300 font-geist shadow-[0_0_15px_rgba(249,115,22,0.4)] hover:bg-orange-400"
          >
            Start Project
          </button>
        </div>
      )}
    </header>
  );
}
