"use client";

import * as React from "react";

export interface SliderProps {
  defaultValue?: number[];
  min?: number;
  max?: number;
  step?: number;
  onValueChange?: (v: number[]) => void;
  className?: string;
}

export function Slider({
  defaultValue = [14],
  min = 8,
  max = 32,
  step = 1,
  onValueChange,
  className = "",
}: SliderProps) {
  const [val, setVal] = React.useState(defaultValue[0]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(e.target.value);
    setVal(newValue);
    onValueChange?.([newValue]);
  };

  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={val}
        onChange={handleChange}
        className="w-full accent-primary-600 cursor-pointer"
      />
      <div className="text-xs text-gray-600 text-right">{val}px</div>
    </div>
  );
}

export default Slider;
