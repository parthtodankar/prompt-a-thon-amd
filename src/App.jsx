import React, { useState } from 'react';
import CircularProgressRing from './components/CircularProgressRing';
import NutritionalInsightCard from './components/NutritionalInsightCard';
import CardLayout from './components/CardLayout';
import Button from './components/Button';
import InputFrame from './components/InputFrame';

function App() {
  const [hydration, setHydration] = useState(65);

  return (
    <div className="min-h-screen bg-surface selection:bg-primary-container selection:text-on-primary-container">
      
      {/* Navigation Layer - Glassmorphism */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-panel px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full gem-gradient opacity-90"></div>
          <span className="font-display font-bold text-xl text-on-surface tracking-tight">NutriSmart</span>
        </div>
        <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center overflow-hidden border border-outline-variant/20">
          {/* Avatar Placeholder */}
          <div className="w-full h-full bg-surface-dim"></div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto pt-32 px-8 pb-32">
        
        {/* Asymmetrical Hero Section */}
        <section className="flex flex-col md:flex-row items-start justify-between mb-24 gap-12">
          <div className="pt-8 max-w-xl">
            <span className="text-sm font-body text-primary font-bold tracking-[0.2em] uppercase mb-2 block">
              Daily Summary
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-extrabold text-on-surface leading-[1.1] mb-6">
              Namaste,<br/>Parth.
            </h1>
            <p className="text-lg font-body text-on-surface-variant leading-relaxed mb-8 max-w-md">
              Your metabolic markers look exceptional today. It's a great time to focus on complex carbohydrates and hydration.
            </p>
            <Button>Log a Meal</Button>
          </div>

          <div className="relative">
            {/* The Living Laboratory microscope focus element */}
            <div className="absolute inset-0 bg-primary/5 rounded-[3rem] -z-10 translate-x-8 translate-y-8 blur-3xl"></div>
            <CardLayout className="rounded-[2.5rem] p-12 relative overflow-hidden backdrop-blur-sm bg-surface-container-lowest/80">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
              <div className="flex flex-col items-center">
                <span className="text-xs font-body font-bold text-on-surface-variant tracking-[0.1em] uppercase mb-8 self-start">
                  Hydration Target
                </span>
                <CircularProgressRing size={200} percentage={hydration} strokeWidth={14} />
                <div className="mt-8 flex gap-4 w-full">
                  <Button variant="secondary" className="flex-1 text-sm py-2" onClick={() => setHydration(Math.max(0, hydration - 5))}>
                    -
                  </Button>
                  <Button variant="secondary" className="flex-1 text-sm py-2" onClick={() => setHydration(Math.min(100, hydration + 5))}>
                    + 8oz
                  </Button>
                </div>
              </div>
            </CardLayout>
          </div>
        </section>

        {/* Nutritional Data Layer */}
        <section className="bg-surface-container-low rounded-[3rem] p-8 md:p-16">
          <div className="mb-12">
            <h2 className="text-3xl font-display font-bold text-on-surface">Nutritional Insights</h2>
            <p className="text-on-surface-variant font-body">Analyzed from your recent biometric data.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="flex flex-col gap-6">
              <NutritionalInsightCard 
                insight="Optimize Protein Intake" 
                data="Your post-workout recovery phase indicates a 15% deficit in branch-chain amino acids. Consider adding a small portion of lean poultry or a plant-based shake." 
              />
              <NutritionalInsightCard 
                insight="Micronutrient Balance" 
                data="Vitamin D synthesis rate is currently optimal due to recent sun exposure. No supplements required today." 
                className="opacity-70"
              />
            </div>

            {/* Input Form nested in Surface Container */}
            <CardLayout className="flex flex-col gap-6">
              <div>
                <h3 className="text-xl font-display font-bold text-on-surface mb-1">Quick Log</h3>
                <p className="text-sm font-body text-on-surface-variant">Rapidly add entries without breaking flow.</p>
              </div>
              <div className="flex flex-col gap-4">
                <InputFrame id="food" label="Food Item" placeholder="e.g. Avocado Toast with Egg" />
                <div className="flex gap-4">
                  <InputFrame id="calories" label="Est. Calories" type="number" placeholder="350" className="flex-1" />
                  <InputFrame id="time" label="Time" type="time" className="flex-1" />
                </div>
                <Button className="mt-2 text-sm">Add to Diary</Button>
              </div>
            </CardLayout>
          </div>
        </section>

      </main>
    </div>
  );
}

export default App;
