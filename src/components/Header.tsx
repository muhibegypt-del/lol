'use client';

import { CalculationResult } from '@/lib/calculations';

interface HeaderProps {
    result: CalculationResult;
    onReset: () => void;
}

export default function Header({ result, onReset }: HeaderProps) {
    return (
        <header className="text-center mb-8 animate-fade-in">
            {/* Reset button */}
            <button
                onClick={onReset}
                className="absolute top-4 left-4 md:top-6 md:left-6 p-2 rounded-lg
          text-gray-500 hover:text-white hover:bg-gray-800/50
          transition-all duration-300"
                aria-label="Change age"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 19l-7-7m0 0l7-7m-7 7h18"
                    />
                </svg>
            </button>

            {/* Main title */}
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                    A {result.currentAge} year old&apos;s
                </span>
                <br />
                <span className="text-gray-200">remaining time in months</span>
            </h1>

            {/* Subtitle */}
            <p className="text-gray-400 text-lg mb-2">
                Assuming 90 year life expectancy
            </p>

            {/* Stats */}
            <div className="flex justify-center gap-6 text-sm text-gray-500">
                <div>
                    <span className="text-2xl font-bold text-white">
                        {result.remainingMonths.toLocaleString()}
                    </span>
                    <span className="ml-1">months</span>
                </div>
                <div className="border-l border-gray-700 pl-6">
                    <span className="text-2xl font-bold text-white">
                        {result.remainingYears}
                    </span>
                    <span className="ml-1">years</span>
                </div>
            </div>
        </header>
    );
}
