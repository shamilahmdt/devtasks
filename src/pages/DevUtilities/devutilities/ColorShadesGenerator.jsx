import React, { useState } from 'react';

const ColorShadesGenerator = () => {
  const [baseColor, setBaseColor] = useState('#3b82f6');

  const generateShades = (hex) => {
    const shades = [];
    try {
      const num = parseInt(hex.replace('#', ''), 16);
      for (let i = 0.2; i <= 1.8; i += 0.2) {
        const amt = Math.round((i - 1) * 255);
        const R = Math.min(255, Math.max(0, (num >> 16) + amt));
        const G = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amt));
        const B = Math.min(255, Math.max(0, (num & 0x0000FF) + amt));
        shades.push(`#${((1 << 24) + (R << 16) + (G << 8) + B).toString(16).slice(1)}`);
      }
    } catch {
      return ['#3b82f6'];
    }
    return shades;
  };

  const shades = generateShades(baseColor);

  return (
    <div className="p-6 max-w-4xl mx-auto bg-slate-900 text-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Color Shades Generator</h2>
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Select Base Color:</label>
        <input
          type="color"
          value={baseColor}
          onChange={(e) => setBaseColor(e.target.value)}
          className="w-16 h-12 rounded cursor-pointer bg-transparent border-0"
        />
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-3">Generated Shades:</h3>
        <div className="grid grid-cols-5 gap-4">
          {shades.map((shade, index) => (
            <div key={index} className="text-center">
              <div
                className="h-24 rounded-lg shadow-md mb-2 transition-transform hover:scale-105"
                style={{ backgroundColor: shade }}
              ></div>
              <span className="text-xs font-mono">{shade}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ColorShadesGenerator;
