# RF & Wireless Modulation Visualizer

An interactive web-based tool for visualizing RF/wireless modulation techniques, constellation diagrams, and signal processing concepts.

![Signal Visualizer](https://img.shields.io/badge/5G-Communications-cyan) ![Next.js](https://img.shields.io/badge/Next.js-15-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

## 🚀 Features

- **6 Modulation Types:** BPSK, QPSK, 16-QAM, 64-QAM, AM, FM
- **Real-time Constellation Diagrams:** Watch I/Q signal space with live noise simulation
- **Waveform Visualization:** Time-domain view of modulated signals
- **SNR Simulation:** Drag the slider to simulate moving away from a cell tower
- **Interactive Theory Section:** Learn the fundamentals of signal processing
- **Premium Dark UI:** Glassmorphism design with smooth animations

## 📡 Modulation Types Covered

| Modulation | Type | Bits/Symbol | Use Case |
|------------|------|-------------|----------|
| BPSK | Phase | 1 | Satellite, Control Channels |
| QPSK | Phase | 2 | 4G LTE, Satellite |
| 16-QAM | Amplitude + Phase | 4 | WiFi, 5G |
| 64-QAM | Amplitude + Phase | 6 | 5G NR, Cable |
| AM | Amplitude | Analog | AM Radio |
| FM | Frequency | Analog | FM Radio |

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Visualization:** HTML5 Canvas (no external charting libraries)
- **DSP:** Custom signal processing library (`src/lib/dsp.ts`)

## 📂 Project Structure

```
signal-viz/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Main page
│   │   ├── layout.tsx        # Root layout
│   │   └── globals.css       # Global styles
│   ├── components/
│   │   ├── ConstellationDiagram.tsx
│   │   ├── WaveformView.tsx
│   │   ├── ControlPanel.tsx
│   │   └── TheorySection.tsx
│   └── lib/
│       └── dsp.ts            # DSP math library
├── CONCEPTS.md               # Detailed theory documentation
└── README.md
```

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/justinsaju21/RF_-_Wireless_Modulation_Visualizer.git

# Navigate to project
cd RF_-_Wireless_Modulation_Visualizer

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the visualizer.

## 📖 Learn More

Check out `CONCEPTS.md` for a deep dive into:
- Modulation theory and math
- I/Q signal representation
- SNR and AWGN channel modeling
- 5G adaptive modulation techniques

## 👨‍💻 Author

**Justin Jacob Saju**
- Portfolio: [justinjacobsaju.dev](https://justinjacobsaju.dev)
- GitHub: [@justinsaju21](https://github.com/justinsaju21)
- LinkedIn: [Justin Jacob Saju](https://linkedin.com/in/justinjacobsaju)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

*Built as a 5G & Communications portfolio project to demonstrate signal processing knowledge.*
