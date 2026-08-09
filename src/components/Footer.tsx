import { siteConfig } from '../config/site';

export function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-black/75 backdrop-blur-lg pt-20 pb-12 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-orange-500/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="col-span-1 md:col-span-2 lg:col-span-4">
            <a href="#" className="flex items-center gap-2 mb-6 group">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-black font-bold font-geist text-sm shadow-lg shadow-orange-500/20 group-hover:shadow-orange-500/40 transition duration-300">
                M*
              </div>
              <span className="font-semibold text-xl tracking-tight text-white font-geist">
                Horizon web
              </span>
            </a>
            <p className="text-white/50 text-sm max-w-sm leading-relaxed mb-8 font-geist">
              We build modern, high-performance websites and digital experiences that help businesses grow online.
            </p>
            <div className="flex flex-wrap gap-3">
              {/* Social Icons */}
              {Object.entries(siteConfig.socials).map(([platform, url]) => {
                 if(!url) return null;
                 return (
                   <a 
                     key={platform} 
                     href={url} 
                     target="_blank" 
                     rel="noopener noreferrer" 
                     className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-orange-500 hover:bg-orange-500/10 transition-all duration-300 group"
                     aria-label={`Visit our ${platform} page`}
                     title={platform.charAt(0).toUpperCase() + platform.slice(1)}
                   >
                     <SocialIcon name={platform} />
                   </a>
                 )
              })}
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="col-span-1 lg:col-span-2 lg:col-start-6">
            <h4 className="text-white font-medium mb-6 font-geist tracking-wide">Quick Links</h4>
            <ul className="space-y-4 text-sm text-white/50 font-geist">
              {[
                { label: 'Home', id: 'home' },
                { label: 'Why a Website?', id: 'why' },
                { label: 'Why Horizon Web', id: 'why-horizon' },
                { label: 'Portfolio', id: 'work' },
                { label: 'Packages', id: 'pricing' },
                { label: 'Contact', id: 'contact' }
              ].map((link) => (
                <li key={link.label}>
                  <a href={`#${link.id}`} className="hover:text-orange-400 transition-colors flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500/0 group-hover:bg-orange-500 transition-colors"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Services */}
          <div className="col-span-1 lg:col-span-2">
            <h4 className="text-white font-medium mb-6 font-geist tracking-wide">Services</h4>
            <ul className="space-y-4 text-sm text-white/50 font-geist">
              {['Website Design', 'Website Development', 'E-Commerce', 'SEO Optimization', 'Website Maintenance'].map((service) => (
                <li key={service}>
                  <a href="#" className="hover:text-orange-400 transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact */}
          <div className="col-span-1 lg:col-span-3">
            <h4 className="text-white font-medium mb-6 font-geist tracking-wide">Contact Information</h4>
            <ul className="space-y-5 text-sm text-white/50 font-geist">
              <li>
                <a href={`tel:${siteConfig.phone}`} className="flex items-start gap-3 hover:text-orange-400 transition-colors group">
                  <svg className="w-5 h-5 mt-0.5 text-white/30 group-hover:text-orange-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  <div>
                    <p className="font-medium text-white/80">Phone</p>
                    <p className="mt-1">{siteConfig.phone}</p>
                  </div>
                </a>
              </li>
              <li>
                <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-orange-400 transition-colors group">
                  <svg className="w-5 h-5 mt-0.5 text-white/30 group-hover:text-orange-400 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M11.436 21.17l-.002-.001a9.314 9.314 0 0 1-4.733-1.282l-.34-.201-3.518.923.94-3.43-.22-.35A9.32 9.32 0 0 1 2.115 11.44c0-5.143 4.183-9.327 9.326-9.327 2.49 0 4.832.97 6.594 2.73 1.761 1.762 2.732 4.103 2.732 6.595 0 5.143-4.183 9.327-9.327 9.327zM11.436 4.02C7.347 4.02 4.02 7.347 4.02 11.436c0 1.31.341 2.587.99 3.712l.107.185-.561 2.046 2.096-.549.18.107A7.37 7.37 0 0 0 11.436 18.84c4.089 0 7.416-3.327 7.416-7.415 0-1.98-.77-3.843-2.17-5.243-1.4-1.4-3.262-2.17-5.243-2.17zm4.015 9.773c-.22-.11-1.303-.643-1.503-.717-.202-.074-.348-.111-.495.111-.147.22-.569.717-.697.864-.129.147-.257.165-.477.055-.22-.11-.93-.343-1.77-1.092-.653-.582-1.094-1.302-1.222-1.523-.129-.22-.014-.339.096-.449.099-.098.22-.256.33-.385.11-.128.147-.22.22-.366.074-.147.037-.275-.018-.385-.055-.11-.495-1.192-.679-1.633-.18-.431-.36-.372-.495-.378-.128-.006-.275-.006-.421-.006-.147 0-.385.055-.587.275-.202.22-.77.753-.77 1.835 0 1.082.788 2.128.898 2.275.11.147 1.55 2.367 3.753 3.321 2.203.954 2.203.642 2.607.605.404-.037 1.303-.532 1.487-1.045.183-.514.183-.954.128-1.046-.055-.092-.202-.147-.422-.256z" /></svg>
                  <div>
                    <p className="font-medium text-white/80">WhatsApp</p>
                    <p className="mt-1">{siteConfig.whatsappNumber}</p>
                  </div>
                </a>
              </li>
              <li>
                <a href={siteConfig.telegram} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-orange-400 transition-colors group">
                  <svg className="w-5 h-5 mt-0.5 text-white/30 group-hover:text-orange-400 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>
                  <div>
                    <p className="font-medium text-white/80">Telegram</p>
                    <p className="mt-1">@Horizon_web</p>
                  </div>
                </a>
              </li>
              <li>
                <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${siteConfig.email}`} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-orange-400 transition-colors group">
                  <svg className="w-5 h-5 mt-0.5 text-white/30 group-hover:text-orange-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  <div>
                    <p className="font-medium text-white/80">Email</p>
                    <p className="mt-1">{siteConfig.email}</p>
                  </div>
                </a>
              </li>
              <li className="flex items-start gap-3 group">
                <svg className="w-5 h-5 mt-0.5 text-white/30 group-hover:text-orange-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                <div>
                  <p className="font-medium text-white/80">Location</p>
                  <p className="mt-1">{siteConfig.location}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40 font-geist">
            © 2026 Horizon Web. All Rights Reserved.
          </p>
          <div className="flex items-center gap-2.5 bg-white/[0.03] border border-white/5 py-2 px-4 rounded-full text-xs font-geist text-white/50 backdrop-blur-sm shadow-inner shadow-white/5 hover:border-orange-500/20 hover:bg-white/[0.05] transition-all duration-300 group">
            <span className="flex h-1.5 w-1.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-orange-500"></span>
            </span>
            <span className="tracking-wide">Developed by:</span>
            <span className="text-orange-400 font-semibold group-hover:text-orange-300 transition-colors duration-300 tracking-wide font-geist">Mihreteab Melese</span>
          </div>
          <div className="flex gap-6 text-xs text-white/40 font-geist">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case 'telegram':
      return <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>;
    case 'whatsapp':
      return <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M11.436 21.17l-.002-.001a9.314 9.314 0 0 1-4.733-1.282l-.34-.201-3.518.923.94-3.43-.22-.35A9.32 9.32 0 0 1 2.115 11.44c0-5.143 4.183-9.327 9.326-9.327 2.49 0 4.832.97 6.594 2.73 1.761 1.762 2.732 4.103 2.732 6.595 0 5.143-4.183 9.327-9.327 9.327zM11.436 4.02C7.347 4.02 4.02 7.347 4.02 11.436c0 1.31.341 2.587.99 3.712l.107.185-.561 2.046 2.096-.549.18.107A7.37 7.37 0 0 0 11.436 18.84c4.089 0 7.416-3.327 7.416-7.415 0-1.98-.77-3.843-2.17-5.243-1.4-1.4-3.262-2.17-5.243-2.17zm4.015 9.773c-.22-.11-1.303-.643-1.503-.717-.202-.074-.348-.111-.495.111-.147.22-.569.717-.697.864-.129.147-.257.165-.477.055-.22-.11-.93-.343-1.77-1.092-.653-.582-1.094-1.302-1.222-1.523-.129-.22-.014-.339.096-.449.099-.098.22-.256.33-.385.11-.128.147-.22.22-.366.074-.147.037-.275-.018-.385-.055-.11-.495-1.192-.679-1.633-.18-.431-.36-.372-.495-.378-.128-.006-.275-.006-.421-.006-.147 0-.385.055-.587.275-.202.22-.77.753-.77 1.835 0 1.082.788 2.128.898 2.275.11.147 1.55 2.367 3.753 3.321 2.203.954 2.203.642 2.607.605.404-.037 1.303-.532 1.487-1.045.183-.514.183-.954.128-1.046-.055-.092-.202-.147-.422-.256z" /></svg>;
    case 'instagram':
      return <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>;
    case 'facebook':
      return <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>;
    case 'linkedin':
      return <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>;
    case 'github':
      return <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>;
    default:
      return null;
  }
}
