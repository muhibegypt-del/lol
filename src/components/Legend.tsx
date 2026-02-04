'use client';

import { TimeBreakdown } from '@/lib/calculations';

interface LegendProps {
    breakdown: TimeBreakdown[];
}

export default function Legend({ breakdown }: LegendProps) {
    const leftItems = breakdown.filter(item => item.position === 'left');
    const rightItems = breakdown.filter(item => item.position === 'right');

    return (
        <div className="w-full max-w-4xl mx-auto mt-8 px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                {/* Left column */}
                <div className="flex flex-col gap-3">
                    {leftItems.map((item, index) => (
                        <LegendItem key={item.category} item={item} delay={index * 100} />
                    ))}
                </div>

                {/* Right column */}
                <div className="flex flex-col gap-3">
                    {rightItems.map((item, index) => (
                        <LegendItem
                            key={item.category}
                            item={item}
                            delay={(leftItems.length + index) * 100}
                            align="right"
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

interface LegendItemProps {
    item: TimeBreakdown;
    delay: number;
    align?: 'left' | 'right';
}

function LegendItem({ item, delay, align = 'left' }: LegendItemProps) {
    return (
        <div
            className={`
        flex items-center gap-3 p-3 rounded-xl
        bg-gray-900/40 backdrop-blur-sm border border-gray-800/50
        hover:bg-gray-800/50 transition-all duration-300
        animate-fade-in-up
        ${align === 'right' ? 'md:flex-row-reverse' : ''}
      `}
            style={{
                animationDelay: `${delay}ms`,
                animationFillMode: 'both',
            }}
        >
            {/* Color dot */}
            <div
                className="w-4 h-4 rounded-full flex-shrink-0 shadow-lg"
                style={{
                    backgroundColor: item.color,
                    boxShadow: `0 0 12px ${item.color}40`,
                }}
            />

            {/* Label */}
            <div className={`flex-1 ${align === 'right' ? 'md:text-right' : ''}`}>
                <span className="text-gray-300 font-medium">
                    {item.category}
                </span>
                <span className="ml-2 text-gray-500">
                    {item.emoji}
                </span>
            </div>

            {/* Months */}
            <div className={`text-right ${align === 'right' ? 'md:text-left' : ''}`}>
                <span className="text-white font-bold text-lg">
                    {item.months.toLocaleString()}
                </span>
                <span className="text-gray-500 text-sm ml-1">
                    months
                </span>
            </div>
        </div>
    );
}
