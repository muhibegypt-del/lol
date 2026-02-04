'use client';

import { useState, useCallback } from 'react';
import AgeInput from '@/components/AgeInput';
import DotGrid from '@/components/DotGrid';
import Legend from '@/components/Legend';
import Header from '@/components/Header';
import { calculateTimeBreakdown, generateDots, CalculationResult, DotData } from '@/lib/calculations';

export default function Home() {
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [dots, setDots] = useState<DotData[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleAgeSubmit = useCallback((age: number) => {
    setIsTransitioning(true);

    // Small delay for smooth transition
    setTimeout(() => {
      const calculation = calculateTimeBreakdown(age);
      setResult(calculation);
      setDots(generateDots(calculation.breakdown));
      setIsTransitioning(false);
    }, 300);
  }, []);

  const handleReset = useCallback(() => {
    setIsTransitioning(true);
    setTimeout(() => {
      setResult(null);
      setDots([]);
      setIsTransitioning(false);
    }, 300);
  }, []);

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white relative overflow-x-hidden">
      {/* Background gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900/10 via-transparent to-blue-900/10 pointer-events-none" />

      {/* Animated background orbs */}
      <div className="fixed top-1/4 left-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl animate-pulse-slow" />
      <div className="fixed bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl animate-pulse-slow delay-1000" />

      {/* Content */}
      <div
        className={`
          relative z-10 min-h-screen flex flex-col items-center justify-center
          px-4 py-8 transition-opacity duration-300
          ${isTransitioning ? 'opacity-0' : 'opacity-100'}
        `}
      >
        {!result ? (
          /* Age Input View */
          <div className="w-full max-w-lg animate-fade-in">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                  Life Time
                </span>
                <br />
                <span className="text-gray-200">Visualizer</span>
              </h1>
              <p className="text-gray-400 text-lg">
                See your remaining time in perspective
              </p>
            </div>

            <AgeInput onSubmit={handleAgeSubmit} />

            <p className="text-center text-gray-600 text-sm mt-8">
              Based on 90 year average life expectancy
            </p>
          </div>
        ) : (
          /* Visualization View */
          <div className="w-full max-w-5xl animate-fade-in">
            <Header result={result} onReset={handleReset} />
            <DotGrid dots={dots} />
            <Legend breakdown={result.breakdown} />

            {/* Footer */}
            <footer className="text-center mt-12 text-gray-600 text-sm">
              <p>Each dot represents one month of your life</p>
              <p className="mt-1">Hover over dots to see categories</p>
            </footer>
          </div>
        )}
      </div>
    </main>
  );
}
