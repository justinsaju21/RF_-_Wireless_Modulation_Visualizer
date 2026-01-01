"use client";

import { ModulationType } from '@/lib/dsp';

interface ControlPanelProps {
    modulationType: ModulationType;
    onModulationChange: (type: ModulationType) => void;
    snrDb: number;
    onSnrChange: (snr: number) => void;
    carrierFrequency: number;
    onCarrierFrequencyChange: (freq: number) => void;
    modulationIndex: number;
    onModulationIndexChange: (index: number) => void;
    className?: string;
}

const MODULATION_TYPES: { type: ModulationType; label: string; description: string; color: string }[] = [
    { type: 'BPSK', label: 'BPSK', description: 'Binary PSK • 1 bit', color: 'cyan' },
    { type: 'QPSK', label: 'QPSK', description: 'Quadrature • 2 bits', color: 'cyan' },
    { type: 'QAM16', label: '16-QAM', description: '16 symbols • 4 bits', color: 'blue' },
    { type: 'QAM64', label: '64-QAM', description: '64 symbols • 6 bits', color: 'purple' },
    { type: 'AM', label: 'AM', description: 'Amplitude Mod', color: 'orange' },
    { type: 'FM', label: 'FM', description: 'Frequency Mod', color: 'green' },
];

export function ControlPanel({
    modulationType,
    onModulationChange,
    snrDb,
    onSnrChange,
    carrierFrequency,
    onCarrierFrequencyChange,
    modulationIndex,
    onModulationIndexChange,
    className = "",
}: ControlPanelProps) {
    const isDigital = ['BPSK', 'QPSK', 'QAM16', 'QAM64'].includes(modulationType);

    return (
        <div className={`glass-card p-6 ${className}`}>
            {/* Header */}
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                <div className="relative">
                    <div className="absolute inset-0 bg-cyan-500/30 rounded-lg blur animate-pulse" />
                    <div className="relative p-2 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/20">
                        <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                        </svg>
                    </div>
                </div>
                <div>
                    <h3 className="text-lg font-bold text-white">Control Panel</h3>
                    <p className="text-xs text-white/40">Adjust parameters below</p>
                </div>
            </div>

            {/* Modulation Type Selector */}
            <div className="mb-6">
                <label className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider mb-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                    Modulation Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                    {MODULATION_TYPES.map(({ type, label, description }) => (
                        <button
                            key={type}
                            onClick={() => onModulationChange(type)}
                            className={`group relative px-4 py-3 text-left rounded-xl border transition-all duration-300 overflow-hidden ${modulationType === type
                                    ? 'bg-gradient-to-br from-cyan-500/20 to-blue-500/10 border-cyan-500/50 shadow-lg shadow-cyan-500/10'
                                    : 'bg-white/[0.02] border-white/10 hover:border-white/20 hover:bg-white/[0.04]'
                                }`}
                        >
                            {modulationType === type && (
                                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent" />
                            )}
                            <div className="relative">
                                <span className={`text-sm font-bold ${modulationType === type ? 'text-cyan-400' : 'text-white/80'}`}>
                                    {label}
                                </span>
                                <p className="text-[10px] text-white/40 mt-0.5">{description}</p>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* SNR Slider (for digital modulations) */}
            {isDigital && (
                <div className="mb-6">
                    <div className="flex justify-between items-center mb-3">
                        <label className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                            Signal-to-Noise Ratio
                        </label>
                        <span className={`text-sm font-mono font-bold px-2 py-0.5 rounded ${snrDb > 15 ? 'bg-green-500/20 text-green-400' :
                                snrDb > 8 ? 'bg-yellow-500/20 text-yellow-400' :
                                    'bg-red-500/20 text-red-400'
                            }`}>
                            {snrDb.toFixed(1)} dB
                        </span>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 h-1.5 top-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 opacity-30" />
                        <input
                            type="range"
                            min={0}
                            max={30}
                            step={0.5}
                            value={snrDb}
                            onChange={(e) => onSnrChange(parseFloat(e.target.value))}
                            className="relative w-full h-1.5 rounded-full appearance-none cursor-pointer bg-gradient-to-r from-red-500 via-yellow-500 to-green-500"
                        />
                    </div>
                    <div className="flex justify-between text-[10px] text-white/30 mt-2">
                        <span>⚠️ Noisy</span>
                        <span>Clean ✓</span>
                    </div>
                </div>
            )}

            {/* Carrier Frequency Slider */}
            <div className="mb-6">
                <div className="flex justify-between items-center mb-3">
                    <label className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                        Carrier Frequency
                    </label>
                    <span className="text-sm font-mono text-white/80">
                        {carrierFrequency} Hz
                    </span>
                </div>
                <input
                    type="range"
                    min={100}
                    max={2000}
                    step={50}
                    value={carrierFrequency}
                    onChange={(e) => onCarrierFrequencyChange(parseFloat(e.target.value))}
                    className="w-full h-1.5 rounded-full appearance-none cursor-pointer bg-gradient-to-r from-cyan-900 to-cyan-500"
                />
            </div>

            {/* Modulation Index (for AM) */}
            {modulationType === 'AM' && (
                <div className="mb-6">
                    <div className="flex justify-between items-center mb-3">
                        <label className="flex items-center gap-2 text-xs font-bold text-purple-400 uppercase tracking-wider">
                            <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                            Modulation Index
                        </label>
                        <span className="text-sm font-mono text-white/80">
                            {(modulationIndex * 100).toFixed(0)}%
                        </span>
                    </div>
                    <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.05}
                        value={modulationIndex}
                        onChange={(e) => onModulationIndexChange(parseFloat(e.target.value))}
                        className="w-full h-1.5 rounded-full appearance-none cursor-pointer bg-gradient-to-r from-purple-900 to-purple-500"
                    />
                    <div className="flex justify-between text-[10px] text-white/30 mt-2">
                        <span>Under-mod</span>
                        <span>Over-mod</span>
                    </div>
                </div>
            )}

            {/* Info Box */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-white/[0.03] to-transparent border border-white/5">
                <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg">📡</span>
                    <h4 className="text-sm font-bold text-white">Signal Properties</h4>
                </div>
                {isDigital ? (
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                            <span className="text-white/50">Bits per Symbol</span>
                            <span className="font-mono text-cyan-400">
                                {modulationType === 'BPSK' ? '1' :
                                    modulationType === 'QPSK' ? '2' :
                                        modulationType === 'QAM16' ? '4' : '6'}
                            </span>
                        </div>
                        <div className="flex justify-between text-xs">
                            <span className="text-white/50">Constellation Size</span>
                            <span className="font-mono text-cyan-400">
                                {modulationType === 'BPSK' ? '2' :
                                    modulationType === 'QPSK' ? '4' :
                                        modulationType === 'QAM16' ? '16' : '64'} points
                            </span>
                        </div>
                        <div className="flex justify-between text-xs">
                            <span className="text-white/50">Noise Sensitivity</span>
                            <span className={`font-mono ${modulationType === 'BPSK' ? 'text-green-400' :
                                    modulationType === 'QPSK' ? 'text-green-400' :
                                        modulationType === 'QAM16' ? 'text-yellow-400' : 'text-red-400'
                                }`}>
                                {modulationType === 'BPSK' || modulationType === 'QPSK' ? 'Low' :
                                    modulationType === 'QAM16' ? 'Medium' : 'High'}
                            </span>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                            <span className="text-white/50">Type</span>
                            <span className="font-mono text-cyan-400">
                                {modulationType === 'AM' ? 'Amplitude' : 'Frequency'}
                            </span>
                        </div>
                        <div className="flex justify-between text-xs">
                            <span className="text-white/50">Application</span>
                            <span className="font-mono text-cyan-400 text-right">
                                {modulationType === 'AM' ? 'AM Radio' : 'FM Radio'}
                            </span>
                        </div>
                        <div className="flex justify-between text-xs">
                            <span className="text-white/50">Advantage</span>
                            <span className="font-mono text-cyan-400 text-right">
                                {modulationType === 'AM' ? 'Simple' : 'Noise Immune'}
                            </span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
