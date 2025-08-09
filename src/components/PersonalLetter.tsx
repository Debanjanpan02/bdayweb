import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Heart, PenTool } from 'lucide-react';

const PersonalLetter = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  const letterContent = `My Dearest Srimita,

As I sit here writing this letter on the eve of your 22nd birthday, my heart is overflowing with so much love and longing. It breaks me a little to know that I can’t be there beside you, holding your hand, looking into your eyes, and wishing you in person the way I’ve dreamed of. 

More than anything today, I wish I could be by your side—to see that beautiful birthday smile, to hear your laughter fill the room, and to wrap you in the tightest hug as I whisper, "Happy Birthday, my love." 

From the moment you walked into my life, everything changed. You brought light into corners of my world I didn't even know were dark. Your laugh became my favorite song, your smile my daily sunshine, and your love the foundation upon which I've built my dreams.

Watching you grow, chase your dreams, and face life with such grace and determination fills me with endless pride. You tackle every challenge with a strength that amazes me, yet you maintain a gentleness that makes everyone around you feel cherished.

Your kindness touches every life you encounter. The way you remember small details about people, how you always know the right thing to say when someone is hurting, and your ability to find joy in the simplest moments – these are just a few of the countless reasons why loving you feels like the most natural thing in the world.

As you step into this new year of your life, I want you to know that even though I can't be there physically, I am with you in every heartbeat, every thought, every breath. I'm cheering you on from afar, loving you harder with each second that passes, and dreaming of the day we’ll celebrate these moments together.

Happy 22nd Birthday, my beautiful Srimita. I miss you more than words can say, and I love you more than you’ll ever know. Until I can be there with you, hold this letter close—it carries all the love I’m dying to give you in person.

Forever and always,
Your devoted love ❤️`;


  useEffect(() => {
    if (isInView && currentIndex < letterContent.length) {
      const timer = setTimeout(() => {
        setDisplayedText(prev => prev + letterContent[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 30); // Adjust typing speed here
      
      return () => clearTimeout(timer);
    }
  }, [isInView, currentIndex, letterContent]);

  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);
    
    return () => clearInterval(cursorTimer);
  }, []);

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-slate-700 to-slate-600">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-block mb-4"
          >
            <PenTool className="w-12 h-12 text-rose-400" />
          </motion.div>
          <h2 className="font-['Dancing_Script'] text-5xl md:text-7xl font-bold text-cream mb-4">
            A Letter From My Heart
          </h2>
          <p className="text-xl text-rose-200">
            Words written just for you, my love...
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="relative"
        >
          {/* Paper texture background */}
          <div className="bg-gradient-to-br from-cream to-rose-50 rounded-2xl shadow-2xl p-8 md:p-12 border-8 border-white/80 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-4 right-4 text-rose-300 opacity-30">
              <Heart className="w-8 h-8" />
            </div>
            <div className="absolute bottom-4 left-4 text-rose-300 opacity-30">
              <Heart className="w-6 h-6" />
            </div>
            
            {/* Letter content */}
            <div className="relative z-10">
              <motion.div
                className="prose prose-lg max-w-none"
                style={{ 
                  fontFamily: "'Dancing Script', cursive",
                  color: '#2C3E50',
                  lineHeight: '1.8'
                }}
              >
                <div className="text-xl md:text-2xl whitespace-pre-wrap relative">
                  {displayedText}
                  {showCursor && currentIndex < letterContent.length && (
                    <motion.span
                      className="inline-block w-0.5 h-6 bg-slate-800 ml-1"
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    />
                  )}
                </div>
              </motion.div>
            </div>

            {/* Subtle paper lines */}
            <div className="absolute inset-0 opacity-5 pointer-events-none">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="w-full h-0.5 bg-rose-400"
                  style={{ 
                    position: 'absolute',
                    top: `${(i + 1) * 30}px`,
                    left: '60px',
                    right: '20px'
                  }}
                />
              ))}
            </div>
          </div>

          {/* Floating hearts animation */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-rose-300 opacity-60"
                animate={{
                  y: [0, -100, -200],
                  x: [0, Math.sin(i) * 50, Math.cos(i) * 30],
                  rotate: [0, 180, 360],
                  opacity: [0.6, 0.3, 0]
                }}
                transition={{
                  duration: 8,
                  delay: i * 2 + 3,
                  repeat: Infinity,
                  ease: "easeOut"
                }}
                style={{
                  left: `${20 + i * 15}%`,
                  bottom: '-50px'
                }}
              >
                <Heart className="w-6 h-6 fill-current" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PersonalLetter;