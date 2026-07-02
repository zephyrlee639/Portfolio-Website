'use client';

import { useRef } from 'react';

type MagneticDisciplineListProps = {
  items: string[];
};

export function MagneticDisciplineList({ items }: MagneticDisciplineListProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const frameRef = useRef<number>(0);

  const reset = () => {
    const list = listRef.current;
    if (!list) return;

    list.querySelectorAll<HTMLLIElement>('li').forEach((item) => {
      item.style.setProperty('--mx', '0px');
      item.style.setProperty('--my', '0px');
      item.style.setProperty('--pull', '0');
    });
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLOListElement>) => {
    const list = listRef.current;
    if (!list) return;

    window.cancelAnimationFrame(frameRef.current);
    frameRef.current = window.requestAnimationFrame(() => {
      list.querySelectorAll<HTMLLIElement>('li').forEach((item) => {
        const rect = item.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = event.clientX - centerX;
        const dy = event.clientY - centerY;
        const distance = Math.hypot(dx, dy);
        const pull = Math.max(0, 1 - distance / 190);
        const magneticX = dx * 0.2 * pull;
        const magneticY = dy * 0.34 * pull;

        item.style.setProperty('--mx', `${magneticX.toFixed(2)}px`);
        item.style.setProperty('--my', `${magneticY.toFixed(2)}px`);
        item.style.setProperty('--pull', pull.toFixed(3));
      });
    });
  };

  return (
    <ol
      ref={listRef}
      className="dashboard-magnet-list"
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
    >
      {items.map((item, index) => (
        <li key={item}>
          <em>{String(index + 1).padStart(2, '0')}</em>
          <i />
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}
