import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Calendar, Heart, Coffee, Camera, Plane } from 'lucide-react';
import photo1 from '../photos/1.jpg';
import photo2 from '../photos/2.jpg';
import photo3 from '../photos/3.jpg';
import photo4 from '../photos/4.jpg';

interface TimelineEvent {
  id: number;
  date: string;
  title: string;
  description: string;
  icon: React.ElementType;
  imageUrl: string;
}

const StoryTimeline = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

 const timelineEvents: TimelineEvent[] = [
  {
    id: 1,
    date: "",
    title: "The moment I knew you were the one 💖",
    description: "From the very first smile, my heart whispered, ‘It’s you.’ I didn’t know what forever felt like until I met you.",
    icon: Heart,
    imageUrl: photo1
  },
  {
    id: 2,
    date: "",
    title: "Love brewed over coffee ☕",
    description: "Every shared laugh, every stolen glance across the table—those little moments became the big things. You warm my heart like my favorite cup.",
    icon: Coffee,
    imageUrl: photo2
  },
  {
    id: 3,
    date: "",
    title: "Wings of love took flight ✈️",
    description: "Every journey with you feels like an adventure. No matter the destination, if you're with me, I’m already home.",
    icon: Plane,
    imageUrl: photo3
  },
  {
    id: 4,
    date: "",
    title: "Snapshots of forever 📸",
    description: "Behind every photo lies a memory I never want to forget. With you, every moment is worth capturing—because you are my favorite view.",
    icon: Camera,
    imageUrl: photo4
  }
];


  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-slate-800 to-slate-700">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Dancing_Script'] text-5xl md:text-7xl font-bold text-cream mb-4">
            Our Beautiful Journey
          </h2>
          <p className="text-xl text-rose-200 max-w-3xl mx-auto">
            Every moment with you has been a chapter in our love story. Here are some of my favorite pages...
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <motion.div
            className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-rose-400 to-pink-300 rounded-full"
            style={{ height: '100%', transformOrigin: 'top' }}
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 2, ease: "easeOut" }}
          />

          {/* Timeline events */}
          {timelineEvents.map((event, index) => {
            const isEven = index % 2 === 0;
            
            return (
              <motion.div
                key={event.id}
                className={`relative flex items-center mb-16 ${
                  isEven ? 'flex-row' : 'flex-row-reverse'
                }`}
                initial={{ opacity: 0, x: isEven ? -100 : 100 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? -100 : 100 }}
                transition={{ delay: index * 0.3, duration: 0.8 }}
              >
                {/* Content */}
                <div className={`w-full md:w-5/12 ${isEven ? 'pr-8' : 'pl-8'}`}>
                  <motion.div
                    className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl hover:shadow-2xl transition-shadow duration-300"
                    whileHover={{ scale: 1.02, y: -5 }}
                  >
                    <div className="flex items-center mb-4">
                      <event.icon className="w-6 h-6 text-rose-400 mr-3" />
                      <span className="text-rose-300 font-medium">{event.date}</span>
                    </div>
                    <h3 className="font-['Dancing_Script'] text-2xl md:text-3xl font-bold text-cream mb-3">
                      {event.title}
                    </h3>
                    <p className="text-cream/80 leading-relaxed">
                      {event.description}
                    </p>
                  </motion.div>
                </div>

                {/* Timeline dot */}
                <motion.div
                  className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-rose-400 rounded-full border-4 border-slate-800 z-10"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : { scale: 0 }}
                  transition={{ delay: index * 0.3 + 0.5, duration: 0.3 }}
                />

                {/* Image */}
                <div className={`w-full md:w-5/12 ${isEven ? 'pl-8' : 'pr-8'}`}>
                  <motion.div
                    className="relative overflow-hidden rounded-2xl shadow-xl group"
                    whileHover={{ scale: 1.03 }}
                  >
                    <img
                      src={event.imageUrl}
                      alt={event.title}
                      className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent group-hover:from-black/40 transition-all duration-300" />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StoryTimeline;