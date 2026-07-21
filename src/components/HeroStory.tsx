import React from 'react';
import { motion } from 'framer-motion';

const Typewriter = ({ text, delay, duration, className }: { text: string, delay: number, duration: number, className?: string }) => {
  const words = text.split(" ");
  const totalChars = text.length;
  let charCount = 0;
  
  return (
    <span className={className}>
      {words.map((word, wordIndex) => {
        const wordChars = word.split("");
        const wordSpan = (
          <span key={wordIndex} className="inline-block whitespace-nowrap">
            {wordChars.map((char, charIndex) => {
              const currentDelay = delay + (charCount / totalChars) * duration;
              charCount++;
              return (
                <motion.span
                  key={charIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.1, delay: currentDelay }}
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
        );
        charCount++; // for the space
        return (
          <React.Fragment key={wordIndex}>
            {wordSpan}
            {wordIndex < words.length - 1 && " "}
          </React.Fragment>
        );
      })}
    </span>
  );
};

export function HeroStory() {
  return (
    <div className="mt-8 mb-12 flex flex-col items-center justify-center min-h-[140px] sm:min-h-[160px] relative">
      
      {/* 1. Imagine... */}
      <motion.div 
        className="absolute w-full max-w-2xl text-center flex flex-col items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 0] }}
        transition={{ duration: 5, delay: 0, times: [0, 0.1, 0.8, 1], ease: "easeInOut" }}
      >
        <p className="text-lg sm:text-xl text-white/80 font-geist mb-2">
          <Typewriter text="Imagine someone looking for your business..." delay={0.5} duration={2.5} />
        </p>
      </motion.div>

      {/* 2. They compare... */}
      <motion.div 
        className="absolute w-full max-w-2xl text-center flex flex-col items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 0] }}
        transition={{ duration: 5, delay: 5, times: [0, 0.1, 0.8, 1], ease: "easeInOut" }}
      >
        <p className="text-lg sm:text-xl text-white/80 font-geist mb-2">
          <Typewriter text="They compare you with your competitor..." delay={5.5} duration={2.5} />
        </p>
      </motion.div>

      {/* 3. Competitor vs You */}
      <motion.div 
        className="absolute w-full max-w-2xl text-center flex flex-col items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 0] }}
        transition={{ duration: 6, delay: 10, times: [0, 0.1, 0.85, 1], ease: "easeInOut" }}
      >
        <p className="text-lg sm:text-xl text-white/80 font-geist mb-2">
          <Typewriter text="Your competitor has a professional website." delay={10.5} duration={1.5} />
        </p>
        <p className="text-lg sm:text-xl text-white/50 font-geist">
          <Typewriter text="You only have a Facebook page." delay={12.5} duration={1.5} />
        </p>
      </motion.div>

      {/* 4. Who do you trust? */}
      <motion.div 
        className="absolute w-full max-w-2xl text-center flex flex-col items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 0] }}
        transition={{ duration: 4, delay: 16, times: [0, 0.1, 0.8, 1], ease: "easeInOut" }}
      >
        <p className="text-xl sm:text-2xl text-white font-medium font-geist">
          <Typewriter text="Who do you think they'll trust?" delay={16.5} duration={1.5} />
        </p>
      </motion.div>

      {/* 5. Most people never choose... */}
      <motion.div 
        className="absolute w-full max-w-2xl text-center flex flex-col items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 0] }}
        transition={{ duration: 7, delay: 20, times: [0, 0.1, 0.85, 1], ease: "easeInOut" }}
      >
        <p className="text-lg sm:text-xl text-white/80 font-geist mb-2">
          <Typewriter text="Most people never choose the better business." delay={20.5} duration={2} />
        </p>
        <div className="text-lg sm:text-xl text-white/80 font-geist">
          <Typewriter text="They choose the business that " delay={23.0} duration={1} />
          
          <motion.span 
            className="font-medium text-orange-400 inline-block drop-shadow-[0_0_8px_rgba(249,115,22,0.6)]"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: [1, 1.1, 1] }}
            transition={{ duration: 1, delay: 24.0 }}
          >
            LOOKS
          </motion.span>
          
          <Typewriter text=" more trustworthy." delay={25.0} duration={1} />
        </div>
      </motion.div>

      {/* 6. That's why we build... */}
      <motion.div 
        className="absolute w-full max-w-2xl text-center flex flex-col items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 0] }}
        transition={{ duration: 6, delay: 27, times: [0, 0.1, 0.85, 1], ease: "easeInOut" }}
      >
        <p className="text-xl sm:text-2xl text-white/90 font-geist">
          <Typewriter text="That's why we build websites that earn trust before you even say hello." delay={27.5} duration={3} />
        </p>
      </motion.div>

      {/* 7. Final statement */}
      <motion.div 
        className="absolute w-full max-w-3xl text-center flex flex-col items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 33, ease: "easeInOut" }}
      >
        <p className="text-xl sm:text-3xl text-white font-medium font-geist mb-3 leading-tight tracking-tight">
          <Typewriter text="Your website isn't just another page on the internet." delay={34} duration={3} />
        </p>
        <motion.p 
          className="text-xl sm:text-3xl font-medium font-geist text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-white to-orange-300 drop-shadow-[0_0_15px_rgba(249,115,22,0.3)] leading-tight tracking-tight"
          initial={{ opacity: 0, y: 10, filter: "blur(5px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.5, delay: 38, ease: "easeOut" }}
        >
          It's the first employee your customers meet.
        </motion.p>
      </motion.div>

    </div>
  );
}
