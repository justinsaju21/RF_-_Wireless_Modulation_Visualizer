"use client";

import { useRef, useEffect, useState, useCallback } from 'react';
import {
    ComplexNumber,
    ModulationType,
    getConstellation,
    addNoiseToConstellation,
    generateRandomSymbols,
} from '@/lib/dsp';

interface ConstellationDiagramProps {
    modulationType: ModulationType;
    snrDb: number;
    symbolCount?: number;
    showIdeal?: boolean;
    className?: string;
}

export function ConstellationDiagram({
    modulationType,
    snrDb,
    symbolCount = 200,
    showIdeal = true,
    className = "",
}: ConstellationDiagramProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const animationRef = useRef<number>(0);
    const [dimensions, setDimensions] = useState({ width: 400, height: 400 });

    // Handle resize
    useEffect(() => {
        const handleResize = () => {
            if (containerRef.current) {
                const rect = containerRef.current.getBoundingClientRect();
                const size = Math.min(rect.width, rect.height, 500);
                setDimensions({ width: size, height: size });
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
        const padding = 50;
        const plotSize = Math.min(width, height) - padding * 2;
        const centerX = width / 2;
        const centerY = height / 2;
        const scale = plotSize / 4; // [-2, 2] range

        // Clear canvas with gradient background
        const bgGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, plotSize);
        bgGradient.addColorStop(0, '#0a0a12');
        bgGradient.addColorStop(1, '#050508');
        ctx.fillStyle = bgGradient;
        ctx.fillRect(0, 0, width, height);

        // Draw subtle radial circles
        ctx.strokeStyle = 'rgba(6, 182, 212, 0.08)';
        ctx.lineWidth = 1;
        for (let r = 0.5; r <= 2; r += 0.5) {
            ctx.beginPath();
            ctx.arc(centerX, centerY, r * scale, 0, Math.PI * 2);
            ctx.stroke();
        }

        // Draw grid
        ctx.strokeStyle = 'rgba(6, 182, 212, 0.1)';
        ctx.lineWidth = 1;

        // Vertical grid lines
        for (let i = -2; i <= 2; i += 0.5) {
            const x = centerX + i * scale;
            ctx.beginPath();
            ctx.setLineDash(i === 0 ? [] : [2, 4]);
            ctx.moveTo(x, padding);
            ctx.lineTo(x, height - padding);
            ctx.stroke();
        }

        // Horizontal grid lines
        for (let i = -2; i <= 2; i += 0.5) {
            const y = centerY - i * scale;
            ctx.beginPath();
            ctx.setLineDash(i === 0 ? [] : [2, 4]);
            ctx.moveTo(padding, y);
            ctx.lineTo(width - padding, y);
            ctx.stroke();
        }
        ctx.setLineDash([]);

        // Draw axes with glow
        ctx.strokeStyle = 'rgba(6, 182, 212, 0.5)';
        ctx.lineWidth = 2;
        ctx.shadowColor = 'rgba(6, 182, 212, 0.5)';
        ctx.shadowBlur = 10;

        // X-axis (In-phase)
        ctx.beginPath();
        ctx.moveTo(padding, centerY);
        ctx.lineTo(width - padding, centerY);
        ctx.stroke();

        // Y-axis (Quadrature)
        ctx.beginPath();
        ctx.moveTo(centerX, padding);
        ctx.lineTo(centerX, height - padding);
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Axis labels
        ctx.fillStyle = 'rgba(6, 182, 212, 0.7)';
        ctx.font = 'bold 12px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('In-phase (I)', centerX, height - 15);

        ctx.save();
        ctx.translate(15, centerY);
        ctx.rotate(-Math.PI / 2);
        ctx.fillText('Quadrature (Q)', 0, 0);
        ctx.restore();

        // Axis tick labels
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.font = '10px monospace';
        ctx.textAlign = 'center';
        for (let i = -1; i <= 1; i++) {
            if (i !== 0) {
                ctx.fillText(i.toString(), centerX + i * scale, centerY + 15);
                ctx.fillText(i.toString(), centerX - 15, centerY - i * scale + 3);
            }
        }

        // Get constellation points
        const idealConstellation = getConstellation(modulationType);

        // Generate random symbols and add noise
        const transmittedSymbols = generateRandomSymbols(idealConstellation, symbolCount);
        const receivedSymbols = addNoiseToConstellation(transmittedSymbols, snrDb);

        // Draw received symbols (with noise) - with glow effect
        receivedSymbols.forEach(point => {
            const x = centerX + point.real * scale;
            const y = centerY - point.imag * scale;

            // Glow
            const gradient = ctx.createRadialGradient(x, y, 0, x, y, 6);
            gradient.addColorStop(0, 'rgba(34, 211, 238, 0.8)');
            gradient.addColorStop(1, 'rgba(34, 211, 238, 0)');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(x, y, 6, 0, Math.PI * 2);
            ctx.fill();

            // Core
            ctx.fillStyle = 'rgba(34, 211, 238, 0.9)';
            ctx.beginPath();
            ctx.arc(x, y, 2.5, 0, Math.PI * 2);
            ctx.fill();
        });

        // Draw ideal constellation points
        if (showIdeal) {
            idealConstellation.forEach(point => {
                const x = centerX + point.real * scale;
                const y = centerY - point.imag * scale;

                // Outer ring with glow
                ctx.strokeStyle = '#f43f5e';
                ctx.lineWidth = 2;
                ctx.shadowColor = '#f43f5e';
                ctx.shadowBlur = 10;
                ctx.beginPath();
                ctx.arc(x, y, 12, 0, Math.PI * 2);
                ctx.stroke();
                ctx.shadowBlur = 0;

                // Crosshair
                ctx.strokeStyle = 'rgba(244, 63, 94, 0.7)';
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.moveTo(x - 8, y);
                ctx.lineTo(x + 8, y);
                ctx.moveTo(x, y - 8);
                ctx.lineTo(x, y + 8);
                ctx.stroke();
            });
        }

        // Draw modulation type label (top-left)
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 16px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(modulationType, padding + 10, padding + 20);

        // Draw SNR indicator (top-right)
        const snrColor = snrDb > 15 ? '#22c55e' : snrDb > 8 ? '#eab308' : '#ef4444';
        ctx.fillStyle = snrColor;
        ctx.font = 'bold 14px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(`${snrDb.toFixed(1)} dB`, width - padding - 10, padding + 20);

        // SNR label
        ctx.fillStyle = 'rgba(255,255,255,0.4)';
        ctx.font = '10px monospace';
        ctx.fillText('SNR', width - padding - 10, padding + 35);
    }, [modulationType, snrDb, symbolCount, showIdeal, dimensions]);

    // Animation loop for continuous updates
    useEffect(() => {
        let lastTime = 0;
        const fps = 12;

        const animate = (time: number) => {
            if (time - lastTime > 1000 / fps) {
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
            className={`relative aspect-square w-full max-w-[500px] rounded-2xl overflow-hidden ${className}`}
        >
            {/* Glow effect behind canvas */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5" />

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

            {/* Scan line effect */}
            <div className="absolute inset-0 pointer-events-none bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.03)_2px,rgba(0,0,0,0.03)_4px)]" />
        </div>
    );
}
