'use client';

import { useRef } from 'react';
import Icon from './Icon';

// A swipeable row with arrow buttons. Works by touch, trackpad and keyboard because it is ordinary scrolling.
export default function Slider({ children, label }) {
  const row = useRef(null);
  const move = (dir) => row.current?.scrollBy({ left: dir * row.current.clientWidth * 0.8, behavior: 'smooth' });
  return (
    <div className="slider">
      <button type="button" className="slider__btn slider__btn--prev" onClick={() => move(-1)} aria-label="Previous"><Icon name="left" /></button>
      <div className="slider__row" ref={row} tabIndex={0} role="region" aria-label={label}>{children}</div>
      <button type="button" className="slider__btn slider__btn--next" onClick={() => move(1)} aria-label="Next"><Icon name="right" /></button>
    </div>
  );
}
