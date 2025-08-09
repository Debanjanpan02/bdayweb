import React, { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const ReasonsGallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [flippedCards, setFlippedCards] = useState<number[]>([]);

  const reasons = [
    "Your infectious laugh that lights up every room",
    "The way you scrunch your nose when you're thinking",
    "Your incredible kindness to everyone you meet",
    "How you make the simplest moments feel magical",
    "Your passion for life and everything you do",
    "The warmth of your hand in mine",
    "Your beautiful mind and brilliant thoughts",
    "How you dance when you think no one's watching",
    "Your strength in facing any challenge",
    "The way you love with your whole heart",
    "Your adorable sleepy morning voice",
    "How you always know the right thing to say",
    "Your incredible sense of adventure",
    "The way you make me want to be better",
    "Your contagious enthusiasm for new experiences",
    "How you remember the smallest details about people",
    "Your beautiful soul that shines through everything",
    "The way you snuggle closer in your sleep",
    "Your amazing ability to make friends anywhere",
    "How you believe in dreams and make them come true",
    "Your perfect imperfections that make you unique",
    "Simply because you're you, and that's everything"
  ];

  const handleCardClick = (index: number) => {
    setFlippedCards(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-slate-700 to-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Dancing_Script'] text-5xl md:text-7xl font-bold text-cream mb-4">
            22 Reasons I Love You
          </h2>
          <p className="text-xl text-rose-200 max-w-3xl mx-auto">
            One reason for each beautiful year of your life. Click each card to discover why you mean the world to me.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {reasons.map((reason, index) => {
            const isFlipped = flippedCards.includes(index);
            
            return (
              <motion.div
                key={index}
                className="relative h-32 md:h-40 cursor-pointer perspective-1000"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ delay: index * 0.05, duration: 0.6 }}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                onClick={() => handleCardClick(index)}
              >
                <motion.div
                  className="relative w-full h-full preserve-3d"
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.8, type: "spring" }}
                >
                  {/* Front of card */}
                  <div className="absolute inset-0 w-full h-full backface-hidden rounded-xl bg-gradient-to-br from-rose-400 to-pink-500 border-2 border-rose-300 shadow-lg flex items-center justify-center">
                    <div className="text-center">
                      <motion.div
                        className="text-3xl md:text-4xl font-bold text-white mb-2"
                        animate={{ 
                          scale: isFlipped ? 0.8 : [1, 1.1, 1],
                        }}
                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                      >
                        {index + 1}
                      </motion.div>
                      <div className="text-sm text-white/80">Click me!</div>
                    </div>
                  </div>

                  {/* Back of card */}
                  <div className="absolute inset-0 w-full h-full backface-hidden rotateY-180 rounded-xl bg-gradient-to-br from-slate-600 to-slate-700 border-2 border-cream/30 shadow-lg p-4 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-xs md:text-sm text-cream font-medium leading-tight">
                        {reason}
                      </div>
                      <motion.div
                        className="mt-2"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
                      >
                        <span className="text-rose-300">💕</span>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-lg text-rose-200 italic">
            And these are just the beginning... I discover new reasons to love you every single day. ✨
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ReasonsGallery;