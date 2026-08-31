import React, { useEffect, useRef } from 'react';

export const Confetti: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const colors = ['#10B981', '#a73400', '#ffb59c', '#cc4911', '#007abf', '#FBBF24'];
    const particleCount = 45;

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      const size = Math.floor(Math.random() * 6) + 6;
      const isCircle = Math.random() > 0.5;

      particle.className = `absolute pointer-events-none ${isCircle ? 'rounded-full' : 'rounded-sm'}`;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      particle.style.left = '50%';
      particle.style.top = '30%';
      particle.style.zIndex = '40';

      const angle = Math.random() * Math.PI * 2;
      const velocity = 80 + Math.random() * 180;
      const tx = Math.cos(angle) * velocity;
      const ty = Math.sin(angle) * velocity - 90;
      const rot = Math.random() * 720 - 360;

      const animation = particle.animate(
        [
          { transform: 'translate(-50%, -50%) scale(1) rotate(0deg)', opacity: 1 },
          { transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(0.4) rotate(${rot}deg)`, opacity: 0 }
        ],
        {
          duration: 1200 + Math.random() * 1000,
          easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
          fill: 'forwards'
        }
      );

      container.appendChild(particle);
      animation.onfinish = () => {
        particle.remove();
      };
    }
  }, []);

  return <div ref={containerRef} className="fixed inset-0 pointer-events-none overflow-hidden z-40" aria-hidden="true" />;
};
