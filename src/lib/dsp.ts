/**
 * Digital Signal Processing (DSP) Library
 * Core mathematical functions for signal generation and modulation
 */

// ============================================================================
// CONSTANTS
// ============================================================================
export const TWO_PI = 2 * Math.PI;

// ============================================================================
// TYPES
// ============================================================================
export interface ComplexNumber {
    real: number;
    imag: number;
}

export interface Signal {
    samples: number[];
    sampleRate: number;
}

export interface IQSignal {
    I: number[];  // In-phase component
    Q: number[];  // Quadrature component
}

export type ModulationType = 'BPSK' | 'QPSK' | 'QAM16' | 'QAM64' | 'AM' | 'FM';

// ============================================================================
// SIGNAL GENERATORS
// ============================================================================

/**
 * Generate a sine wave
 */
export function generateSineWave(
    frequency: number,
    amplitude: number,
    duration: number,
    sampleRate: number,
    phase: number = 0
): Signal {
    const numSamples = Math.floor(duration * sampleRate);
    const samples: number[] = new Array(numSamples);

    for (let i = 0; i < numSamples; i++) {
        const t = i / sampleRate;
        samples[i] = amplitude * Math.sin(TWO_PI * frequency * t + phase);
    }

    return { samples, sampleRate };
}

/**
 * Generate a cosine wave
 */
export function generateCosineWave(
    frequency: number,
    amplitude: number,
    duration: number,
    sampleRate: number,
    phase: number = 0
): Signal {
    const numSamples = Math.floor(duration * sampleRate);
    const samples: number[] = new Array(numSamples);

    for (let i = 0; i < numSamples; i++) {
        const t = i / sampleRate;
        samples[i] = amplitude * Math.cos(TWO_PI * frequency * t + phase);
    }

    return { samples, sampleRate };
}

/**
 * Add Gaussian (AWGN) noise to a signal
 * @param snrDb Signal-to-Noise Ratio in dB
 */
export function addAWGN(signal: Signal, snrDb: number): Signal {
    const signalPower = signal.samples.reduce((acc, s) => acc + s * s, 0) / signal.samples.length;
    const noisePower = signalPower / Math.pow(10, snrDb / 10);
    const noiseStdDev = Math.sqrt(noisePower);

    const noisySamples = signal.samples.map(s => {
        // Box-Muller transform for Gaussian noise
        const u1 = Math.random();
        const u2 = Math.random();
        const noise = noiseStdDev * Math.sqrt(-2 * Math.log(u1)) * Math.cos(TWO_PI * u2);
        return s + noise;
    });

    return { samples: noisySamples, sampleRate: signal.sampleRate };
}

// ============================================================================
// CONSTELLATION POINTS (DIGITAL MODULATION)
// ============================================================================

/**
 * Get constellation points for BPSK (Binary Phase Shift Keying)
 * 2 symbols: -1, +1
 */
export function getBPSKConstellation(): ComplexNumber[] {
    return [
        { real: -1, imag: 0 },
        { real: 1, imag: 0 },
    ];
}

/**
 * Get constellation points for QPSK (Quadrature Phase Shift Keying)
 * 4 symbols at 45°, 135°, 225°, 315°
 */
export function getQPSKConstellation(): ComplexNumber[] {
    const scale = 1 / Math.sqrt(2);
    return [
        { real: scale, imag: scale },    // 45°
        { real: -scale, imag: scale },   // 135°
        { real: -scale, imag: -scale },  // 225°
        { real: scale, imag: -scale },   // 315°
    ];
}

/**
 * Get constellation points for 16-QAM
 * 16 symbols in a 4x4 grid
 */
export function getQAM16Constellation(): ComplexNumber[] {
    const points: ComplexNumber[] = [];
    const levels = [-3, -1, 1, 3];
    const scale = 1 / Math.sqrt(10); // Normalize average power to 1

    for (const q of levels) {
        for (const i of levels) {
            points.push({ real: i * scale, imag: q * scale });
        }
    }
    return points;
}

/**
 * Get constellation points for 64-QAM
 * 64 symbols in an 8x8 grid
 */
