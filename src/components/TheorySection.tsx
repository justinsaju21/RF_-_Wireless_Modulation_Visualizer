"use client";

import { useState } from 'react';

interface TheorySectionProps {
    className?: string;
}

const THEORY_TOPICS = [
    {
        id: 'intro',
        title: 'What is Modulation?',
        icon: '📡',
        content: `
**Modulation** is the process of encoding information onto a high-frequency signal called a **carrier wave**.

### Why Do We Need It?

Imagine you want to send your voice across the city. Your voice frequency (300-3000 Hz) would require an antenna **25 kilometers long**! By modulating onto a MHz/GHz carrier, we can use tiny antennas in phones.

### The Three Properties We Can Modulate:

| Property | Modulation Type | Example |
|----------|-----------------|---------|
| **Amplitude** (height) | AM | AM Radio |
| **Frequency** (speed) | FM | FM Radio |
| **Phase** (timing) | PSK | WiFi, 5G |

### The Basic Equation:

\`\`\`
Carrier = A × cos(2πft + φ)
         ↑       ↑     ↑
    Amplitude  Freq  Phase
\`\`\`

Each modulation type varies one of these parameters based on your message signal.
        `,
    },
    {
        id: 'am',
        title: 'Amplitude Modulation (AM)',
        icon: '📻',
        content: `
**AM** varies the **amplitude** (strength) of the carrier wave.

### The Math:

\`\`\`
s(t) = [1 + m × message(t)] × cos(2πfc×t)
\`\`\`

Where:
- **m** = Modulation Index (0 to 1)
- **message(t)** = Your audio signal
- **fc** = Carrier frequency

### Modulation Index:

| Value | Name | Effect |
|-------|------|--------|
| m < 1 | Under-modulated | Signal is weak but clear |
| m = 1 | 100% modulated | Maximum efficiency |
| m > 1 | Over-modulated | Distortion! |

### Real-World Use:
- **AM Radio** (535-1705 kHz)
- **Aircraft communication**
- **Shortwave broadcasts**

### Advantage:
Simple to build receivers (crystal radios work without batteries!)

### Disadvantage:
Very susceptible to noise—static and interference are common.
        `,
    },
    {
        id: 'fm',
        title: 'Frequency Modulation (FM)',
        icon: '🎵',
        content: `
**FM** varies the **frequency** (how fast the wave oscillates).

### The Math:

\`\`\`
s(t) = cos(2π×fc×t + 2π×Δf × ∫message(τ)dτ)
\`\`\`

Where:
- **Δf** = Frequency deviation (how much the frequency changes)
- The integral means we accumulate phase over time

### Key Concept: Frequency Deviation

When your message signal is:
- **High** → Carrier frequency increases
- **Low** → Carrier frequency decreases
- **Zero** → Carrier stays at fc

### Real-World Use:
- **FM Radio** (88-108 MHz)
- **Bluetooth** (uses GFSK, a variant)
- **Analog television audio**

### Advantage:
**Noise immunity!** Noise mainly affects amplitude, not frequency. That's why FM radio sounds cleaner.

### Disadvantage:
Uses more bandwidth than AM.
        `,
    },
    {
        id: 'digital',
        title: 'Digital Modulation Basics',
        icon: '💻',
        content: `
Modern systems don't send continuous waves—they send **discrete symbols**.

### Bits vs Symbols:

| Modulation | Symbols | Bits/Symbol |
|------------|---------|-------------|
| BPSK | 2 | 1 |
| QPSK | 4 | 2 |
| 16-QAM | 16 | 4 |
| 64-QAM | 64 | 6 |
| 256-QAM | 256 | 8 |

### The I/Q Representation:

Any signal can be written as:
\`\`\`
s(t) = I×cos(2πft) - Q×sin(2πft)
\`\`\`

- **I** = In-phase component (horizontal axis)
- **Q** = Quadrature component (vertical axis)

This creates a 2D space called the **constellation diagram**.

### Why Higher QAM = Faster?

More points = more bits per symbol = more data in the same time

But... points are closer together = harder to tell apart with noise!
        `,
    },
    {
        id: 'psk',
        title: 'Phase Shift Keying (PSK)',
        icon: '🔄',
        content: `
**PSK** changes the **phase** of the carrier to represent data.

### BPSK (Binary PSK):
- **2 phases:** 0° and 180°
- **1 bit** per symbol
- Most robust to noise

\`\`\`
Bit 0 → cos(2πft + 180°) = -cos(2πft)
Bit 1 → cos(2πft + 0°)   =  cos(2πft)
\`\`\`

### QPSK (Quadrature PSK):
- **4 phases:** 45°, 135°, 225°, 315°
- **2 bits** per symbol
- Used in: Satellite, older WiFi, 4G control channels

\`\`\`
Bits 00 → 225°
Bits 01 → 135°
Bits 10 → 315°
Bits 11 → 45°
\`\`\`

### Constellation Points:
The points sit on a circle of constant amplitude. Only the angle (phase) changes.
        `,
    },
    {
        id: 'qam',
        title: 'QAM (Quadrature Amplitude Modulation)',
        icon: '📊',
        content: `
**QAM** changes **both** amplitude AND phase!

### How It Works:

Points are arranged in a grid:
- **16-QAM:** 4×4 grid = 16 points = 4 bits
- **64-QAM:** 8×8 grid = 64 points = 6 bits
- **256-QAM:** 16×16 grid = 256 points = 8 bits

### The Grid:

For 16-QAM, I and Q each take values from: {-3, -1, +1, +3}

\`\`\`
    Q ↑
   +3 | • • • •
   +1 | • • • •
   -1 | • • • •
   -3 | • • • •
      +--------→ I
       -3-1+1+3
\`\`\`

### Power Normalization:

We scale the grid so average power = 1:
- **16-QAM:** Scale by 1/√10
- **64-QAM:** Scale by 1/√42

### Used In:
- **5G NR** (up to 256-QAM)
- **WiFi 6** (up to 1024-QAM!)
- **Cable modems** (up to 4096-QAM)
        `,
    },
    {
        id: 'snr',
        title: 'SNR & Noise',
        icon: '📈',
        content: `
**SNR (Signal-to-Noise Ratio)** measures signal quality.

### The Formula:

\`\`\`
SNR (dB) = 10 × log₁₀(P_signal / P_noise)
\`\`\`

### What the Numbers Mean:

| SNR | Quality | Modulation |
|-----|---------|------------|
| 30+ dB | Excellent | 256-QAM works |
| 20 dB | Good | 64-QAM |
| 15 dB | Moderate | 16-QAM |
| 10 dB | Poor | QPSK only |
| 5 dB | Very poor | BPSK barely works |
| 0 dB | Signal = Noise | Nearly unusable |

### AWGN (Additive White Gaussian Noise):

The most common noise model:
- **Additive:** Adds to the signal
- **White:** Equal power at all frequencies
- **Gaussian:** Follows a bell curve distribution

### In the Constellation:

- High SNR → Tight clusters around ideal points
- Low SNR → Points scatter into "clouds"
- Very low SNR → Clouds overlap = bit errors!
        `,
    },
    {
        id: '5g',
        title: '5G & Adaptive Modulation',
        icon: '📱',
        content: `
**5G NR** (New Radio) uses **adaptive modulation** to optimize speed and reliability.

### How It Works:

1. Phone measures signal quality (SNR)
2. Reports back to tower
3. Tower picks the best modulation:
   - Strong signal → 256-QAM (fast!)
   - Weak signal → QPSK (reliable)

### 5G Modulation Options:

| Modulation | Bits/Symbol | When Used |
|------------|-------------|-----------|
| QPSK | 2 | Edge of cell, high interference |
| 16-QAM | 4 | Moderate signal |
| 64-QAM | 6 | Good signal |
| 256-QAM | 8 | Excellent signal (near tower) |

### OFDM (Orthogonal Frequency Division Multiplexing):

5G doesn't use a single carrier—it uses **thousands** of tiny subcarriers!
- Each subcarrier is modulated independently
- Robust against multipath fading
- This is why 5G can achieve Gbps speeds

### Your Visualizer Simulates:

When you drag the SNR slider:
- High SNR = User near tower
- Low SNR = User walking away or behind building
        `,
    },
];

