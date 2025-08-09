import React, { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Lock, Unlock, Heart, Star, Gift } from 'lucide-react';

const TreasureHunt = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentStep, setCurrentStep] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [showHint, setShowHint] = useState(false);

  const questions = [
    {
      question: "Where did we have our first coffee together?",
      answer: "cafe mocha", // Accept variations
      hint: "Think about that cozy little place with the amazing pastries...",
      successMessage: "Yes! That magical afternoon when 3 hours felt like 3 minutes ☕"
    },
    {
      question: "What's my favorite thing about your smile?",
      answer: "dimples", // Accept variations like "dimple"
      hint: "It's something that appears on your cheeks...",
      successMessage: "Those adorable dimples that make my heart skip every time! 😊"
    },
    {
      question: "Complete this: 'You are my greatest...'",
      answer: "adventure",
      hint: "Think about what we are together - exploring life side by side...",
      successMessage: "Exactly! You are my greatest adventure and my biggest treasure! 💕"
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const currentQuestion = questions[currentStep];
    const normalizedInput = userInput.toLowerCase().trim();
    const normalizedAnswer = currentQuestion.answer.toLowerCase();
    
    if (normalizedInput.includes(normalizedAnswer) || normalizedInput === normalizedAnswer) {
      if (currentStep < questions.length - 1) {
        setCurrentStep(currentStep + 1);
        setUserInput('');
        setShowHint(false);
      } else {
        setCurrentStep(questions.length); // Treasure revealed
      }
    } else {
      setShowHint(true);
    }
  };

  const resetHunt = () => {
    setCurrentStep(0);
    setUserInput('');
    setShowHint(false);
  };

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-slate-800 to-slate-700">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Dancing_Script'] text-5xl md:text-7xl font-bold text-cream mb-4">
            A Treasure Hunt For You
          </h2>
          <p className="text-xl text-rose-200">
            Solve the riddles about our love story to unlock your special surprise...
          </p>
        </motion.div>

        <div className="relative">
          {currentStep < questions.length ? (
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl"
            >
              {/* Progress indicator */}
              <div className="flex justify-center mb-8">
                {questions.map((_, index) => (
                  <motion.div
                    key={index}
                    className={`w-4 h-4 rounded-full mx-2 ${
                      index <= currentStep ? 'bg-rose-400' : 'bg-slate-600'
                    }`}
                    animate={index === currentStep ? { scale: [1, 1.3, 1] } : {}}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                ))}
              </div>

              {/* Lock/Unlock animation */}
              <motion.div
                className="text-center mb-8"
                animate={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {currentStep === 0 ? (
                  <Lock className="w-16 h-16 mx-auto text-rose-400" />
                ) : (
                  <Unlock className="w-16 h-16 mx-auto text-green-400" />
                )}
              </motion.div>

              <div className="text-center space-y-6">
                <h3 className="font-['Dancing_Script'] text-3xl md:text-4xl font-bold text-cream">
                  Question {currentStep + 1} of {questions.length}
                </h3>
                
                <p className="text-xl md:text-2xl text-rose-200 leading-relaxed">
                  {questions[currentStep].question}
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <motion.input
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    className="w-full max-w-md mx-auto block px-6 py-4 bg-slate-800/50 border-2 border-rose-300/30 rounded-full text-cream text-center text-lg placeholder-cream/50 focus:border-rose-400 focus:outline-none focus:ring-4 focus:ring-rose-400/20 transition-all duration-300"
                    placeholder="Type your answer here..."
                    whileFocus={{ scale: 1.02 }}
                    required
                  />
                  
                  <motion.button
                    type="submit"
                    className="px-8 py-4 bg-gradient-to-r from-rose-400 to-pink-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Unlock Next Clue
                  </motion.button>
                </form>

                {showHint && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-yellow-500/10 border border-yellow-400/30 rounded-xl p-4 mx-auto max-w-md"
                  >
                    <p className="text-yellow-300 text-sm">
                      💡 Hint: {questions[currentStep].hint}
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ) : (
            /* Treasure revealed */
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, type: "spring" }}
              className="text-center space-y-8"
            >
              {/* Treasure chest animation */}
              <motion.div
                animate={{ rotateY: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="inline-block"
              >
                <Gift className="w-24 h-24 text-yellow-400" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="bg-gradient-to-br from-yellow-400/20 to-rose-400/20 backdrop-blur-md rounded-3xl p-12 border-2 border-yellow-400/50 shadow-2xl max-w-3xl mx-auto"
              >
                <h3 className="font-['Dancing_Script'] text-4xl md:text-6xl font-bold text-cream mb-6">
                  🎉 Treasure Unlocked! 🎉
                </h3>
                
                <motion.div
                  className="space-y-6 text-lg md:text-xl text-cream leading-relaxed"
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <p className="text-2xl md:text-3xl font-semibold text-rose-300">
                    "You are my greatest adventure and my biggest treasure."
                  </p>
                  
                  <p>
                    Every day with you is like discovering a new treasure. You've unlocked not just this game, 
                    but my heart in ways I never knew were possible. Your love is the most precious gift I've ever received.
                  </p>
                  
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-4xl"
                  >
                    💖✨💕
                  </motion.div>
                </motion.div>

                <motion.button
                  onClick={resetHunt}
                  className="mt-8 px-6 py-3 bg-slate-600 hover:bg-slate-500 text-cream rounded-full transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Play Again
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TreasureHunt;