export function getQAM64Constellation(): ComplexNumber[] {
    const points: ComplexNumber[] = [];
    const levels = [-7, -5, -3, -1, 1, 3, 5, 7];
    const scale = 1 / Math.sqrt(42); // Normalize average power to 1

    for (const q of levels) {
        for (const i of levels) {
            points.push({ real: i * scale, imag: q * scale });
        }
    }
    return points;
}

/**
 * Get constellation for any supported modulation type
 */
export function getConstellation(type: ModulationType): ComplexNumber[] {
    switch (type) {
        case 'BPSK': return getBPSKConstellation();
        case 'QPSK': return getQPSKConstellation();
        case 'QAM16': return getQAM16Constellation();
        case 'QAM64': return getQAM64Constellation();
        default: return getQPSKConstellation();
    }
}

/**
 * Add noise to constellation points (for visualization)
 * @param snrDb Signal-to-Noise Ratio in dB
 */
export function addNoiseToConstellation(
    points: ComplexNumber[],
    snrDb: number
): ComplexNumber[] {
    const signalPower = 1; // Normalized
    const noisePower = signalPower / Math.pow(10, snrDb / 10);
    const noiseStdDev = Math.sqrt(noisePower / 2); // Split between I and Q

    return points.map(p => {
        const noiseI = noiseStdDev * gaussianRandom();
        const noiseQ = noiseStdDev * gaussianRandom();
        return {
            real: p.real + noiseI,
            imag: p.imag + noiseQ,
        };
    });
}

/**
 * Generate random symbols from a constellation
 */
export function generateRandomSymbols(
    constellation: ComplexNumber[],
    count: number
): ComplexNumber[] {
    const symbols: ComplexNumber[] = [];
    for (let i = 0; i < count; i++) {
        const idx = Math.floor(Math.random() * constellation.length);
        symbols.push({ ...constellation[idx] });
    }
    return symbols;
}

// ============================================================================
// ANALOG MODULATION
// ============================================================================

/**
 * Amplitude Modulation (AM)
 * @param message The message signal
 * @param carrierFreq Carrier frequency in Hz
 * @param modulationIndex Modulation depth (0 to 1)
 */
export function modulateAM(
    message: Signal,
    carrierFreq: number,
    modulationIndex: number
): Signal {
    const samples = message.samples.map((m, i) => {
        const t = i / message.sampleRate;
        const carrier = Math.cos(TWO_PI * carrierFreq * t);
        return (1 + modulationIndex * m) * carrier;
    });
    return { samples, sampleRate: message.sampleRate };
}

/**
 * Frequency Modulation (FM)
 * @param message The message signal
 * @param carrierFreq Carrier frequency in Hz
 * @param freqDeviation Maximum frequency deviation in Hz
 */
export function modulateFM(
    message: Signal,
    carrierFreq: number,
    freqDeviation: number
): Signal {
    let phase = 0;
    const samples = message.samples.map((m, i) => {
        const t = i / message.sampleRate;
        const dt = 1 / message.sampleRate;
        phase += TWO_PI * (carrierFreq + freqDeviation * m) * dt;
        return Math.cos(phase);
    });
    return { samples, sampleRate: message.sampleRate };
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Generate a Gaussian distributed random number using Box-Muller transform
 */
export function gaussianRandom(): number {
    const u1 = Math.random();
    const u2 = Math.random();
    return Math.sqrt(-2 * Math.log(u1)) * Math.cos(TWO_PI * u2);
}

/**
 * Calculate magnitude of a complex number
 */
export function magnitude(c: ComplexNumber): number {
    return Math.sqrt(c.real * c.real + c.imag * c.imag);
}

/**
 * Calculate phase of a complex number (in radians)
 */
export function phase(c: ComplexNumber): number {
    return Math.atan2(c.imag, c.real);
}

/**
 * Normalize a signal to [-1, 1] range
 */
export function normalizeSignal(signal: Signal): Signal {
    const max = Math.max(...signal.samples.map(Math.abs));
    if (max === 0) return signal;
    return {
        samples: signal.samples.map(s => s / max),
        sampleRate: signal.sampleRate,
    };
}
