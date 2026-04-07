import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface AngleProps {
  initialAngle?: number;
}

export const AngleInteractive: React.FC<AngleProps> = ({ initialAngle = 45 }) => {
  const [angle, setAngle] = useState(initialAngle);
  const svgRef = useRef<SVGSVGElement>(null);

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const dx = clientX - centerX;
    const dy = clientY - centerY;
    let rad = Math.atan2(dy, dx);
    let deg = (rad * 180) / Math.PI;
    
    // Normalize to 0-360 and invert Y for standard geometry view
    deg = -deg;
    if (deg < 0) deg += 360;
    
    setAngle(Math.round(deg));
  };

  const x2 = 100 + 80 * Math.cos((-angle * Math.PI) / 180);
  const y2 = 100 + 80 * Math.sin((-angle * Math.PI) / 180);

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-white rounded-2xl shadow-inner">
      <div className="text-center">
        <span className="text-3xl font-bold text-indigo-600">{angle}°</span>
        <p className="text-sm text-slate-500">
          {angle === 90 ? 'Dik Açı' : angle < 90 ? 'Dar Açı' : angle < 180 ? 'Geniş Açı' : angle === 180 ? 'Doğru Açı' : 'Refleks Açı'}
        </p>
      </div>
      
      <svg 
        ref={svgRef}
        viewBox="0 0 200 200" 
        className="w-64 h-64 cursor-crosshair touch-none"
        onMouseMove={handleMouseMove}
        onTouchMove={handleMouseMove}
      >
        {/* Grid lines */}
        <line x1="0" y1="100" x2="200" y2="100" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
        <line x1="100" y1="0" x2="100" y2="200" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
        
        {/* Base line */}
        <line x1="100" y1="100" x2="180" y2="100" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
        
        {/* Dynamic line */}
        <motion.line 
          x1="100" y1="100" 
          x2={x2} y2={y2} 
          stroke="#4f46e5" 
          strokeWidth="4" 
          strokeLinecap="round"
        />
        
        {/* Angle Arc */}
        <path 
          d={`M 130 100 A 30 30 0 ${angle > 180 ? 1 : 0} 0 ${100 + 30 * Math.cos((-angle * Math.PI) / 180)} ${100 + 30 * Math.sin((-angle * Math.PI) / 180)}`}
          fill="none"
          stroke="#4f46e5"
          strokeWidth="2"
          opacity="0.5"
        />
        
        <circle cx="100" cy="100" r="4" fill="#1e293b" />
      </svg>
      
      <div className="flex gap-4 text-xs font-medium">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-indigo-100 border border-indigo-500 rounded"></div>
          <span>Tümleri: {90 - angle > 0 ? 90 - angle : '-'}°</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-slate-100 border border-slate-500 rounded"></div>
          <span>Bütünleri: {180 - angle > 0 ? 180 - angle : '-'}°</span>
        </div>
      </div>
    </div>
  );
};

export const ParallelogramInteractive: React.FC = () => {
  const [base, setBase] = useState(120);
  const [height, setHeight] = useState(60);
  const [offset, setOffset] = useState(30);

  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-white rounded-2xl shadow-inner">
      <svg viewBox="0 0 250 150" className="w-full max-w-md h-48">
        {/* Background Grid */}
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#f1f5f9" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Parallelogram */}
        <motion.path
          d={`M ${50 + offset} 40 L ${50 + offset + base} 40 L ${50 + base} ${40 + height} L 50 ${40 + height} Z`}
          fill="rgba(79, 70, 229, 0.1)"
          stroke="#4f46e5"
          strokeWidth="2"
        />

        {/* Height line */}
        <line x1={50 + offset} y1="40" x2={50 + offset} y2={40 + height} stroke="#ef4444" strokeWidth="2" strokeDasharray="4" />
        <text x={40 + offset} y={40 + height/2} fill="#ef4444" fontSize="12" fontWeight="bold">h={height/10}</text>
        
        {/* Base label */}
        <text x={50 + base/2} y={55 + height} fill="#4f46e5" fontSize="12" fontWeight="bold" textAnchor="middle">a={base/10}</text>
      </svg>

      <div className="w-full space-y-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-slate-500 uppercase">Taban (a): {base/10} cm</label>
          <input type="range" min="40" max="160" value={base} onChange={(e) => setBase(Number(e.target.value))} className="w-full h-2 bg-indigo-100 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-slate-500 uppercase">Yükseklik (h): {height/10} cm</label>
          <input type="range" min="20" max="80" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="w-full h-2 bg-indigo-100 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
        </div>
      </div>

      <div className="p-4 bg-indigo-50 rounded-xl w-full text-center">
        <p className="text-sm font-medium text-indigo-900">Alan = a × h</p>
        <p className="text-2xl font-bold text-indigo-600">{(base/10) * (height/10)} cm²</p>
      </div>
    </div>
  );
};

