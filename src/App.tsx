import React from 'react';
import '@fontsource/dancing-script/400.css';
import '@fontsource/dancing-script/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import Hero from './components/Hero';
import StoryTimeline from './components/StoryTimeline';
import ReasonsGallery from './components/ReasonsGallery';
import TreasureHunt from './components/TreasureHunt';
import PersonalLetter from './components/PersonalLetter';
import MemoriesCarousel from './components/MemoriesCarousel';
import FinalWish from './components/FinalWish';

function App() {
  return (
    <div className="min-h-screen bg-slate-800 font-['Inter'] text-cream overflow-x-hidden">
      <Hero />
      <StoryTimeline />
      <ReasonsGallery />
      <TreasureHunt />
      <PersonalLetter />
      <MemoriesCarousel />
      <FinalWish />
    </div>
  );
}

export default App;