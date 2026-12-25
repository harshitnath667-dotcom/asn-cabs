import { useState, useCallback, type PointerEvent, type CSSProperties } from 'react';

interface TiltOptions {
  maxRotateX: number;
  maxRotateY: number;
  perspective?: number;
  translateY?: number;
  scale?: number;
  spotlightRadius?: number;
  spotlightAlpha?: number;
}

export function useCardTilt({
  maxRotateX,
  maxRotateY,
  perspective = 800,
  translateY = -3,
  scale = 1,
  spotlightRadius = 210,
  spotlightAlpha = 0.18,
}: TiltOptions) {
  const [transform, setTransform] = useState<string>('');
  const [spotPos, setSpotPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const onPointerMove = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType === 'touch') return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - y) * maxRotateX;
      const ry = (x - 0.5) * maxRotateY;
      setTransform(
        `perspective(${perspective}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(${translateY}px) scale(${scale})`
      );
      setSpotPos({ x: x * 100, y: y * 100, active: true });
    },
    [maxRotateX, maxRotateY, perspective, translateY, scale]
  );

  const onPointerLeave = useCallback(() => {
    setTransform('');
    setSpotPos((prev) => ({ ...prev, active: false }));
  }, []);

  const cardStyle: CSSProperties | undefined = transform ? { transform } : undefined;
  const spotlightStyle: CSSProperties = {
    opacity: spotPos.active ? 1 : 0,
    background: `radial-gradient(${spotlightRadius}px circle at ${spotPos.x.toFixed(1)}% ${spotPos.y.toFixed(1)}%, rgba(255,204,0,${spotlightAlpha}), transparent 72%)`,
  };

  return {
    cardStyle,
    spotlightStyle,
    handlers: {
      onPointerMove,
      onPointerLeave,
    },
  };
}
