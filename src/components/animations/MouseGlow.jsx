import { useEffect, useRef } from 'react';
import { useMousePosition } from '../../hooks/useMousePosition';

export default function MouseGlow() {
  const glowRef = useRef(null);
  const mouse = useMousePosition();

  useEffect(() => {
    if (glowRef.current) {
      glowRef.current.style.transform = `translate(${mouse.x - 250}px, ${mouse.y - 250}px)`;
    }
  }, [mouse]);

  return (
    <div
      ref={glowRef}
      className="fixed top-0 left-0 w-[500px] h-[500px] pointer-events-none z-[1] transition-transform duration-100 ease-out"
      style={{
        background: 'radial-gradient(circle, rgba(0, 240, 255, 0.08) 0%, rgba(168, 85, 247, 0.04) 40%, transparent 70%)',
        borderRadius: '50%',
        willChange: 'transform',
      }}
    />
  );
}