export function TheorySection({ className = "" }: TheorySectionProps) {
    const [activeTopicId, setActiveTopicId] = useState<string>('intro');

    const activeTopic = THEORY_TOPICS.find(t => t.id === activeTopicId) || THEORY_TOPICS[0];

    return (
        <section className={`py-16 ${className}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6">
                        <span className="text-lg">📚</span>
                        <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
                            Learn the Theory
                        </span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        <span className="text-gradient">Signal Processing</span>
                        <span className="text-white/90"> Deep Dive</span>
                    </h2>
                    <p className="text-white/50 max-w-2xl mx-auto">
                        Master the fundamentals of RF communication. Click on any topic below to learn more.
                    </p>
                </div>

                {/* Topic Navigation */}
                <div className="flex flex-wrap justify-center gap-2 mb-8">
                    {THEORY_TOPICS.map((topic) => (
                        <button
                            key={topic.id}
                            onClick={() => setActiveTopicId(topic.id)}
                            className={`group flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-300 ${activeTopicId === topic.id
                                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/10 border-cyan-500/50 shadow-lg shadow-cyan-500/10'
                                    : 'bg-white/[0.02] border-white/10 hover:border-white/20 hover:bg-white/[0.04]'
                                }`}
                        >
                            <span className="text-lg">{topic.icon}</span>
                            <span className={`text-sm font-medium ${activeTopicId === topic.id ? 'text-cyan-400' : 'text-white/70'
                                }`}>
                                {topic.title}
                            </span>
                        </button>
                    ))}
                </div>

                {/* Active Topic Content */}
                <div className="glass-card p-8 md:p-10">
                    <div className="flex items-center gap-4 mb-6 pb-4 border-b border-white/10">
                        <span className="text-4xl">{activeTopic.icon}</span>
                        <div>
                            <h3 className="text-2xl font-bold text-white">{activeTopic.title}</h3>
                            <p className="text-sm text-white/40">Click topics above to explore</p>
                        </div>
                    </div>

                    {/* Render markdown-like content */}
                    <div className="prose prose-invert prose-cyan max-w-none">
                        <TheoryContent content={activeTopic.content} />
                    </div>
                </div>
            </div>
        </section>
    );
}

// Simple markdown-like renderer
function TheoryContent({ content }: { content: string }) {
    const lines = content.trim().split('\n');
    const elements: React.ReactNode[] = [];
    let inCodeBlock = false;
    let codeContent: string[] = [];
    let inTable = false;
    let tableRows: string[][] = [];

    const renderLine = (line: string, index: number): React.ReactNode => {
        // Headers
        if (line.startsWith('### ')) {
            return <h4 key={index} className="text-lg font-bold text-cyan-400 mt-6 mb-3">{line.slice(4)}</h4>;
        }
        if (line.startsWith('## ')) {
            return <h3 key={index} className="text-xl font-bold text-white mt-8 mb-4">{line.slice(3)}</h3>;
        }

        // Bold text
        let processed = line.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>');

        // Inline code
        processed = processed.replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 bg-cyan-500/10 text-cyan-400 rounded text-sm font-mono">$1</code>');

        // List items
        if (line.startsWith('- ')) {
            return (
                <li key={index} className="text-white/70 ml-4 mb-1"
                    dangerouslySetInnerHTML={{ __html: processed.slice(2) }}
                />
            );
        }

        // Regular paragraph
        if (line.trim() && !line.startsWith('|') && !line.startsWith('```')) {
            return (
                <p key={index} className="text-white/70 mb-3 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: processed }}
                />
            );
        }

        return null;
    };

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];

        // Code blocks
        if (line.startsWith('```')) {
            if (inCodeBlock) {
                elements.push(
                    <pre key={`code-${i}`} className="bg-[#0a0a12] border border-cyan-500/20 rounded-xl p-4 overflow-x-auto my-4">
                        <code className="text-sm font-mono text-cyan-300">
                            {codeContent.join('\n')}
                        </code>
                    </pre>
                );
                codeContent = [];
                inCodeBlock = false;
            } else {
                inCodeBlock = true;
            }
            continue;
        }

        if (inCodeBlock) {
            codeContent.push(line);
            continue;
        }

        // Tables
        if (line.startsWith('|')) {
            if (!inTable) {
                inTable = true;
                tableRows = [];
            }
            const cells = line.split('|').filter(c => c.trim()).map(c => c.trim());
            if (!cells.every(c => c.match(/^-+$/))) {
                tableRows.push(cells);
            }
            continue;
        } else if (inTable) {
            // Render table
            elements.push(
                <div key={`table-${i}`} className="overflow-x-auto my-4">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-cyan-500/20">
                                {tableRows[0]?.map((cell, j) => (
                                    <th key={j} className="px-4 py-2 text-left text-cyan-400 font-bold">
                                        {cell}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {tableRows.slice(1).map((row, ri) => (
                                <tr key={ri} className="border-b border-white/5">
                                    {row.map((cell, ci) => (
                                        <td key={ci} className="px-4 py-2 text-white/70">
                                            {cell}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            );
            tableRows = [];
            inTable = false;
        }

        const rendered = renderLine(line, i);
        if (rendered) elements.push(rendered);
    }

    return <>{elements}</>;
}
