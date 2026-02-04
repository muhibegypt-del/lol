'use client';

import { useMemo } from 'react';
import { DotData } from '@/lib/calculations';

interface DotGridProps {
    dots: DotData[];
    dotsPerRow?: number;
}

export default function DotGrid({ dots, dotsPerRow = 36 }: DotGridProps) {
    const rows = useMemo(() => {
        const result: DotData[][] = [];
        for (let i = 0; i < dots.length; i += dotsPerRow) {
            result.push(dots.slice(i, i + dotsPerRow));
        }
        return result;
    }, [dots, dotsPerRow]);

    return (
        <div className="w-full overflow-x-auto pb-4">
            <div className="min-w-fit mx-auto">
                {/* Row indicator */}
                <div className="text-center text-gray-500 text-xs mb-3 font-mono">
                    1 row = {dotsPerRow} months = 3 years
                </div>

                {/* Bracket top */}
                <div className="flex justify-center mb-2">
                    <div className="w-[90%] max-w-[600px] h-4 border-t-2 border-l-2 border-r-2 border-gray-600 rounded-t-sm" />
                </div>

                {/* Dot grid */}
                <div className="flex flex-col items-center gap-[3px] md:gap-1">
                    {rows.map((row, rowIndex) => (
                        <div
                            key={rowIndex}
                            className="flex gap-[3px] md:gap-1"
                            style={{
                                animationDelay: `${rowIndex * 30}ms`,
                            }}
                        >
                            {row.map((dot, dotIndex) => (
                                <div
                                    key={`${rowIndex}-${dotIndex}`}
                                    className="w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-300 hover:scale-150 hover:z-10"
                                    style={{
                                        backgroundColor: dot.color,
                                        animationDelay: `${(rowIndex * dotsPerRow + dotIndex) * 2}ms`,
                                    }}
                                    title={`${dot.category}`}
                                />
                            ))}
                            {/* Pad incomplete rows */}
                            {row.length < dotsPerRow && Array.from({ length: dotsPerRow - row.length }).map((_, i) => (
                                <div
                                    key={`empty-${i}`}
                                    className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-gray-800/30"
                                />
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
