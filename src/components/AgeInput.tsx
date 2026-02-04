'use client';

import { useState, useRef, useEffect } from 'react';

interface AgeInputProps {
    onSubmit: (age: number) => void;
    initialAge?: number;
}

export default function AgeInput({ onSubmit, initialAge }: AgeInputProps) {
    const [age, setAge] = useState(initialAge?.toString() || '');
    const [error, setError] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (value === '' || /^\d+$/.test(value)) {
            setAge(value);
            setError('');
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const ageNum = parseInt(age, 10);

        if (isNaN(ageNum) || ageNum < 1) {
            setError('Please enter a valid age');
            return;
        }

        if (ageNum > 89) {
            setError('Age must be less than 90');
            return;
        }

        onSubmit(ageNum);
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-light text-gray-300 mb-2">
                    Enter your age
                </h2>
                <p className="text-gray-500 text-sm">
                    See how your remaining time will be spent
                </p>
            </div>

            <div className="relative mb-6">
                <div
                    className={`
            absolute inset-0 rounded-2xl transition-all duration-500
            ${isFocused ? 'bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-purple-500/20 blur-xl scale-110' : 'bg-transparent'}
          `}
                />
                <input
                    ref={inputRef}
                    type="text"
                    inputMode="numeric"
                    value={age}
                    onChange={handleChange}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder="18"
                    className={`
            relative w-full text-center text-6xl md:text-8xl font-bold
            bg-gray-900/60 backdrop-blur-sm border-2 rounded-2xl
            py-8 px-4 outline-none transition-all duration-300
            placeholder:text-gray-700
            ${error
                            ? 'border-red-500/50 text-red-400'
                            : isFocused
                                ? 'border-purple-500/50 text-white'
                                : 'border-gray-700/50 text-white'
                        }
          `}
                    aria-label="Your age"
                />
            </div>

            {error && (
                <p className="text-red-400 text-center mb-4 animate-shake">
                    {error}
                </p>
            )}

            <button
                type="submit"
                disabled={!age}
                className={`
          w-full py-4 px-8 rounded-xl font-semibold text-lg
          transition-all duration-300 transform
          ${age
                        ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/25 active:scale-[0.98]'
                        : 'bg-gray-800 text-gray-500 cursor-not-allowed'
                    }
        `}
            >
                Visualize My Time
            </button>
        </form>
    );
}
