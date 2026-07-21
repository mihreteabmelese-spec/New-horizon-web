import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQItem {
  question: string;
  answer: React.ReactNode;
}

export function FAQ({ onOpenModal }: { onOpenModal: () => void }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqData: FAQItem[] = [
    {
      question: "1. Why does my business need a website if I already have Facebook or Instagram?",
      answer: "Social media is great for connecting with customers, but you don't own those platforms. A professional website gives your business credibility, helps customers find you on Google, and gives you complete control over your online presence. Most importantly, it helps people trust your business before they even contact you."
    },
    {
      question: "2. How much does a website cost?",
      answer: "Our pricing depends on the size and features of your project. We offer packages starting from 10,000 ETB, with custom solutions available for larger businesses. You'll always receive transparent pricing with no hidden fees."
    },
    {
      question: "3. How long does it take to build my website?",
      answer: "Most websites are completed within 1 to 3 weeks, depending on the package and project complexity. Larger custom projects may take longer, but we'll provide a clear timeline before we begin."
    },
    {
      question: "4. I don't know anything about websites. Can you help me?",
      answer: "Absolutely. You don't need any technical knowledge. We guide you through every step, from planning and design to launch, using simple language and clear communication."
    },
    {
      question: "5. Will my website work on mobile phones?",
      answer: "Yes. Every website we build is fully responsive, ensuring it looks and works perfectly on phones, tablets, laptops, and desktops."
    },
    {
      question: "6. Can people find my website on Google?",
      answer: "Yes. Every website is built with SEO best practices to help search engines understand your business. While no one can guarantee the #1 ranking, we build a strong foundation to improve your visibility."
    },
    {
      question: "7. What if I want changes after my website is finished?",
      answer: (
        <span>
          We don't disappear after your website goes live.<br />
          Every package includes post-launch support, but the level of support depends on the package you choose. Higher-tier packages include longer support periods, priority assistance, and more guidance to help your website continue performing at its best.
        </span>
      )
    },
    {
      question: "8. Can I update the website myself?",
      answer: "Yes. If your package includes a content management system (CMS), you'll be able to update text, images, and other content yourself. We also provide guidance so you feel confident managing your website."
    },
    {
      question: "9. Do I need to buy a domain and hosting?",
      answer: (
        <span>
          No worries, we will take care of everything for you.<br /><br />
          For our Professional, Business Pro, and Elite packages, we include a <strong>FREE .com domain name</strong> for the first year and handle the complete setup, so you don't have to deal with any technical details.<br /><br />
          If you choose our Starter package, we'll guide you through selecting the right domain and hosting provider and help you get everything up and running.<br /><br />
          Our goal is to make launching your website simple, stress-free, and hassle-free from start to finish.
        </span>
      )
    },
    {
      question: "10. Do you only work with businesses in Ethiopia?",
      answer: "No. We work with businesses, startups, and organizations from anywhere in the world. Whether you're local or international, we're happy to help bring your vision to life."
    },
    {
      question: "11. Why should I choose Horizon Web instead of another agency?",
      answer: "Because we do not just build websites; we build websites that help businesses grow. Every project is designed with performance, user experience, and business goals in mind. We focus on creating websites that build trust, attract customers, and leave a lasting impression."
    },
    {
      question: "12. How do we get started?",
      answer: "Simply click Start Project, tell us about your business, and we'll schedule a consultation to understand your goals. From there, we'll guide you through every step until your website is live."
    },
    {
      question: "13. Can you redesign my existing website?",
      answer: (
        <span>
          Absolutely. If you already have a website that feels outdated, loads slowly, or no longer represents your business, we can give it a complete transformation.<br /><br />
          We'll carefully analyze your current website, identify what's working and what isn't, and redesign it with a modern look, improved performance, better user experience, and mobile responsiveness, all while preserving your brand identity.<br /><br />
          Whether you need a simple refresh or a complete rebuild, we'll create a website that helps your business stand out and grow.
        </span>
      )
    },
    {
      question: "14. Do you build websites in Amharic?",
      answer: (
        <span>
          Yes! We can build your website in Amharic, English, or both.<br /><br />
          Whether your audience is local, international, or a mix of both, we'll create a website that's easy to use and communicates with your customers in the language they understand best.<br /><br />
          For businesses serving both local and international clients, we can also build a multilingual website, allowing visitors to switch seamlessly between Amharic and English.
        </span>
      )
    },
    {
      question: "15. Will I own my website after it's completed?",
      answer: "Yes. Once your project is completed and the final payment is made, the website belongs to you. You'll have full ownership of your website, its content, and your domain name."
    }
  ];

  const selfReflectionQuestions = [
    "Do you want more customers to find your business?",
    "Do you want to look more professional than your competitors?",
    "Do you want customers to trust your business before they call?",
    "Do you want your business to be available 24/7?",
    "Do you want to grow your brand for the future?"
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-28 relative overflow-hidden z-10 bg-black/45 backdrop-blur-md border-b border-white/5">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-orange-500/5 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/10 w-[400px] h-[400px] bg-orange-500/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="mx-auto max-w-4xl px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-1.5 text-xs uppercase tracking-wider font-semibold text-orange-300 mb-6">
            ✨ FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white font-geist">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-xl text-orange-400 font-medium font-geist">
            Everything You Need to Know Before Starting Your Project
          </p>
          <p className="mt-4 text-base text-white/50 leading-relaxed font-geist max-w-2xl mx-auto">
            We're here to make the process simple, transparent, and stress-free. If you do not see your question below, feel free to contact us as we are always happy to help.
          </p>
        </div>

        {/* Accordions Container */}
        <div className="space-y-4 mb-20">
          {faqData.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={idx}
                initial={false}
                className="rounded-2xl border border-white/10 bg-black/65 backdrop-blur-md overflow-hidden hover:bg-black/75 transition-colors duration-300"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full text-left p-6 sm:p-7 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className={`font-geist font-medium text-base sm:text-lg transition-colors duration-300 ${isOpen ? 'text-orange-400' : 'text-white'}`}>
                    {item.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-orange-500/10 border-orange-500/30' : ''}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={isOpen ? "#fb923c" : "currentColor"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                      <path d="m6 9 6 6 6-6"/>
                    </svg>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-7 sm:px-7 sm:pb-8 text-sm sm:text-base text-white/60 leading-relaxed border-t border-white/5 pt-4 font-geist">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Still Not Sure Interactive Board */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-white/15 bg-gradient-to-b from-black/70 to-black/80 backdrop-blur-md p-8 sm:p-12 relative overflow-hidden group shadow-2xl hover:border-orange-500/20 transition-colors duration-500"
        >
          {/* Subtle gold line on top card */}
          <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-orange-500/40 to-transparent"></div>
          {/* Glow */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-orange-500/10 blur-[80px] rounded-full pointer-events-none transition-opacity duration-500 group-hover:opacity-100 opacity-50"></div>

          <h3 className="text-2xl sm:text-3xl font-medium text-white font-geist mb-4 text-center">
            Still Not Sure If Your Business Needs a Website?
          </h3>
          <p className="text-sm sm:text-base text-white/50 text-center font-geist mb-8 max-w-xl mx-auto">
            Ask yourself these simple but crucial questions:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10 max-w-3xl mx-auto">
            {selfReflectionQuestions.map((question, i) => (
              <div key={i} className="flex items-start gap-3 bg-white/[0.02] border border-white/5 rounded-xl p-4 hover:border-orange-500/10 hover:bg-white/[0.04] transition-all duration-300">
                <div className="w-5 h-5 rounded-full bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 mt-0.5 shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3">
                    <path d="M20 6 9 17l-5-5"/>
                  </svg>
                </div>
                <span className="text-white/85 text-sm sm:text-base font-geist font-medium">{question}</span>
              </div>
            ))}
          </div>

          <div className="text-center max-w-2xl mx-auto border-t border-white/5 pt-8">
            <p className="text-base sm:text-lg text-white/90 leading-relaxed font-medium font-geist mb-8">
              If you answered <span className="text-orange-400 font-bold">yes</span> to even one of these questions, a professional website is not just a good idea; it is <span className="text-orange-400 underline decoration-orange-500/40 underline-offset-4">one of the smartest investments</span> you can make.
            </p>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={onOpenModal}
              className="inline-flex items-center gap-2.5 rounded-full bg-orange-500 text-black font-semibold font-geist px-8 py-4 hover:bg-orange-400 transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] cursor-pointer text-sm sm:text-base"
            >
              Start Your Project Today
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14"/>
                <path d="m12 5 7 7-7 7"/>
              </svg>
            </motion.button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
