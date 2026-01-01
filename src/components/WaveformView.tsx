"use client";

import { useRef, useEffect, useCallback, useState } from 'react';
import { ModulationType, generateSineWave, modulateAM, modulateFM, Signal, normalizeSignal } from '@/lib/dsp';

interface WaveformViewProps {
    modulationType: ModulationType;
    carrierFrequency?: number;
    messageFrequency?: number;
    modulationIndex?: number;
    freqDeviation?: number;
    className?: string;
}

export function WaveformView({
    modulationType,
    carrierFrequency = 1000,
    messageFrequency = 100,
    modulationIndex = 0.5,
    freqDeviation = 200,
    className = "",
}: WaveformViewProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const animationRef = useRef<number>(0);
    const timeOffsetRef = useRef<number>(0);
    const [dimensions, setDimensions] = useState({ width: 600, height: 220 });

    // Handle resize
    useEffect(() => {
        const handleResize = () => {
            if (containerRef.current) {
                const rect = containerRef.current.getBoundingClientRect();
                setDimensions({ width: rect.width, height: 220 });
            }
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Draw function
    const draw = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const { width, height } = dimensions;
        const padding = { left: 60, right: 30, top: 40, bottom: 40 };
        const plotWidth = width - padding.left - padding.right;
        const plotHeight = height - padding.top - padding.bottom;

        // Clear canvas with gradient
        const bgGradient = ctx.createLinearGradient(0, 0, width, 0);
        bgGradient.addColorStop(0, '#0a0a12');
        bgGradient.addColorStop(0.5, '#080810');
        bgGradient.addColorStop(1, '#0a0a12');
        ctx.fillStyle = bgGradient;
        ctx.fillRect(0, 0, width, height);

        // Generate signals
        const sampleRate = 10000;
        const duration = 0.05;

        const messageSignal = generateSineWave(messageFrequency, 1, duration, sampleRate);

        let displaySignal: Signal;
        let signalLabel = '';
        let signalColor = '#22d3ee';
        let glowColor = 'rgba(34, 211, 238, 0.5)';

        if (modulationType === 'AM') {
            displaySignal = modulateAM(messageSignal, carrierFrequency, modulationIndex);
            signalLabel = `AM Signal`;
            signalColor = '#a855f7';
            glowColor = 'rgba(168, 85, 247, 0.5)';
        } else if (modulationType === 'FM') {
            displaySignal = modulateFM(messageSignal, carrierFrequency, freqDeviation);
            signalLabel = `FM Signal`;
            signalColor = '#22c55e';
            glowColor = 'rgba(34, 197, 94, 0.5)';
        } else {
            displaySignal = generateSineWave(carrierFrequency, 1, duration, sampleRate);
            signalLabel = `Carrier`;
            signalColor = '#22d3ee';
            glowColor = 'rgba(34, 211, 238, 0.5)';
        }

        displaySignal = normalizeSignal(displaySignal);

        // Draw grid
        ctx.strokeStyle = 'rgba(6, 182, 212, 0.08)';
        ctx.lineWidth = 1;

        // Horizontal grid lines
        for (let i = 0; i <= 4; i++) {
            const y = padding.top + (plotHeight * i) / 4;
            ctx.beginPath();
            ctx.setLineDash([2, 4]);
            ctx.moveTo(padding.left, y);
            ctx.lineTo(width - padding.right, y);
            ctx.stroke();
        }

        // Vertical grid lines
        for (let i = 0; i <= 10; i++) {
            const x = padding.left + (plotWidth * i) / 10;
            ctx.beginPath();
            ctx.moveTo(x, padding.top);
            ctx.lineTo(x, height - padding.bottom);
            ctx.stroke();
        }
        ctx.setLineDash([]);

        // Draw zero line (axis) with glow
        const zeroY = padding.top + plotHeight / 2;
        ctx.strokeStyle = 'rgba(6, 182, 212, 0.3)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padding.left, zeroY);
        ctx.lineTo(width - padding.right, zeroY);
        ctx.stroke();

        // Y-axis
        ctx.beginPath();
        ctx.moveTo(padding.left, padding.top);
        ctx.lineTo(padding.left, height - padding.bottom);
        ctx.stroke();

        // Axis labels
        ctx.fillStyle = 'rgba(6, 182, 212, 0.6)';
        ctx.font = '11px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('Time (ms)', width / 2, height - 8);

        ctx.save();
        ctx.translate(12, height / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.fillText('Amplitude', 0, 0);
        ctx.restore();

        // Time axis labels
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.font = '10px monospace';
        for (let i = 0; i <= 5; i++) {
            const x = padding.left + (plotWidth * i) / 5;
            const timeMs = (duration * 1000 * i) / 5;
            ctx.fillText(timeMs.toFixed(1), x, height - padding.bottom + 15);
        }

        // Amplitude axis labels
        ctx.textAlign = 'right';
        ctx.fillText('+1', padding.left - 8, padding.top + 5);
        ctx.fillText('0', padding.left - 8, zeroY + 4);
        ctx.fillText('-1', padding.left - 8, height - padding.bottom);

        // Draw the message signal (envelope)
        if (modulationType === 'AM' || modulationType === 'FM') {
            ctx.strokeStyle = 'rgba(34, 197, 94, 0.25)';
            ctx.lineWidth = 1.5;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();

            for (let i = 0; i < messageSignal.samples.length; i++) {
                const x = padding.left + (i / messageSignal.samples.length) * plotWidth;
                const y = zeroY - messageSignal.samples[i] * (plotHeight / 2) * 0.85;

                if (i === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            ctx.stroke();
            ctx.setLineDash([]);
        }

        // Draw the main signal with glow
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = 15;
        ctx.strokeStyle = signalColor;
        ctx.lineWidth = 2;
        ctx.beginPath();

        for (let i = 0; i < displaySignal.samples.length; i++) {
            const x = padding.left + (i / displaySignal.samples.length) * plotWidth;
            const y = zeroY - displaySignal.samples[i] * (plotHeight / 2) * 0.85;

            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Signal label badge
        const labelWidth = ctx.measureText(signalLabel).width + 20;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        roundRect(ctx, padding.left + 10, padding.top + 8, labelWidth, 24, 6);
        ctx.fill();

        ctx.strokeStyle = signalColor;
        ctx.lineWidth = 1;
        roundRect(ctx, padding.left + 10, padding.top + 8, labelWidth, 24, 6);
        ctx.stroke();

        ctx.fillStyle = signalColor;
        ctx.font = 'bold 12px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(signalLabel, padding.left + 20, padding.top + 24);

        // Frequency info (top-right)
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.font = '10px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(`fc = ${carrierFrequency} Hz`, width - padding.right - 10, padding.top + 20);
        if (modulationType === 'AM') {
            ctx.fillText(`m = ${(modulationIndex * 100).toFixed(0)}%`, width - padding.right - 10, padding.top + 35);
        } else if (modulationType === 'FM') {
            ctx.fillText(`Δf = ${freqDeviation} Hz`, width - padding.right - 10, padding.top + 35);
        }

    }, [modulationType, carrierFrequency, messageFrequency, modulationIndex, freqDeviation, dimensions]);

    // Animation loop
    useEffect(() => {
        let lastTime = 0;
        const fps = 30;

        const animate = (time: number) => {
            if (time - lastTime > 1000 / fps) {
                timeOffsetRef.current += 0.001;
                draw();
                lastTime = time;
            }
            animationRef.current = requestAnimationFrame(animate);
        };

        animationRef.current = requestAnimationFrame(animate);

        return () => {
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, [draw]);

    return (
        <div
            ref={containerRef}
            className={`relative w-full h-[220px] rounded-2xl overflow-hidden ${className}`}
        >
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-purple-500/5" />

            <canvas
                ref={canvasRef}
                width={dimensions.width}
                height={dimensions.height}
                className="w-full h-full relative z-10"
            />

            {/* Corner decorations */}
            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-cyan-500/40 rounded-tl-lg" />
            <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-cyan-500/40 rounded-tr-lg" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-cyan-500/40 rounded-bl-lg" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-cyan-500/40 rounded-br-lg" />

            {/* Scanlines */}
            <div className="absolute inset-0 pointer-events-none bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.03)_2px,rgba(0,0,0,0.03)_4px)]" />
        </div>
    );
}

// Helper function for rounded rectangles
function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
}
