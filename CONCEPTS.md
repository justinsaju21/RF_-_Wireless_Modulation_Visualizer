# Signal Processing & Modulation Concepts

This document provides a deep dive into the theoretical concepts, mathematics, and code implementation used in this Signal Visualizer project. It is designed to bridge the gap between abstract DSP theory and the TypeScript code you see in the repository.

---

## 1. Fundamentals of Modulation

**Modulation** is the process of varying one or more properties of a periodic waveform, called the *carrier signal*, with a separate signal called the *modulating signal* that contains information to be transmitted.

### Why do we modulate?
1.  **Antenna Size:** Lower frequencies imply longer wavelengths ($\lambda = c/f$). To transmit voice ($3 kHz$) directly, you'd need an antenna $\approx 25 km$ long! Modulation moves the signal to high frequencies ($800 MHz - 60 GHz$) where antennas are tiny.
2.  **Multiplexing:** Allows multiple channels to coexist (e.g., FM 101.3 and FM 104.5) without interference.
3.  **Range & Quality:** High-frequency signals propagate better and support error correction.

---

## 2. Analog Modulation (The Classics)

These techniques transmit continuous waveforms (like voice/music).

### Amplitude Modulation (AM)
The *amplitude* (strength) of the high-frequency carrier changes based on the instantaneous voltage of the message signal.

**The Math used in `dsp.ts`:**
$$ s(t) = [1 + m \cdot x(t)] \cdot \cos(2\pi f_c t) $$
Where:
*   $s(t)$ is the output signal
*   $m$ is the Modulation Index (depth)
*   $x(t)$ is the message signal (normalized)
*   $f_c$ is carrier frequency

**Code Implementation:**
```typescript
// modulateAM function
const carrier = Math.cos(TWO_PI * carrierFreq * t);
return (1 + modulationIndex * m) * carrier;
```

### Frequency Modulation (FM)
The *frequency* of the carrier changes based on the message.

**The Math used in `dsp.ts`:**
$$ s(t) = \cos\left(2\pi f_c t + 2\pi k_f \int_{-\infty}^{t} x(\tau) d\tau\right) $$
In discrete time, we accumulate phase:
$$ \phi[n] = \phi[n-1] + 2\pi(f_c + \Delta f \cdot x[n]) \cdot \Delta t $$

**Code Implementation:**
```typescript
// modulateFM function
// We sum up phase change over time
phase += TWO_PI * (carrierFreq + freqDeviation * m) * dt;
return Math.cos(phase);
```

---

## 3. Digital Modulation (The 5G Era)

Modern systems don't send continuous waves; they send discrete **symbols**. A symbol is a state representing one or more bits.

### The I/Q Plane (In-Phase & Quadrature)
Any sinusoidal signal can be represented as:
$$ s(t) = I \cdot \cos(2\pi f_c t) - Q \cdot \sin(2\pi f_c t) $$
This allows us to map signals onto a 2D coordinate system:
*   **X-axis (I):** In-Phase component
*   **Y-axis (Q):** Quadrature component

This 2D plot is called a **Constellation Diagram**.

### BPSK (Binary Phase Shift Keying)
*   **Bits/Symbol:** 1
*   **Process:** $0 \rightarrow 180^\circ$ phase, $1 \rightarrow 0^\circ$ phase.
*   **Points:** $(-1, 0)$ and $(1, 0)$.
*   **Robustness:** Extremely high. Can survive very noisy environments (low SNR).

### QPSK (Quadrature Phase Shift Keying)
*   **Bits/Symbol:** 2
*   **Process:** 4 phases ($45^\circ, 135^\circ, 225^\circ, 315^\circ$).
*   **Points:** $(\pm 0.707, \pm 0.707)$.
*   **Efficiency:** Double the data rate of BPSK for the same bandwidth.

### QAM (Quadrature Amplitude Modulation)
Changes both Phase AND Amplitude.
*   **16-QAM:** 4 magnitude levels on I and Q axes. $4 \times 4 = 16$ points. Carries 4 bits.
*   **64-QAM:** 8 levels. $8 \times 8 = 64$ points. Carries 6 bits.

**Normalization:**
To keep the average power constant (so the battery doesn't drain faster for higher QAM), we scale the grid.
For 16-QAM, levels are $\pm 1, \pm 3$.
Average Power $P_{avg} = \frac{1}{M} \sum (|I|^2 + |Q|^2) \approx 10$
So we scale by $1/\sqrt{10}$.

**Code Implementation:**
```typescript
// getQAM16Constellation
const levels = [-3, -1, 1, 3];
const scale = 1 / Math.sqrt(10);
// ... generate grid points ...
```

---

## 4. Noise & SNR Integration

Real channels are never perfect. They have thermal noise, interference, etc. We model this as **AWGN** (Additive White Gaussian Noise).

**Signal-to-Noise Ratio (SNR):**
$$ SNR_{dB} = 10 \log_{10}\left(\frac{P_{signal}}{P_{noise}}\right) $$

To generate noise in code given a specific SNR (e.g., 20dB):
1.  Convert dB to linear ratio: $SNR_{linear} = 10^{(SNR_{dB}/10)}$
2.  Calculate Noise Power: $P_{noise} = P_{signal} / SNR_{linear}$
3.  Calculate Standard Deviation (Amplitude of noise): $\sigma = \sqrt{P_{noise}}$

**The Box-Muller Transform:**
Standard `Math.random()` gives valid numbers between 0-1 (Uniform distribution). But natural noise forms a Bell Curve (Gaussian distribution).
We use math to convert Uniform $\to$ Gaussian:
$$ Z_0 = \sqrt{-2 \ln U_1} \cos(2\pi U_2) $$

**Code Implementation:**
```typescript
// gaussianRandom inside dsp.ts
const u1 = Math.random();
const u2 = Math.random();
return Math.sqrt(-2 * Math.log(u1)) * Math.cos(TWO_PI * u2);
```

---

## 5. 5G & Real-World Application

This visualizer demonstrates **Adaptive Modulation and Coding (AMC)**.

*   **Scenario A (User near tower):**
    *   Signal is strong (High SNR, > 25dB).
    *   Tower selects **256-QAM** (8 bits/symbol).
    *   Result: Super fast download speeds.

*   **Scenario B (User walking away / behind building):**
    *   Signal drops (Lower SNR, ~10dB).
    *   256-QAM constellation points blur together; errors spike.
    *   Tower adapts: Switches to **16-QAM** or **QPSK**.
    *   Result: Download slows down, but connection remains stable.

By dragging the SNR slider in the app, you are simulating the user moving away from the cell tower!

---

## 6. Code Walkthrough

*   `src/lib/dsp.ts`: The "brain". Contains purely mathematical functions. No UI logic here. It's a standalone DSP library suitable for any JS project.
*   `src/components/ConstellationDiagram.tsx`:
    *   Uses HTML5 Canvas API for high-performance rendering.
    *   `requestAnimationFrame`: Ensures smooth 60fps animation.
    *   Re-draws points every frame to simulate "live" noise variation.
*   `src/components/WaveformView.tsx`:
    *   Similar canvas approach but plots `y = f(t)` graphs.
*   `src/components/ControlPanel.tsx`:
    *   React state management to control parameters.

---
*Created by Justin Jacob Saju for Engineering Portfolio*
