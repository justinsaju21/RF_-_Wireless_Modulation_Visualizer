"use client";

import { useState } from 'react';
import { ModulationType } from '@/lib/dsp';
import { ConstellationDiagram } from '@/components/ConstellationDiagram';
import { WaveformView } from '@/components/WaveformView';
import { ControlPanel } from '@/components/ControlPanel';
import { TheorySection } from '@/components/TheorySection';


export default function Home() {
  const [modulationType, setModulationType] = useState<ModulationType>('QPSK');
  const [snrDb, setSnrDb] = useState(15);
  const [carrierFrequency, setCarrierFrequency] = useState(1000);
  const [modulationIndex, setModulationIndex] = useState(0.5);

  const isDigital = ['BPSK', 'QPSK', 'QAM16', 'QAM64'].includes(modulationType);

  return (
    <main className="min-h-screen bg-[#030306] text-white overflow-x-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Gradient orbs */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[150px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[150px] animate-float" style={{ animationDelay: '-3s' }} />

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

        {/* Scanlines */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.1)_2px,rgba(0,0,0,0.1)_4px)] opacity-30" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Navigation Bar */}
        <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#030306]/80 border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="absolute inset-0 bg-cyan-500/50 rounded-lg blur-md animate-pulse" />
                  <div className="relative w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h1 className="text-lg font-bold text-white">SignalViz</h1>
                  <p className="text-[10px] text-cyan-400/80 font-mono uppercase tracking-widest">RF/Wireless Lab</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="text-xs font-mono text-green-400">LIVE</span>
                </div>
                <a
                  href="https://github.com/justinsaju21"
                  target="_blank"
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <svg className="w-5 h-5 text-white/70" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8">
              <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
                Interactive Signal Processing Tool
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight">
              <span className="text-gradient glow-text">RF & Wireless</span>
              <br />
              <span className="text-white/90">Modulation Visualizer</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-8 leading-relaxed">
              Explore <span className="text-cyan-400">AM</span>, <span className="text-purple-400">FM</span>, and digital modulation techniques.
              <br className="hidden sm:block" />
              Watch how <span className="text-yellow-400">SNR</span> affects signal quality in real-time.
            </p>

            {/* Quick Stats */}
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              {[
                { label: 'Modulation Types', value: '6' },
                { label: 'Real-time Viz', value: '60 FPS' },
                { label: 'SNR Range', value: '0-30 dB' },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-2">
                  <span className="font-bold text-cyan-400">{stat.value}</span>
                  <span className="text-white/40">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-8">
              {/* Left Sidebar - Controls */}
              <div className="lg:col-span-4 xl:col-span-3 order-2 lg:order-1">
                <div className="lg:sticky lg:top-24">
                  <ControlPanel
                    modulationType={modulationType}
                    onModulationChange={setModulationType}
                    snrDb={snrDb}
                    onSnrChange={setSnrDb}
                    carrierFrequency={carrierFrequency}
                    onCarrierFrequencyChange={setCarrierFrequency}
                    modulationIndex={modulationIndex}
                    onModulationIndexChange={setModulationIndex}
                  />
                </div>
              </div>

              {/* Main Visualizations */}
              <div className="lg:col-span-8 xl:col-span-9 order-1 lg:order-2 space-y-8">
                {/* Constellation Diagram (for digital) */}
                {isDigital && (
                  <div className="glass-card p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                          <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                        </div>
                        <div>
                          <h2 className="text-lg font-bold text-white">Constellation Diagram</h2>
                          <p className="text-xs text-white/40">I/Q Signal Space</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5">
                        <span className="w-2 h-2 rounded-full bg-red-500" />
                        <span className="text-xs text-white/60">Ideal</span>
                        <span className="w-2 h-2 rounded-full bg-cyan-400 ml-2" />
                        <span className="text-xs text-white/60">Received</span>
                      </div>
                    </div>
                    <div className="flex justify-center">
                      <ConstellationDiagram
                        modulationType={modulationType}
                        snrDb={snrDb}
                        symbolCount={300}
                        showIdeal={true}
                      />
                    </div>
                  </div>
                )}

                {/* Waveform View */}
                <div className="glass-card p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20">
                      <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-white">
                        {isDigital ? 'Carrier Waveform' : `${modulationType} Waveform`}
                      </h2>
                      <p className="text-xs text-white/40">Time Domain View</p>
                    </div>
                  </div>
                  <WaveformView
                    modulationType={modulationType}
                    carrierFrequency={carrierFrequency}
                    messageFrequency={100}
                    modulationIndex={modulationIndex}
                    freqDeviation={200}
                  />
                </div>

                {/* Educational Cards */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="glass-card p-6 group hover:border-cyan-500/30 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 group-hover:scale-110 transition-transform">
                        <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-bold text-white mb-2">What is Modulation?</h3>
                        <p className="text-sm text-white/50 leading-relaxed">
                          Modulation encodes information onto a carrier wave for wireless transmission. It's how your phone sends data through the air!
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="glass-card p-6 group hover:border-yellow-500/30 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20 group-hover:scale-110 transition-transform">
                        <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-bold text-white mb-2">Why Does SNR Matter?</h3>
                        <p className="text-sm text-white/50 leading-relaxed">
                          Signal-to-Noise Ratio determines how well a receiver distinguishes signal from noise. Lower SNR = more errors.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Theory Section */}
        <TheorySection />

        {/* Footer */}
        <footer className="border-t border-white/5 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-sm text-white/40">Built by</span>
                <span className="text-cyan-400 font-mono font-bold">&lt;Justin /&gt;</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/30">
                <span>5G & Communications</span>
                <span>•</span>
                <span>Portfolio Project</span>
                <span>•</span>
                <span>2026</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
