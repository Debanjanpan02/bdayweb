import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Calendar, Heart, Coffee, Camera, Plane } from 'lucide-react';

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
      date: "March 15, 2023",
      title: "The Day We Met",
      description: "That magical moment when our eyes first met and everything changed. I knew there was something special about you from the very first smile.",
      icon: Heart,
      imageUrl: "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    },
    {
      id: 2,
      date: "April 2, 2023",
      title: "Our First Coffee",
      description: "Three hours felt like three minutes. We talked about everything and nothing, and I realized I could listen to your voice forever.",
      icon: Coffee,
      imageUrl: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    },
    {
      id: 3,
      date: "May 20, 2023",
      title: "First Adventure Together",
      description: "Our spontaneous trip to the hills. You laughed so freely, and I fell for you even more watching you discover the world with such joy.",
      icon: Plane,
      imageUrl: "https://images.pexels.com/photos/1172207/pexels-photo-1172207.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    },
    {
      id: 4,
      date: "July 14, 2023",
      title: "That Perfect Evening",
      description: "Watching the sunset together, your head on my shoulder. Time stood still, and I knew I wanted to share every sunset with you for the rest of my life.",
      icon: Camera,
      imageUrl: "https://images.pexels.com/photos/556666/pexels-photo-556666.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
    },
    {
      id: 5,
      date: "December 25, 2023",
      title: "Our First Christmas",
      description: "Creating new traditions together. Your excitement over the smallest gifts reminded me that the greatest present was having you in my life.",
      icon: Heart,
      imageUrl: "https://images.pexels.com/photos/1708604/pexels-photo-1708604.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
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
            style={{ height: '100%' }}
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 2, ease: "easeOut" }}
            style={{ transformOrigin: 'top' }}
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