import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { FigmaPicker } from './FigmaPicker';

interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
}

const colorPalettes = {
  brand: [
    '#4B00B4',
    '#7C3AED',
    '#A855F7',
    '#D946EF',
  ],
  professional: [
    '#1F2937',
    '#374151',
    '#4B5563',
    '#6B7280',
  ],
  vibrant: [
    '#FF6B6B',
    '#FF8E72',
    '#FFA85C',
    '#FFD93D',
  ],
  cool: [
    '#0EA5E9',
    '#06B6D4',
    '#10B981',
    '#14B8A6',
  ],
  pastels: [
    '#FCA5A5',
    '#FBCFE8',
    '#DDD6FE',
    '#BFE4FF',
  ],
};

export function ColorPicker({ value, onChange }: ColorPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [customColor, setCustomColor] = useState(value);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const isDropdownClick = dropdownRef.current && dropdownRef.current.contains(event.target as Node);
      const isButtonClick = buttonRef.current && buttonRef.current.contains(event.target as Node);

      if (!isDropdownClick && !isButtonClick) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleColorSelect = (color: string) => {
    onChange(color);
    setCustomColor(color);
  };

  const handleCustomColor = (color: string) => {
    setCustomColor(color);
    onChange(color);
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-3 items-center">
        <div className="relative w-full">
          <button
            ref={buttonRef}
            onClick={() => {
              setIsOpen(!isOpen);
            }}
            className="flex items-center gap-2 px-4 py-2 border border-musa-border rounded-lg hover:border-musa-accent transition-colors bg-white w-full h-12 shadow-sm"
          >
            <div
              className="w-8 h-8 rounded border border-gray-100 shadow-sm"
              style={{ backgroundColor: value }}
            />
            <span className="text-sm text-gray-700 font-mono flex-1 text-left">{value.toUpperCase()}</span>
            <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </button>

          {isOpen && (
            <div
              ref={dropdownRef}
              className="absolute top-full left-0 mt-2 bg-white border border-musa-border rounded-xl shadow-2xl z-[100] p-4 min-w-[320px] max-h-[85vh] overflow-y-auto custom-scrollbar"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-6">
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Color personalizado</p>
                  <div className="space-y-4">
                    <div className="flex gap-3 items-center bg-gray-50 p-2 rounded-lg border border-gray-100">
                      <div
                        className="w-10 h-10 rounded-md border border-gray-200 shadow-sm flex-shrink-0"
                        style={{ backgroundColor: value }}
                      />
                      <input
                        type="text"
                        value={customColor.toUpperCase()}
                        onChange={(e) => {
                          const val = e.target.value;
                          setCustomColor(val);
                          if (/^#[0-9A-F]{6}$/i.test(val)) {
                            handleCustomColor(val);
                          }
                        }}
                        placeholder="#000000"
                        className="flex-1 px-3 py-2 bg-white border border-musa-border rounded-md text-sm font-mono focus:ring-2 focus:ring-musa-primary/20 focus:border-musa-primary outline-none transition-all"
                      />
                    </div>

                    <div className="pt-2">
                      <FigmaPicker
                        color={value}
                        onChange={handleCustomColor}
                      />
                    </div>
                  </div>
                </div>

                {Object.entries(colorPalettes).map(([paletteName, colors]) => (
                  <div key={paletteName} className="border-t border-gray-100 pt-4">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">
                      {paletteName === 'brand' ? 'Musa' : paletteName}
                    </p>
                    <div className="grid grid-cols-4 gap-2">
                      {colors.map((color) => (
                        <button
                          key={color}
                          onClick={() => handleColorSelect(color)}
                          className={`w-full aspect-square rounded-lg border-2 transition-all hover:scale-105 active:scale-95 ${value === color
                            ? 'border-musa-primary ring-2 ring-offset-1 ring-musa-primary shadow-sm'
                            : 'border-gray-100 hover:border-gray-200'
                            }`}
                          style={{ backgroundColor: color }}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