export const TriangleInteractive: React.FC = () => {
  const [base, setBase] = useState(120);
  const [height, setHeight] = useState(80);
  const [topX, setTopX] = useState(60);

  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-white rounded-2xl shadow-inner">
      <svg viewBox="0 0 250 150" className="w-full max-w-md h-48">
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Triangle */}
        <motion.path
          d={`M 50 ${40 + height} L ${50 + base} ${40 + height} L ${50 + topX} 40 Z`}
          fill="rgba(16, 185, 129, 0.1)"
          stroke="#10b981"
          strokeWidth="2"
        />

        {/* Height line */}
        <line x1={50 + topX} y1="40" x2={50 + topX} y2={40 + height} stroke="#ef4444" strokeWidth="2" strokeDasharray="4" />
        <text x={40 + topX} y={40 + height/2} fill="#ef4444" fontSize="12" fontWeight="bold">h={height/10}</text>
        
        {/* Base label */}
        <text x={50 + base/2} y={55 + height} fill="#10b981" fontSize="12" fontWeight="bold" textAnchor="middle">a={base/10}</text>
      </svg>

      <div className="w-full space-y-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-slate-500 uppercase">Taban (a): {base/10} cm</label>
          <input type="range" min="40" max="160" value={base} onChange={(e) => setBase(Number(e.target.value))} className="w-full h-2 bg-emerald-100 rounded-lg appearance-none cursor-pointer accent-emerald-600" />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-slate-500 uppercase">Yükseklik (h): {height/10} cm</label>
          <input type="range" min="20" max="100" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="w-full h-2 bg-emerald-100 rounded-lg appearance-none cursor-pointer accent-emerald-600" />
        </div>
      </div>

      <div className="p-4 bg-emerald-50 rounded-xl w-full text-center">
        <p className="text-sm font-medium text-emerald-900">Alan = (a × h) / 2</p>
        <p className="text-2xl font-bold text-emerald-600">{((base/10) * (height/10)) / 2} cm²</p>
      </div>
    </div>
  );
};

export const CircleInteractive: React.FC = () => {
  const [radius, setRadius] = useState(50);

  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-white rounded-2xl shadow-inner">
      <svg viewBox="0 0 200 200" className="w-64 h-64">
        <circle cx="100" cy="100" r={radius} fill="rgba(245, 158, 11, 0.1)" stroke="#f59e0b" strokeWidth="2" />
        <line x1="100" y1="100" x2={100 + radius} y2="100" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4" />
        <text x={100 + radius/2} y="90" fill="#f59e0b" fontSize="12" fontWeight="bold" textAnchor="middle">r={radius/10}</text>
        <circle cx="100" cy="100" r="3" fill="#1e293b" />
      </svg>

      <div className="w-full space-y-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-slate-500 uppercase">Yarıçap (r): {radius/10} cm</label>
          <input type="range" min="20" max="80" value={radius} onChange={(e) => setRadius(Number(e.target.value))} className="w-full h-2 bg-amber-100 rounded-lg appearance-none cursor-pointer accent-amber-600" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full">
        <div className="p-4 bg-amber-50 rounded-xl text-center">
          <p className="text-[10px] font-bold text-amber-900 uppercase">Çevre (2πr)</p>
          <p className="text-xl font-bold text-amber-600">{Math.round(2 * 3.14 * (radius/10))} cm</p>
        </div>
        <div className="p-4 bg-amber-50 rounded-xl text-center">
          <p className="text-[10px] font-bold text-amber-900 uppercase">Alan (πr²)</p>
          <p className="text-xl font-bold text-amber-600">{Math.round(3.14 * Math.pow(radius/10, 2))} cm²</p>
        </div>
      </div>
    </div>
  );
};

