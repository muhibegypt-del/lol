// Life time calculation logic
// Assumes 90 year life expectancy

export interface TimeBreakdown {
  category: string;
  months: number;
  color: string;
  emoji: string;
  position: 'left' | 'right';
}

export interface CalculationResult {
  currentAge: number;
  remainingMonths: number;
  remainingYears: number;
  breakdown: TimeBreakdown[];
}

// Activity percentages based on average daily hours
const ACTIVITIES = [
  { category: 'Sleep', hoursPerDay: 8, emoji: '🛏️', color: '#7B9FD4', position: 'left' as const },
  { category: 'Work + School', hoursPerDay: 5.5, emoji: '💼', color: '#B8B8B8', position: 'left' as const },
  { category: 'Cooking/Eating', hoursPerDay: 1.5, emoji: '🍳', color: '#4A5568', position: 'left' as const },
  { category: 'Bathroom/Hygiene', hoursPerDay: 1, emoji: '🚿', color: '#E9D8A6', position: 'left' as const },
  { category: 'Screen Time', hoursPerDay: 4, emoji: '📱', color: '#3B82F6', position: 'left' as const },
  { category: 'Driving', hoursPerDay: 0.5, emoji: '🚗', color: '#F59E0B', position: 'right' as const },
  { category: 'Chores/Errands', hoursPerDay: 1, emoji: '🧹', color: '#10B981', position: 'right' as const },
];

const LIFE_EXPECTANCY = 90;
const HOURS_PER_DAY = 24;

export function calculateTimeBreakdown(currentAge: number): CalculationResult {
  const remainingYears = Math.max(0, LIFE_EXPECTANCY - currentAge);
  const remainingMonths = remainingYears * 12;
  
  // Calculate months for each activity
  let allocatedMonths = 0;
  const breakdown: TimeBreakdown[] = [];
  
  for (const activity of ACTIVITIES) {
    const percentage = activity.hoursPerDay / HOURS_PER_DAY;
    const months = Math.round(remainingMonths * percentage);
    allocatedMonths += months;
    
    breakdown.push({
      category: activity.category,
      months,
      color: activity.color,
      emoji: activity.emoji,
      position: activity.position,
    });
  }
  
  // Free time is the remainder
  const freeTimeMonths = remainingMonths - allocatedMonths;
  breakdown.push({
    category: 'FREE TIME',
    months: freeTimeMonths,
    color: '#8B5CF6', // Purple for free time
    emoji: '🏖️',
    position: 'right' as const,
  });
  
  return {
    currentAge,
    remainingMonths,
    remainingYears,
    breakdown,
  };
}

// Generate dot data for visualization
export interface DotData {
  index: number;
  color: string;
  category: string;
}

export function generateDots(breakdown: TimeBreakdown[]): DotData[] {
  const dots: DotData[] = [];
  let index = 0;
  
  for (const item of breakdown) {
    for (let i = 0; i < item.months; i++) {
      dots.push({
        index: index++,
        color: item.color,
        category: item.category,
      });
    }
  }
  
  return dots;
}
