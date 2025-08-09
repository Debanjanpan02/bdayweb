import React, { useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Camera } from 'lucide-react';

interface Memory {
  id: number;
  imageUrl: string;
  caption: string;
  date: string;
}

const MemoriesCarousel = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const memories: Memory[] = [
    {
      id: 1,
      imageUrl: "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      caption: "Our first adventure together",
      date: "March 2023"
    },
    {
      id: 2,
      imageUrl: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      caption: "Coffee dates and deep conversations",
      date: "April 2023"
    },
    {
      id: 3,
      imageUrl: "https://images.pexels.com/photos/556666/pexels-photo-556666.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      caption: "Sunset moments that took our breath away",
      date: "May 2023"
    },
    {
      id: 4,
      imageUrl: "https://images.pexels.com/photos/1172207/pexels-photo-1172207.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      caption: "Mountain peaks and shared dreams",
      date: "June 2023"
    },
    {
      id: 5,
      imageUrl: "https://images.pexels.com/photos/1708604/pexels-photo-1708604.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      caption: "Cozy evenings and warm embraces",
      date: "July 2023"
    },
    {
      id: 6,
      imageUrl: "https://images.pexels.com/photos/1024614/pexels-photo-1024614.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      caption: "Dancing like nobody's watching",
      date: "August 2023"
    },
    {
      id: 7,
      imageUrl: "https://images.pexels.com/photos/775203/pexels-photo-775203.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      caption: "Beach walks and endless talks",
      date: "September 2023"
    },
    {
      id: 8,
      imageUrl: "https://images.pexels.com/photos/1520760/pexels-photo-1520760.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      caption: "Autumn leaves and new beginnings",
      date: "October 2023"
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % memories.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, memories.length]);

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? memories.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % memories.length);
  };

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
  };

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-slate-600 to-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-block mb-4"
          >
            <Camera className="w-12 h-12 text-rose-400" />
          </motion.div>
          <h2 className="font-['Dancing_Script'] text-5xl md:text-7xl font-bold text-cream mb-4">
            Our Photo Album
          </h2>
          <p className="text-xl text-rose-200 max-w-3xl mx-auto">
            Each picture tells a story, each moment a treasured memory. Here's to all the beautiful moments we've shared...
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Main carousel */}
          <motion.div
            className="relative h-96 md:h-[500px] overflow-hidden rounded-3xl shadow-2xl bg-white p-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                className="relative w-full h-full rounded-2xl overflow-hidden bg-white shadow-inner"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                style={{
                  background: 'linear-gradient(145deg, #f0f0f0, #ffffff)',
                  padding: '16px 16px 60px 16px'
                }}
              >
                {/* Polaroid photo */}
                <div className="w-full h-full relative">
                  <img
                    src={memories[currentIndex].imageUrl}
                    alt={memories[currentIndex].caption}
                    className="w-full h-full object-cover rounded-lg shadow-md"
                  />
                  
                  {/* Photo caption area */}
                  <div className="absolute bottom-0 left-0 right-0 bg-white px-4 py-3 text-center">
                    <motion.div
                      className="font-['Dancing_Script'] text-xl md:text-2xl text-slate-700 font-semibold"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      {memories[currentIndex].caption}
                    </motion.div>
                    <motion.div
                      className="text-sm text-slate-500 mt-1"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      {memories[currentIndex].date}
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation buttons */}
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-black/20 hover:bg-black/40 rounded-full flex items-center justify-center text-white transition-all duration-300 backdrop-blur-sm z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-black/20 hover:bg-black/40 rounded-full flex items-center justify-center text-white transition-all duration-300 backdrop-blur-sm z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>

          {/* Thumbnail navigation */}
          <motion.div
            className="flex justify-center mt-8 space-x-2 overflow-x-auto pb-2"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            {memories.map((memory, index) => (
              <motion.button
                key={memory.id}
                onClick={() => goToSlide(index)}
                className={`flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                  index === currentIndex 
                    ? 'border-rose-400 scale-110 shadow-lg' 
                    : 'border-white/30 hover:border-rose-300'
                }`}
                whileHover={{ scale: index === currentIndex ? 1.1 : 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <img
                  src={memory.imageUrl}
                  alt={memory.caption}
                  className="w-full h-full object-cover"
                />
              </motion.button>
            ))}
          </motion.div>

          {/* Progress indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {memories.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-rose-400' : 'bg-white/30'
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.8 }}
              />
            ))}
          </div>
        </div>

        {/* Auto-play indicator */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="text-rose-200 hover:text-rose-300 transition-colors duration-300 text-sm"
          >
            {isAutoPlaying ? '⏸ Pause slideshow' : '▶ Resume slideshow'}
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default MemoriesCarousel;