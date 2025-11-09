import React from 'react';

interface SliderProps {
  label: string;
  value: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  min?: number;
  max?: number;
  step?: number;
}

const Slider: React.FC<SliderProps> = ({ label, value, onChange, min = 1, max = 10, step = 1 }) => {
  const percentage = ((value - min) / (max - min)) * 100;
  const style = {
    background: `linear-gradient(to right, #03B1ED ${percentage}%, #e2e8f0 ${percentage}%)`
  };
  return (
    <div className="flex items-center space-x-4">
      <label className="w-1/3 text-sm font-medium text-slate-700">{label}</label>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={onChange}
        className="w-2/3 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer slider-thumb"
        style={style}
      />
      <span className="w-8 text-center text-sm font-semibold text-slate-800">{value}</span>
    </div>
  );
};

export default Slider;