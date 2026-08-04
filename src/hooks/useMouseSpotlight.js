import { useState } from 'react';

/**
 * A custom hook to calculate cursor coordinates relative to a target container.
 * This is used to drive the CSS variables for the mouse spotlight effects.
 */
export default function useMouseSpotlight() {
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y });
  };

  return {
    x: coords.x,
    y: coords.y,
    handleMouseMove
  };
}
