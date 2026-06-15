/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import React, { useEffect, useState } from 'react';
// @ts-ignore
import defaultAvatar from '../assets/images/cyber_developer_portrait_1781540043926.09.25.jpeg';

interface Point {
  x: number;
  y: number;
  active: boolean;
  connections: number[];
}

export default function CircuitBackground() {
  const [points, setPoints] = useState<Point[]>([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Generate a beautiful, stable pseudo-random grid of nodes simulating a combined neural-circuit board
    const tempPoints: Point[] = [];
    const rows = 6;
    const cols = 8;
    
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Add random jitter to coordinates
        const jitterX = (Math.sin(r * 2 + c * 5) * 15);
        const jitterY = (Math.cos(c * 2 + r * 5) * 15);
        
        const x = (c + 0.5) * (100 / cols) + jitterX / 10;
        const y = (r + 0.5) * (100 / rows) + jitterY / 10;

        // Generate connections to neighbors
        const connections: number[] = [];
        const index = r * cols + c;
        
        // Connect to right
        if (c < cols - 1) connections.push(index + 1);
        // Connect to bottom
        if (r < rows - 1) connections.push(index + cols);
        // Diagonals (sometimes)
        if (r < rows - 1 && c < cols - 1 && (r + c) % 3 === 0) {
          connections.push(index + cols + 1);
        }

        tempPoints.push({
          x,
          y,
          active: Math.sin(r * 1.5 + c * 2.5) > 0.3,
          connections
        });
      }
    }
    setPoints(tempPoints);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <div 
      className="absolute inset-0 overflow-hidden pointer-events-auto bg-[#FAF8F4]"
      onMouseMove={handleMouseMove}
    >
      {/* Mesh gradients for modern technical light background feel */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-teal-100/20 blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-amber-100/15 blur-[120px]" />
      
      {/* Subtle grid layer */}
      <div 
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #1c1917 1px, transparent 1px),
            linear-gradient(to bottom, #1c1917 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Background Image Overlay with deep CSS filters, mask tracking mouse spotlight and effects */}
      <div 
        className="absolute inset-0 opacity-[0.06] bg-cover bg-center mix-blend-multiply pointer-events-none transition-all duration-1000"
        style={{ 
          backgroundImage: `url(${defaultAvatar})`,
          filter: 'grayscale(100%) contrast(140%) brightness(120%)',
          WebkitMaskImage: `radial-gradient(circle 285px at ${mousePos.x}% ${mousePos.y}%, black 0%, rgba(0,0,0,0.5) 45%, rgba(0,0,0,0.05) 100%)`,
          maskImage: `radial-gradient(circle 285px at ${mousePos.x}% ${mousePos.y}%, black 0%, rgba(0,0,0,0.5) 45%, rgba(0,0,0,0.05) 100%)`
        }}
      />

      <svg className="w-full h-full opacity-40" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="neuralGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0D9488" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#8C7853" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Connections (Circuit lines) */}
        {points.map((p, i) => 
          p.connections.map((connIdx) => {
            const target = points[connIdx];
            if (!target) return null;
            
            // Check proximity to mouse to light up specific pathways dynamically
            const dx1 = p.x - mousePos.x;
            const dy1 = p.y - mousePos.y;
            const dist1 = Math.sqrt(dx1 * dx1 + dy1 * dy1);

            const dx2 = target.x - mousePos.x;
            const dy2 = target.y - mousePos.y;
            const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);

            const isGlowing = dist1 < 22 || dist2 < 22;

            return (
              <motion.line
                key={`line-${i}-${connIdx}`}
                x1={p.x}
                y1={p.y}
                x2={target.x}
                y2={target.y}
                stroke={isGlowing ? "url(#neuralGrad)" : "rgba(140, 120, 83, 0.08)"}
                strokeWidth={isGlowing ? 0.35 : 0.12}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: (p.x + p.y) * 0.01 }}
              />
            );
          })
        )}

        {/* Signal impulses traveling on lines occasionally */}
        {points.map((p, i) => {
          if (i % 7 !== 0) return null;
          const target = points[p.connections[0]];
          if (!target) return null;

          return (
            <motion.circle
              key={`pulse-${i}`}
              r="0.3"
              fill={i % 2 === 0 ? "#0D9488" : "#8C7853"}
              cx={p.x}
              cy={p.y}
              animate={{
                cx: [p.x, target.x],
                cy: [p.y, target.y],
                opacity: [0, 0.7, 0]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeInOut"
              }}
            />
          );
        })}

        {/* Points / Nodes */}
        {points.map((p, i) => {
          const dx = p.x - mousePos.x;
          const dy = p.y - mousePos.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const activeGlow = dist < 12;

          return (
            <g key={`group-${i}`}>
              <motion.circle
                cx={p.x}
                cy={p.y}
                r={activeGlow ? 0.75 : p.active ? 0.5 : 0.25}
                fill={p.active ? (i % 2 === 0 ? "#0D9488" : "#8C7853") : "rgba(140, 120, 83, 0.15)"}
                animate={activeGlow ? {
                  scale: [1, 1.25, 1],
                  filter: ["drop-shadow(0px 0px 3px rgba(13,148,136,0.6))", "drop-shadow(0px 0px 3px rgba(140,120,83,0.6))", "drop-shadow(0px 0px 3px rgba(13,148,136,0.6))"]
                } : {}}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