export const UnitConverterInteractive: React.FC = () => {
  const [value, setValue] = useState(1);
  const units = ['km²', 'hm²', 'dam²', 'm²', 'dm²', 'cm²', 'mm²'];
  const [fromUnit, setFromUnit] = useState(3); // m²

  const convert = (val: number, from: number, to: number) => {
    const diff = to - from;
    return val * Math.pow(100, diff);
  };

  return (
    <div className="flex flex-col gap-6 p-6 bg-white rounded-2xl shadow-inner w-full">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <input 
            type="number" 
            value={value} 
            onChange={(e) => setValue(Number(e.target.value))}
            className="w-24 p-2 border rounded-lg text-center font-bold text-indigo-600"
          />
          <select 
            value={fromUnit} 
            onChange={(e) => setFromUnit(Number(e.target.value))}
            className="p-2 border rounded-lg bg-slate-50 font-medium"
          >
            {units.map((u, i) => <option key={u} value={i}>{u}</option>)}
          </select>
        </div>
        
        <div className="grid grid-cols-1 gap-2">
          {units.map((u, i) => (
            <div key={u} className={`flex justify-between p-3 rounded-xl ${i === fromUnit ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-600'}`}>
              <span className="font-bold">{u}</span>
              <span className="font-mono">{convert(value, fromUnit, i).toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="text-[10px] text-slate-400 text-center italic">Her basamakta 100 ile çarpılır veya bölünür.</p>
    </div>
  );
};

export const LandConverterInteractive: React.FC = () => {
  const [value, setValue] = useState(1);
  const units = [
    { name: 'Hektar (ha)', val: 10000 },
    { name: 'Dekar (daa) / Dönüm', val: 1000 },
    { name: 'Ar (a)', val: 100 }
  ];
  const [fromUnit, setFromUnit] = useState(1);

  return (
    <div className="flex flex-col gap-6 p-6 bg-white rounded-2xl shadow-inner w-full">
      <div className="flex items-center gap-4">
        <input 
          type="number" 
          value={value} 
          onChange={(e) => setValue(Number(e.target.value))}
          className="w-24 p-2 border rounded-lg text-center font-bold text-emerald-600"
        />
        <select 
          value={fromUnit} 
          onChange={(e) => setFromUnit(Number(e.target.value))}
          className="p-2 border rounded-lg bg-slate-50 font-medium"
        >
          {units.map((u, i) => <option key={u.name} value={i}>{u.name}</option>)}
        </select>
      </div>
      
      <div className="space-y-3">
        {units.map((u, i) => (
          <div key={u.name} className={`flex justify-between p-4 rounded-2xl ${i === fromUnit ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-800'}`}>
            <span className="font-bold">{u.name}</span>
            <span className="font-mono">{(value * units[fromUnit].val / u.val).toLocaleString()}</span>
          </div>
        ))}
        <div className="flex justify-between p-4 rounded-2xl bg-slate-900 text-white">
          <span className="font-bold">Metrekare (m²)</span>
          <span className="font-mono">{(value * units[fromUnit].val).toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

export const PrismInteractive: React.FC<{ mode: 'surface' | 'volume' }> = ({ mode }) => {
  const [a, setA] = useState(4);
  const [b, setB] = useState(3);
  const [c, setC] = useState(5);

  const surfaceArea = 2 * (a*b + b*c + a*c);
  const volume = a * b * c;

  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-white rounded-2xl shadow-inner w-full">
      <div className="relative w-48 h-48 flex items-center justify-center">
        {/* Simple 3D CSS Prism representation */}
        <div className="w-24 h-32 border-2 border-indigo-600 bg-indigo-50/50 relative transform skew-x-12 -skew-y-6">
          <div className="absolute -top-8 left-4 w-24 h-8 border-2 border-indigo-600 bg-indigo-100/50 transform -skew-x-45"></div>
          <div className="absolute top-4 -right-8 w-8 h-32 border-2 border-indigo-600 bg-indigo-200/50 transform -skew-y-45"></div>
          <div className="absolute inset-0 flex items-center justify-center text-indigo-600 font-bold">
            {a}x{b}x{c}
          </div>
        </div>
      </div>

      <div className="w-full space-y-4">
        {[
          { label: 'En (a)', val: a, set: setA },
          { label: 'Boy (b)', val: b, set: setB },
          { label: 'Yükseklik (c)', val: c, set: setC }
        ].map(dim => (
          <div key={dim.label} className="flex flex-col gap-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase">{dim.label}: {dim.val} cm</label>
            <input type="range" min="2" max="10" value={dim.val} onChange={(e) => dim.set(Number(e.target.value))} className="w-full h-1.5 bg-indigo-100 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
          </div>
        ))}
      </div>

      <div className="p-4 bg-indigo-900 text-white rounded-2xl w-full text-center">
        <p className="text-xs font-medium opacity-80">{mode === 'surface' ? 'Yüzey Alanı = 2(ab+bc+ac)' : 'Hacim = a x b x c'}</p>
        <p className="text-2xl font-black">{mode === 'surface' ? surfaceArea : volume} {mode === 'surface' ? 'cm²' : 'cm³'}</p>
      </div>
    </div>
  );
};

export const LiquidInteractive: React.FC = () => {
  const [liters, setLiters] = useState(1);

  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-white rounded-2xl shadow-inner w-full">
      <div className="w-32 h-48 border-4 border-slate-300 rounded-b-3xl relative overflow-hidden bg-slate-50">
        <motion.div 
          initial={{ height: '0%' }}
          animate={{ height: `${(liters / 5) * 100}%` }}
          className="absolute bottom-0 left-0 right-0 bg-blue-400/60"
        />
        <div className="absolute inset-0 flex items-center justify-center font-black text-slate-800 text-2xl">
          {liters} L
        </div>
      </div>

      <input type="range" min="0.1" max="5" step="0.1" value={liters} onChange={(e) => setLiters(Number(e.target.value))} className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer accent-blue-600" />

      <div className="grid grid-cols-2 gap-3 w-full">
        <div className="p-3 bg-blue-50 rounded-xl text-center border border-blue-100">
          <p className="text-[10px] font-bold text-blue-900 uppercase">dm³</p>
          <p className="text-lg font-bold text-blue-600">{liters.toFixed(1)}</p>
        </div>
        <div className="p-3 bg-blue-50 rounded-xl text-center border border-blue-100">
          <p className="text-[10px] font-bold text-blue-900 uppercase">cm³ (ml)</p>
          <p className="text-lg font-bold text-blue-600">{(liters * 1000).toFixed(0)}</p>
        </div>
      </div>
    </div>
  );
};

export const VerticalAnglesInteractive: React.FC = () => {
  const [angle, setAngle] = useState(60);

  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-white rounded-2xl shadow-inner w-full">
      <svg viewBox="0 0 200 200" className="w-64 h-64">
        {/* Line 1 */}
        <line x1="20" y1="100" x2="180" y2="100" stroke="#64748b" strokeWidth="2" />
        {/* Line 2 */}
        <motion.line 
          x1={100 - 80 * Math.cos(angle * Math.PI / 180)} 
          y1={100 - 80 * Math.sin(angle * Math.PI / 180)} 
          x2={100 + 80 * Math.cos(angle * Math.PI / 180)} 
          y2={100 + 80 * Math.sin(angle * Math.PI / 180)} 
          stroke="#4f46e5" 
          strokeWidth="2" 
        />
        
        {/* Angles */}
        <text x="140" y="90" fill="#4f46e5" fontSize="12" fontWeight="bold">{angle}°</text>
        <text x="40" y="120" fill="#4f46e5" fontSize="12" fontWeight="bold">{angle}°</text>
        
        <text x="100" y="60" fill="#64748b" fontSize="12" fontWeight="bold">{180 - angle}°</text>
        <text x="100" y="150" fill="#64748b" fontSize="12" fontWeight="bold">{180 - angle}°</text>
      </svg>

      <input type="range" min="20" max="160" value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="w-full h-2 bg-indigo-100 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
      
      <p className="text-xs text-slate-500 font-medium">Karşılıklı açılar her zaman eşittir!</p>
    </div>
  );
};

export const GeoBasicsInteractive: React.FC = () => {
  const [type, setType] = useState<'line' | 'ray' | 'segment'>('line');

  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-white rounded-2xl shadow-inner w-full">
      <div className="flex gap-2 mb-4">
        {['line', 'ray', 'segment'].map(t => (
          <button 
            key={t} 
            onClick={() => setType(t as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all ${type === t ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'}`}
          >
            {t === 'line' ? 'Doğru' : t === 'ray' ? 'Işın' : 'Doğru Parçası'}
          </button>
        ))}
      </div>
      
      <svg viewBox="0 0 200 100" className="w-full h-32">
        <line x1="20" y1="50" x2="180" y2="50" stroke="#4f46e5" strokeWidth="3" />
        {type === 'line' && (
          <>
            <path d="M 15 50 L 25 45 L 25 55 Z" fill="#4f46e5" />
            <path d="M 185 50 L 175 45 L 175 55 Z" fill="#4f46e5" />
          </>
        )}
        {type === 'ray' && (
          <>
            <circle cx="20" cy="50" r="5" fill="#4f46e5" />
            <path d="M 185 50 L 175 45 L 175 55 Z" fill="#4f46e5" />
          </>
        )}
        {type === 'segment' && (
          <>
            <circle cx="20" cy="50" r="5" fill="#4f46e5" />
            <circle cx="180" cy="50" r="5" fill="#4f46e5" />
          </>
        )}
      </svg>
      <p className="text-sm text-slate-600 font-medium text-center">
        {type === 'line' ? 'Her iki yöne sonsuza gider.' : type === 'ray' ? 'Bir ucu sabit, diğeri sonsuza gider.' : 'İki ucu da sınırlıdır.'}
      </p>
    </div>
  );
};

export const AngleTypesInteractive: React.FC = () => {
  const [angle, setAngle] = useState(45);

  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-white rounded-2xl shadow-inner w-full">
      <div className="text-center">
        <span className="text-3xl font-black text-indigo-600">{angle}°</span>
        <p className="font-bold text-slate-500">
          {angle < 90 ? 'DAR AÇI' : angle === 90 ? 'DİK AÇI' : angle < 180 ? 'GENİŞ AÇI' : 'DOĞRU AÇI'}
        </p>
      </div>
      
      <svg viewBox="0 0 200 150" className="w-64 h-48">
        <line x1="100" y1="120" x2="180" y2="120" stroke="#64748b" strokeWidth="3" />
        <motion.line 
          x1="100" y1="120" 
          x2={100 + 80 * Math.cos(-angle * Math.PI / 180)} 
          y2={120 + 80 * Math.sin(-angle * Math.PI / 180)} 
          stroke="#4f46e5" 
          strokeWidth="4" 
        />
        {angle === 90 && <rect x="100" y="110" width="10" height="10" fill="none" stroke="#ef4444" strokeWidth="2" />}
      </svg>

      <input type="range" min="10" max="180" value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="w-full h-2 bg-indigo-100 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
    </div>
  );
};

export const TriangleTypesInteractive: React.FC = () => {
  const [type, setType] = useState<'equilateral' | 'isosceles' | 'scalene'>('equilateral');

  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-white rounded-2xl shadow-inner w-full">
      <div className="flex gap-2">
        {['equilateral', 'isosceles', 'scalene'].map(t => (
          <button 
            key={t} 
            onClick={() => setType(t as any)}
            className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase transition-all ${type === t ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'}`}
          >
            {t === 'equilateral' ? 'Eşkenar' : t === 'isosceles' ? 'İkizkenar' : 'Çeşitkenar'}
          </button>
        ))}
      </div>

      <svg viewBox="0 0 200 150" className="w-full h-48">
        {type === 'equilateral' && <path d="M 100 30 L 160 130 L 40 130 Z" fill="rgba(16, 185, 129, 0.1)" stroke="#10b981" strokeWidth="3" />}
        {type === 'isosceles' && <path d="M 100 30 L 140 130 L 60 130 Z" fill="rgba(16, 185, 129, 0.1)" stroke="#10b981" strokeWidth="3" />}
        {type === 'scalene' && <path d="M 80 30 L 170 130 L 30 110 Z" fill="rgba(16, 185, 129, 0.1)" stroke="#10b981" strokeWidth="3" />}
      </svg>
      
      <p className="text-xs text-slate-500 font-medium text-center">
        {type === 'equilateral' ? 'Tüm kenarlar ve açılar (60°) eşittir.' : type === 'isosceles' ? 'İki kenar ve taban açıları eşittir.' : 'Tüm kenarlar ve açılar farklıdır.'}
      </p>
    </div>
  );
};

export const QuadPropsInteractive: React.FC = () => {
  const [type, setType] = useState<'square' | 'rect' | 'para' | 'rhombus' | 'trape'>('square');

  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-white rounded-2xl shadow-inner w-full">
      <div className="grid grid-cols-3 gap-2">
        {['square', 'rect', 'para', 'rhombus', 'trape'].map(t => (
          <button 
            key={t} 
            onClick={() => setType(t as any)}
            className={`px-2 py-1.5 rounded-xl text-[9px] font-bold uppercase transition-all ${type === t ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'}`}
          >
            {t === 'square' ? 'Kare' : t === 'rect' ? 'Dikdörtgen' : t === 'para' ? 'Paralelkenar' : t === 'rhombus' ? 'Eşkenar D.' : 'Yamuk'}
          </button>
        ))}
      </div>

      <svg viewBox="0 0 200 150" className="w-full h-48">
        {type === 'square' && <rect x="60" y="35" width="80" height="80" fill="rgba(79, 70, 229, 0.1)" stroke="#4f46e5" strokeWidth="3" />}
        {type === 'rect' && <rect x="40" y="45" width="120" height="60" fill="rgba(79, 70, 229, 0.1)" stroke="#4f46e5" strokeWidth="3" />}
        {type === 'para' && <path d="M 60 45 L 160 45 L 140 105 L 40 105 Z" fill="rgba(79, 70, 229, 0.1)" stroke="#4f46e5" strokeWidth="3" />}
        {type === 'rhombus' && <path d="M 100 30 L 150 75 L 100 120 L 50 75 Z" fill="rgba(79, 70, 229, 0.1)" stroke="#4f46e5" strokeWidth="3" />}
        {type === 'trape' && <path d="M 70 45 L 130 45 L 170 105 L 30 105 Z" fill="rgba(79, 70, 229, 0.1)" stroke="#4f46e5" strokeWidth="3" />}
      </svg>
    </div>
  );
};

export const InteriorAnglesInteractive: React.FC = () => {
  const [isTriangle, setIsTriangle] = useState(true);

  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-white rounded-2xl shadow-inner w-full">
      <button 
        onClick={() => setIsTriangle(!isTriangle)}
        className="px-6 py-2 bg-slate-900 text-white rounded-2xl font-bold text-sm"
      >
        {isTriangle ? 'Dörtgene Geç' : 'Üçgene Geç'}
      </button>

      <svg viewBox="0 0 200 150" className="w-full h-48">
        {isTriangle ? (
          <path d="M 100 30 L 160 120 L 40 120 Z" fill="rgba(245, 158, 11, 0.1)" stroke="#f59e0b" strokeWidth="3" />
        ) : (
          <path d="M 50 40 L 150 40 L 170 110 L 30 110 Z" fill="rgba(245, 158, 11, 0.1)" stroke="#f59e0b" strokeWidth="3" />
        )}
      </svg>
      
      <div className="p-4 bg-amber-50 rounded-2xl w-full text-center border border-amber-100">
        <p className="text-xs font-bold text-amber-900 uppercase">İç Açılar Toplamı</p>
        <p className="text-3xl font-black text-amber-600">{isTriangle ? '180°' : '360°'}</p>
      </div>
    </div>
  );
};

