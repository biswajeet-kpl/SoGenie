
import React, { useState } from 'react';

interface DateRangePickerProps {
  onRangeChange: (days: number) => void;
}

const DateRangePicker: React.FC<DateRangePickerProps> = ({ onRangeChange }) => {
  const [activeRange, setActiveRange] = useState<number>(30);
  const ranges = [7, 30, 90];

  const handleClick = (days: number) => {
    setActiveRange(days);
    onRangeChange(days);
  };

  return (
    <div className="flex items-center space-x-2 p-1 bg-neutral-100 rounded-lg">
      {ranges.map((range) => (
        <button
          key={range}
          onClick={() => handleClick(range)}
          className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
            activeRange === range
              ? 'bg-white text-primary shadow-sm'
              : 'text-neutral-600 hover:bg-neutral-200'
          }`}
        >
          Last {range} days
        </button>
      ))}
    </div>
  );
};

export default DateRangePicker;
