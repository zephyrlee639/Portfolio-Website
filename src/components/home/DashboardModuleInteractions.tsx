'use client';

import type { PointerEvent, ReactNode } from 'react';
import { useEffect, useRef } from 'react';

type PendingPointer = {
  module: HTMLElement;
  clientX: number;
  clientY: number;
};

export function DashboardModuleInteractions({ children }: { children: ReactNode }) {
  const activeRef = useRef<HTMLElement | null>(null);
  const pendingRef = useRef<PendingPointer | null>(null);
  const frameRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
  }, []);

  const reset = (module: HTMLElement | null) => {
    if (!module) return;
    module.style.setProperty('--pointer-x', '0');
    module.style.setProperty('--pointer-y', '0');
    module.style.setProperty('--pointer-active', '0');
    module.style.setProperty('--pointer-x-sm', '0px');
    module.style.setProperty('--pointer-y-sm', '0px');
    module.style.setProperty('--pointer-x-md', '0px');
    module.style.setProperty('--pointer-y-md', '0px');
    module.style.setProperty('--pointer-x-lg', '0px');
    module.style.setProperty('--pointer-y-lg', '0px');
    module.style.setProperty('--pointer-x-sm-neg', '0px');
    module.style.setProperty('--pointer-y-sm-neg', '0px');
    module.style.setProperty('--pointer-x-md-neg', '0px');
    module.style.setProperty('--pointer-y-md-neg', '0px');
    module.classList.remove('is-pointer-active');
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const target = event.target as Element;
    const module = target.closest<HTMLElement>('.dashboard-module');
    if (!module) return;

    if (activeRef.current !== module) {
      reset(activeRef.current);
      activeRef.current = module;
      module.style.setProperty('--pointer-active', '1');
      module.classList.add('is-pointer-active');
    }

    pendingRef.current = { module, clientX: event.clientX, clientY: event.clientY };
    if (frameRef.current !== null) return;

    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      const pending = pendingRef.current;
      if (!pending) return;
      const rect = pending.module.getBoundingClientRect();
      const x = ((pending.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const y = ((pending.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      const safeX = Math.max(-1, Math.min(1, x));
      const safeY = Math.max(-1, Math.min(1, y));
      pending.module.style.setProperty('--pointer-x', safeX.toFixed(3));
      pending.module.style.setProperty('--pointer-y', safeY.toFixed(3));
      pending.module.style.setProperty('--pointer-x-sm', `${(safeX * 3).toFixed(2)}px`);
      pending.module.style.setProperty('--pointer-y-sm', `${(safeY * 3).toFixed(2)}px`);
      pending.module.style.setProperty('--pointer-x-md', `${(safeX * 7).toFixed(2)}px`);
      pending.module.style.setProperty('--pointer-y-md', `${(safeY * 7).toFixed(2)}px`);
      pending.module.style.setProperty('--pointer-x-lg', `${(safeX * 12).toFixed(2)}px`);
      pending.module.style.setProperty('--pointer-y-lg', `${(safeY * 12).toFixed(2)}px`);
      pending.module.style.setProperty('--pointer-x-sm-neg', `${(-safeX * 3).toFixed(2)}px`);
      pending.module.style.setProperty('--pointer-y-sm-neg', `${(-safeY * 3).toFixed(2)}px`);
      pending.module.style.setProperty('--pointer-x-md-neg', `${(-safeX * 7).toFixed(2)}px`);
      pending.module.style.setProperty('--pointer-y-md-neg', `${(-safeY * 7).toFixed(2)}px`);
    });
  };

  const handlePointerLeave = () => {
    reset(activeRef.current);
    activeRef.current = null;
    pendingRef.current = null;
  };

  return (
    <div
      className="dashboard-module-interactions"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {children}
    </div>
  );
}
