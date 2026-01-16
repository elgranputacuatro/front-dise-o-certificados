import React, { useState, useEffect, useRef, useCallback } from 'react';
import { HSV, hsvToHex, hexToHsv } from '../utils/colorUtils';

interface FigmaPickerProps {
    color: string;
    onChange: (color: string) => void;
}

export function FigmaPicker({ color, onChange }: FigmaPickerProps) {
    const [hsv, setHsv] = useState<HSV>(hexToHsv(color));
    const satValRef = useRef<HTMLDivElement>(null);
    const hueRef = useRef<HTMLDivElement>(null);

    // Sync internal HSV if external color changes
    useEffect(() => {
        const newHsv = hexToHsv(color);
        if (hsvToHex(newHsv) !== hsvToHex(hsv)) {
            setHsv(newHsv);
        }
    }, [color]);

    const updateColor = useCallback((newHsv: HSV) => {
        setHsv(newHsv);
        onChange(hsvToHex(newHsv));
    }, [onChange]);

    const handleSatValMove = useCallback((e: React.MouseEvent | React.TouchEvent | MouseEvent | TouchEvent) => {
        if (!satValRef.current) return;
        const rect = satValRef.current.getBoundingClientRect();
        const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
        const clientY = 'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;

        const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        const y = Math.max(0, Math.min(1, (rect.bottom - clientY) / rect.height));

        updateColor({ ...hsv, s: x * 100, v: y * 100 });
    }, [hsv, updateColor]);

    const handleHueMove = useCallback((e: React.MouseEvent | React.TouchEvent | MouseEvent | TouchEvent) => {
        if (!hueRef.current) return;
        const rect = hueRef.current.getBoundingClientRect();
        const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;

        const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        updateColor({ ...hsv, h: x * 360 });
    }, [hsv, updateColor]);

    const createDragHandler = (moveHandler: (e: MouseEvent | TouchEvent) => void) => {
        return (e: React.MouseEvent | React.TouchEvent) => {
            moveHandler(e.nativeEvent);
            const onMouseMove = (e: MouseEvent) => moveHandler(e);
            const onTouchMove = (e: TouchEvent) => moveHandler(e);
            const onMouseUp = () => {
                window.removeEventListener('mousemove', onMouseMove);
                window.removeEventListener('mouseup', onMouseUp);
                window.removeEventListener('touchmove', onTouchMove);
                window.removeEventListener('touchend', onMouseUp);
            };
            window.addEventListener('mousemove', onMouseMove);
            window.addEventListener('mouseup', onMouseUp);
            window.addEventListener('touchmove', onTouchMove);
            window.addEventListener('touchend', onMouseUp);
        };
    };

    const pureHueHex = hsvToHex({ h: hsv.h, s: 100, v: 100 });

    return (
        <div className="flex flex-col gap-4 w-full select-none">
            {/* Saturation/Value Area */}
            <div
                ref={satValRef}
                className="relative w-full aspect-square rounded-lg cursor-crosshair overflow-hidden"
                style={{ backgroundColor: pureHueHex }}
                onMouseDown={createDragHandler(handleSatValMove as any)}
                onTouchStart={createDragHandler(handleSatValMove as any)}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-white to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />

                {/* Cursor */}
                <div
                    className="absolute w-4 h-4 border-2 border-white rounded-full shadow-md -translate-x-1/2 translate-y-1/2 pointer-events-none"
                    style={{
                        left: `${hsv.s}%`,
                        bottom: `${hsv.v}%`,
                        backgroundColor: color
                    }}
                />
            </div>

            <div className="flex flex-col gap-3">
                {/* Hue Slider */}
                <div className="flex items-center gap-2">
                    <div
                        ref={hueRef}
                        className="flex-1 h-3 rounded-full relative cursor-pointer"
                        style={{ backgroundImage: 'linear-gradient(to right, #ff0000 0%, #ffff00 17%, #00ff00 33%, #00ffff 50%, #0000ff 67%, #ff00ff 83%, #ff0000 100%)' }}
                        onMouseDown={createDragHandler(handleHueMove as any)}
                        onTouchStart={createDragHandler(handleHueMove as any)}
                    >
                        <div
                            className="absolute w-4 h-4 bg-white border border-gray-200 rounded-full shadow-sm -translate-x-1/2 -top-0.5 pointer-events-none"
                            style={{ left: `${(hsv.h / 360) * 100}%` }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
