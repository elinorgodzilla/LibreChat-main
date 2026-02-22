import React, { useState, useEffect } from 'react';

export const ColorPicker = ({
    label,
    value,
    onChange,
    onReset,
}: {
    label: string;
    value?: string;
    onChange: (value: string) => void;
    onReset: () => void;
}) => {
    // Convert space delimited RGB (e.g., "255 255 255") to Hex (e.g., "#ffffff")
    const rgbToHex = (rgbStr?: string) => {
        if (!rgbStr) return '#000000'; // Default if none
        const parts = rgbStr.split(' ');
        if (parts.length !== 3) return '#000000';
        return (
            '#' +
            parts
                .map((x) => {
                    const hex = parseInt(x, 10).toString(16);
                    return hex.length === 1 ? '0' + hex : hex;
                })
                .join('')
        );
    };

    // Convert Hex (e.g., "#ffffff") to space delimited RGB (e.g., "255 255 255")
    const hexToRgb = (hex: string) => {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result
            ? `${parseInt(result[1], 16)} ${parseInt(result[2], 16)} ${parseInt(result[3], 16)}`
            : '0 0 0';
    };

    const [hexColor, setHexColor] = useState(rgbToHex(value));

    // Sync internal state if external value changes
    useEffect(() => {
        setHexColor(rgbToHex(value));
    }, [value]);

    const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newHex = e.target.value;
        setHexColor(newHex);
        onChange(hexToRgb(newHex));
    };

    return (
        <div className="flex items-center justify-between">
            <div>{label}</div>
            <div className="flex items-center gap-2">
                <input
                    type="color"
                    value={hexColor}
                    onChange={handleColorChange}
                    className="h-8 w-12 cursor-pointer rounded-md border border-border-medium bg-transparent p-0"
                />
                {value && (
                    <button
                        type="button"
                        onClick={onReset}
                        className="text-xs text-text-secondary hover:text-text-primary underline"
                    >
                        Reset
                    </button>
                )}
            </div>
        </div>
    );
};

export default ColorPicker;
