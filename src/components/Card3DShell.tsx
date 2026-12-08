import { useState, type ReactNode } from "react";

interface Card3DShellProps {
  children: ReactNode;
  className?: string;
}

export function Card3DShell({ children, className = "" }: Card3DShellProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 8, ry: x * 10 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <div className="perspective-1600 w-full">
      <div
        onPointerMove={handleMove}
        onPointerLeave={resetTilt}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
        className={`preserve-3d transition-transform duration-300 ease-out ${className}`}
      >
        {children}
      </div>
    </div>
  );
}
