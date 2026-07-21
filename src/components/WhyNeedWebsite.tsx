import React from 'react';
import { motion } from 'framer-motion';

export function WhyNeedWebsite({ onBackToHome, onNavigateToPricing }: { onBackToHome?: () => void; onNavigateToPricing?: () => void }) {
  return (
    <section id="why" className="py-32 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-orange-500/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-purple-500/5 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-1/4 w-[700px] h-[700px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        
        {/* Back to Home Button */}
        {onBackToHome && (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-12"
          >
            <button 
              onClick={onBackToHome}
              className="inline-flex items-center gap-2 text-white/60 hover:text-orange-400 font-medium transition duration-300 group text-sm bg-white/5 border border-white/10 px-5 py-2.5 rounded-full backdrop-blur-md hover:border-orange-500/30 shadow-lg hover:shadow-orange-500/10 cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-orange-400">
                <path d="m12 19-7-7 7-7"/>
                <path d="M19 12H5"/>
              </svg>
              Back to Home
            </button>
          </motion.div>
        )}
        
        {/* 1. Hero Section Before Pricing */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto mb-32"
          >
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-orange-400 font-semibold tracking-wide uppercase text-sm mb-4"
          >
            The Digital Advantage
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-white font-geist leading-tight mb-8"
          >
            Your Business Deserves More Than Just a Facebook Page
          </motion.h3>
          <div className="space-y-6 text-white/70 text-lg sm:text-xl leading-relaxed font-geist mx-auto max-w-3xl">
            <motion.p 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xl sm:text-2xl text-white/80"
            >
              If customers can't find a professional website, they'll often choose a competitor who has one.
            </motion.p>
          </div>
        </motion.div>

        {/* 2. Why Every Business Needs a Website */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h4 className="text-2xl sm:text-4xl font-medium text-white font-geist mb-6 leading-snug">
              Your Customers Are Already Searching. <br/><span className="text-white/50">The question is: will they find you or your competitor?</span>
            </h4>
            <div className="space-y-5 text-white/60 text-lg leading-relaxed font-geist">
              <motion.p initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>Think about the last time you wanted to buy a product or hire a service. What did you do first?</motion.p>
              <motion.p initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 }} className="text-orange-400 font-medium text-xl">You searched online.</motion.p>
              <motion.p initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.6 }}>Your customers do exactly the same thing. When they search for your business and only find a Facebook page, or even worse, nothing at all, they begin to question your credibility.</motion.p>
              <motion.p initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.8 }}>A modern website immediately tells customers:</motion.p>
              <ul className="space-y-3 pt-2 text-white/80">
                 <motion.li initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 1.0 }} className="flex items-center gap-3"><span className="text-orange-500">✔</span> This business is real.</motion.li>
                 <motion.li initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 1.1 }} className="flex items-center gap-3"><span className="text-orange-500">✔</span> This business is professional.</motion.li>
                 <motion.li initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 1.2 }} className="flex items-center gap-3"><span className="text-orange-500">✔</span> This business can be trusted.</motion.li>
              </ul>
              <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 1.4 }} className="pt-4 font-medium text-white">Trust is what turns visitors into customers. A website isn't just about being online. It's about making the right first impression before your competitors do.</motion.p>
            </div>
          </motion.div>
          
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
             <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-purple-500/20 rounded-3xl blur-2xl"></div>
             <div className="relative bg-black/80 border border-white/10 rounded-3xl p-8 shadow-2xl backdrop-blur-md overflow-hidden flex flex-col items-center justify-center min-h-[400px]">
                <div className="w-full max-w-md bg-white/5 border border-white/10 rounded-full p-4 flex items-center gap-4 mb-8 shadow-lg">
                  <svg className="w-6 h-6 text-white/40 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                  <div className="h-4 w-48 bg-white/20 rounded"></div>
                </div>
                <div className="w-full max-w-md space-y-4">
                  <div className="bg-orange-500/10 border border-orange-500/30 rounded-2xl p-5 transform scale-105 shadow-[0_0_30px_rgba(249,115,22,0.15)] relative">
                    <div className="absolute -left-3 -top-3 bg-orange-500 text-black text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 shadow-lg shadow-orange-500/30">
                      <span>✨</span> YOUR BUSINESS
                    </div>
                    <div className="h-4 w-32 bg-orange-400 rounded mb-3"></div>
                    <div className="h-3 w-full bg-white/20 rounded mb-2"></div>
                    <div className="h-3 w-5/6 bg-white/20 rounded mb-4"></div>
                    <div className="flex gap-2">
                       <span className="text-orange-400 text-sm">★★★★★</span>
                       <span className="text-white/40 text-sm">Trusted by 100+ clients</span>
                    </div>
                  </div>
                  <div className="bg-white/5 border border-white/5 rounded-2xl p-5 opacity-50">
                    <div className="h-4 w-40 bg-white/20 rounded mb-3"></div>
                    <div className="h-3 w-full bg-white/10 rounded mb-2"></div>
                    <div className="h-3 w-4/5 bg-white/10 rounded"></div>
                  </div>
                </div>
             </div>
          </motion.div>
        </div>

        {/* 3. Stop Thinking of a Website as a Cost */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32 flex-col-reverse lg:flex-row">
          <motion.div 
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
             <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-orange-500/20 rounded-3xl blur-2xl"></div>
             <div className="relative bg-black/80 border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl backdrop-blur-md h-full flex flex-col justify-center text-center">
                <div className="w-20 h-20 bg-orange-500/10 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(249,115,22,0.2)] border border-orange-500/20">
                   <svg className="w-10 h-10 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <h5 className="text-xl text-white font-medium mb-4">Always On. Always Working.</h5>
                <p className="text-white/60 mb-8 text-sm">Whether you're in a meeting, driving, sleeping, or spending time with your family, your website is still representing your business and creating opportunities.</p>
                <div className="grid grid-cols-2 gap-4 text-left">
                   <div className="bg-white/5 rounded-2xl p-5 border border-white/5 transition-all hover:bg-white/10">
                      <div className="text-2xl mb-2">🤝</div>
                      <div className="text-white font-medium text-sm">Builds Trust</div>
                   </div>
                   <div className="bg-white/5 rounded-2xl p-5 border border-white/5 transition-all hover:bg-white/10">
                      <div className="text-2xl mb-2">💬</div>
                      <div className="text-white font-medium text-sm">Answers FAQs</div>
                   </div>
                   <div className="bg-white/5 rounded-2xl p-5 border border-white/5 transition-all hover:bg-white/10">
                      <div className="text-2xl mb-2">📈</div>
                      <div className="text-white font-medium text-sm">Collects Leads</div>
                   </div>
                   <div className="bg-white/5 rounded-2xl p-5 border border-white/5 transition-all hover:bg-white/10">
                      <div className="text-2xl mb-2">🚀</div>
                      <div className="text-white font-medium text-sm">Drives Growth</div>
                   </div>
                </div>
             </div>
          </motion.div>
          <motion.div 
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h4 className="text-orange-400 font-semibold tracking-wide uppercase text-sm mb-3">Your Hardest Working Employee</h4>
            <h5 className="text-3xl sm:text-4xl font-medium text-white font-geist mb-6 leading-snug">
              Stop Thinking of a Website as a Cost. Start Seeing It as an Employee.
            </h5>
            <div className="space-y-4 text-white/60 text-lg leading-relaxed font-geist">
              <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>Most business owners ask, <span className="text-white font-medium">"How much does a website cost?"</span></motion.p>
              <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 }}>The better question is, <span className="text-orange-400 font-medium">"How much business am I losing without one?"</span></motion.p>
              <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.6 }}>Every day, people are searching online for products and services just like yours. If they can't find a professional website, they'll often move on to a competitor who looks more established.</motion.p>
              <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.8 }}>A website does not replace your business; instead, it strengthens it. It introduces your company before you do, answers questions before customers ask, builds trust before the first phone call, and continues working every hour of every day without taking a break.</motion.p>
              <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 1.0 }} className="font-medium text-white/80 pt-2 border-l-2 border-orange-500 pl-4">
                The businesses that invest in their digital presence today are the ones customers remember tomorrow. A professional website isn't a luxury anymore. It's a competitive advantage.
              </motion.p>
            </div>
          </motion.div>
        </div>

        {/* 4. Emotional Section (Comparison) */}
        <motion.div 
          className="mb-32"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
           <div className="text-center max-w-3xl mx-auto mb-16">
              <h4 className="text-3xl sm:text-4xl font-medium text-white font-geist mb-4">What Does It Say About Your Business?</h4>
              <p className="text-white/60 text-lg">Imagine two companies offering the exact same service. Which one would you trust?</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
              {/* Company 1 */}
              <div className="bg-black/80 border border-white/5 rounded-3xl p-8 lg:p-10 relative overflow-hidden group hover:border-white/10 transition-colors">
                 <h5 className="text-xl font-medium text-white/90 font-geist mb-4 flex items-center gap-3">
                   <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/40">1</span>
                   Company One
                 </h5>
                 <p className="text-white/50 mb-8 text-sm">Has only a Facebook page with a few photos.</p>
                 
                 <div className="bg-white/5 rounded-2xl p-6 border border-white/5 opacity-60 grayscale">
                    <div className="flex items-center gap-4 mb-4">
                       <div className="w-12 h-12 bg-white/10 rounded-full"></div>
                       <div>
                          <div className="h-3 w-24 bg-white/20 rounded mb-2"></div>
                          <div className="h-2 w-16 bg-white/10 rounded"></div>
                       </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                       <div className="h-20 bg-white/10 rounded-lg"></div>
                       <div className="h-20 bg-white/10 rounded-lg"></div>
                    </div>
                 </div>
              </div>

              {/* Company 2 */}
              <div className="bg-gradient-to-b from-orange-500/15 via-black/85 to-black/95 backdrop-blur-md border border-orange-500/20 rounded-3xl p-8 lg:p-10 relative overflow-hidden shadow-[0_0_30px_rgba(249,115,22,0.1)] group">
                 <h5 className="text-xl font-medium text-white font-geist mb-4 flex items-center gap-3">
                   <span className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 font-bold">2</span>
                   Company Two
                 </h5>
                 <p className="text-white/70 mb-8 text-sm">Has a fast, modern, professional website that clearly explains its services, showcases its work, displays customer testimonials, and makes contacting the business effortless.</p>
                 
                 <div className="bg-black/90 rounded-2xl p-6 border border-orange-500/20 relative shadow-2xl transform transition-transform group-hover:scale-[1.02]">
                    <div className="absolute -top-3 -right-3 bg-orange-500 text-black text-xs font-bold px-3 py-1.5 rounded-full shadow-lg rotate-12 flex items-center gap-1">
                      <span>✓</span> TRUSTED
                    </div>
                    <div className="flex justify-between items-center mb-4 pb-4 border-b border-white/10">
                       <div className="h-4 w-20 bg-orange-400/80 rounded"></div>
                       <div className="flex gap-2">
                          <div className="h-2 w-8 bg-white/20 rounded"></div>
                          <div className="h-2 w-8 bg-white/20 rounded"></div>
                       </div>
                    </div>
                    <div className="h-6 w-3/4 bg-white/90 rounded mb-3"></div>
                    <div className="h-3 w-full bg-white/40 rounded mb-2"></div>
                    <div className="h-3 w-5/6 bg-white/40 rounded mb-6"></div>
                    <div className="h-8 w-24 bg-orange-500 rounded-full"></div>
                 </div>
              </div>
           </div>

           <div className="text-center mt-12 max-w-2xl mx-auto space-y-4 text-white/70 text-lg">
             <p>Most people choose the second. Not because they're necessarily better. Because they look more <span className="text-white font-medium border-b border-orange-500">trustworthy</span>.</p>
             <p>People buy from businesses they trust. A great website helps you earn that trust before you even speak to your customer.</p>
           </div>
        </motion.div>

        {/* 5. Powerful Statistics Section */}
        <motion.div 
          className="mb-32 border border-white/10 bg-black/80 backdrop-blur-md rounded-3xl p-8 md:p-16 relative overflow-hidden"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
           <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 blur-[80px] rounded-full"></div>
           
           <h4 className="text-3xl font-medium text-white font-geist mb-4 text-center">Did You Know?</h4>
           <p className="text-white/60 text-center mb-12 max-w-2xl mx-auto">
             People form an opinion about your business in less than 5 seconds. Your website is often the first impression customers have of your company.
           </p>

           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              <div className="bg-white/5 border border-white/5 rounded-2xl p-6 flex items-start gap-4 hover:bg-white/10 transition-colors">
                 <span className="text-orange-500 mt-1 shrink-0 text-xl">✔</span>
                 <span className="text-white/80">Build trust instantly</span>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-2xl p-6 flex items-start gap-4 hover:bg-white/10 transition-colors">
                 <span className="text-orange-500 mt-1 shrink-0 text-xl">✔</span>
                 <span className="text-white/80">Reach customers beyond social media</span>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-2xl p-6 flex items-start gap-4 hover:bg-white/10 transition-colors">
                 <span className="text-orange-500 mt-1 shrink-0 text-xl">✔</span>
                 <span className="text-white/80">Increase inquiries</span>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-2xl p-6 flex items-start gap-4 hover:bg-white/10 transition-colors">
                 <span className="text-orange-500 mt-1 shrink-0 text-xl">✔</span>
                 <span className="text-white/80">Showcase your products & services professionally</span>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-2xl p-6 flex items-start gap-4 hover:bg-white/10 transition-colors">
                 <span className="text-orange-500 mt-1 shrink-0 text-xl">✔</span>
                 <span className="text-white/80">Make your business available 24/7</span>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-2xl p-6 flex items-start gap-4 hover:bg-white/10 transition-colors">
                 <span className="text-orange-500 mt-1 shrink-0 text-xl">✔</span>
                 <span className="text-white/80">Stand out from competitors</span>
              </div>
           </div>

           <div className="text-center text-xl text-white font-medium bg-white/5 inline-block px-6 py-3 rounded-full border border-white/10 mx-auto w-fit block shadow-xl">
             If your business isn't online, someone else's is.
           </div>
        </motion.div>

        {/* 6. Final CTA Before Pricing */}
        <motion.div 
          className="bg-gradient-to-br from-orange-500/15 via-black/85 to-black/95 border border-orange-500/20 rounded-3xl p-8 md:p-16 text-center relative overflow-hidden shadow-[0_0_50px_rgba(249,115,22,0.1)]"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
           <div className="absolute inset-0 bg-black/40 backdrop-blur-2xl opacity-50"></div>
           <div className="relative z-10 max-w-4xl mx-auto">
              <h4 className="text-3xl md:text-5xl text-white font-medium font-geist leading-tight mb-8 tracking-tight">
                Don't Let Your Competitors Win Customers That Should Have Been Yours
              </h4>
              <p className="text-lg md:text-xl text-white/70 leading-relaxed mb-6 max-w-2xl mx-auto">
                Every day you wait is another day potential customers choose someone else. Your website is more than a design.
              </p>
              
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                 <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-white/90 text-sm">Your reputation.</span>
                 <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-white/90 text-sm">Your credibility.</span>
                 <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-white/90 text-sm">Your marketing.</span>
                 <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-white/90 text-sm">Your digital storefront.</span>
              </div>

              <p className="text-xl text-orange-400 font-medium mb-12">
                And one of the most valuable investments you can make for the future of your business.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <p className="text-white font-medium text-lg sm:text-xl hidden sm:block">Let's build something that makes your business impossible to ignore.</p>
                <button onClick={() => {
                  if (onNavigateToPricing) {
                    onNavigateToPricing();
                  } else {
                    const pricingSection = document.getElementById('pricing');
                    pricingSection?.scrollIntoView({ behavior: 'smooth' });
                  }
                }} className="inline-flex items-center gap-2 rounded-full bg-orange-500 text-black px-8 py-4 font-bold hover:bg-orange-400 transition-all shadow-[0_0_20px_rgba(249,115,22,0.4)] hover:shadow-[0_0_30px_rgba(249,115,22,0.6)] hover:-translate-y-1 w-full sm:w-auto justify-center cursor-pointer">
                  View Pricing Packages
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7m0 0l-7-7m7 7V3"/></svg>
                </button>
              </div>
           </div>
        </motion.div>

      </div>
    </section>
  );
}
