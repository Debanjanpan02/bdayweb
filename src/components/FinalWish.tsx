import React, { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Heart, Sparkles, PartyPopper } from 'lucide-react';

const FinalWish = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [showConfetti, setShowConfetti] = useState(false);

  const createConfetti = () => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 4000);
  };

  const confettiColors = ['#B76E79', '#FADCD9', '#FFF0E5', '#F59E0B', '#EC4899', '#10B981'];

  return (
    <section ref={ref} className="relative py-20 bg-gradient-to-t from-slate-900 to-slate-800 overflow-hidden">
      {/* Confetti animation */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(100)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 rounded-full"
              style={{
                backgroundColor: confettiColors[Math.floor(Math.random() * confettiColors.length)],
                left: `${Math.random() * 100}%`,
                top: '-10px',
              }}
              initial={{ y: -10, rotate: 0, opacity: 1 }}
              animate={{
                y: window.innerHeight + 100,
                rotate: Math.random() * 720,
                opacity: [1, 1, 0],
                x: (Math.random() - 0.5) * 400,
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                ease: "linear",
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      )}

      <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          {/* Floating hearts */}
          <div className="relative">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-rose-300"
                animate={{
                  y: [0, -30, 0],
                  x: [0, Math.sin(i) * 20, 0],
                  rotate: [0, 180, 360],
                  scale: [0.8, 1.2, 0.8],
                }}
                transition={{
                  duration: 4 + i * 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.2,
                }}
                style={{
                  left: `${10 + (i * 7)}%`,
                  top: `${Math.random() * 200}px`,
                }}
              >
                <Heart className="w-4 h-4 fill-current opacity-60" />
              </motion.div>
            ))}

            <motion.h2
              className="font-['Dancing_Script'] text-6xl md:text-8xl lg:text-9xl font-bold text-cream mb-8 relative z-10"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
              transition={{ duration: 1.2, type: "spring" }}
            >
              I Love You
            </motion.h2>
          </div>

          <motion.p
            className="text-2xl md:text-4xl text-rose-200 font-medium leading-relaxed max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            More than words can say, more than stars in the sky, more than all the moments we've shared and all the adventures yet to come.
          </motion.p>

          {/* Birthday wishes */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl max-w-4xl mx-auto"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="inline-block mb-6"
            >
              <Sparkles className="w-12 h-12 text-yellow-400" />
            </motion.div>
            
            <h3 className="font-['Dancing_Script'] text-4xl md:text-5xl font-bold text-cream mb-6">
              My Birthday Wish For You
            </h3>
            
            <div className="space-y-4 text-lg md:text-xl text-cream/90 leading-relaxed">
              <p>
                May this new year of your life be filled with endless laughter, boundless adventures, and dreams that come true in the most beautiful ways.
              </p>
              <p>
                May you always remember how incredibly loved you are, how your smile can light up the darkest days, and how your heart makes this world a better place.
              </p>
              <p className="text-rose-300 font-semibold">
                And may we continue to write the most beautiful love story together, one precious moment at a time. ✨
              </p>
            </div>
          </motion.div>

          {/* Celebration button */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="space-y-6"
          >
            <motion.button
              onClick={createConfetti}
              className="group relative px-12 py-6 bg-gradient-to-r from-rose-400 via-pink-500 to-rose-400 text-white text-xl md:text-2xl font-bold rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-rose-400/50"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(183, 110, 121, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              animate={{ 
                boxShadow: [
                  "0 10px 30px rgba(183, 110, 121, 0.3)",
                  "0 15px 40px rgba(183, 110, 121, 0.5)",
                  "0 10px 30px rgba(183, 110, 121, 0.3)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <motion.span
                className="flex items-center justify-center space-x-3"
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <PartyPopper className="w-6 h-6" />
                <span>Ready to Celebrate?</span>
                <PartyPopper className="w-6 h-6 scale-x-[-1]" />
              </motion.span>
              
              {/* Button glow effect */}
              <motion.div
                className="absolute inset-0 rounded-full bg-white/20"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0, 1.5, 0], opacity: [0, 0.5, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
              />
            </motion.button>

            <motion.p
              className="text-rose-200 text-lg"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Click to start the birthday celebration! 🎉
            </motion.p>
          </motion.div>

          {/* Final message */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 1.8, duration: 1 }}
            className="pt-16 border-t border-white/20"
          >
            <p className="font-['Dancing_Script'] text-2xl md:text-3xl text-cream mb-4">
              Happy 22nd Birthday, My Beautiful Srimita! 🎂
            </p>
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-4xl"
            >
              💕✨🎉✨💕
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Background gradient animation */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          background: [
            "radial-gradient(circle at 20% 80%, rgba(183, 110, 121, 0.3) 0%, transparent 50%)",
            "radial-gradient(circle at 80% 20%, rgba(250, 220, 217, 0.3) 0%, transparent 50%)",
            "radial-gradient(circle at 40% 40%, rgba(183, 110, 121, 0.3) 0%, transparent 50%)",
          ]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />
    </section>
  );
};

export default FinalWish;