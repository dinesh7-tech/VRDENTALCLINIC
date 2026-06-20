export function MeshBg({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div
        className="absolute inset-0 bg-mesh"
        style={{ animation: "meshMove 22s ease-in-out infinite" }}
      />
      <div className="absolute inset-0 grain" />
    </div>
  );
}

export function Particles({ count = 18 }: { count?: number }) {
  const dots = Array.from({ length: count });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((_, i) => {
        const size = 2 + (i % 4);
        const left = (i * 53) % 100;
        const top = (i * 37) % 100;
        const delay = (i % 7) * 0.6;
        const dur = 8 + (i % 6);
        return (
          <span
            key={i}
            className="absolute rounded-full bg-accent/70"
            style={{
              width: size,
              height: size,
              left: `${left}%`,
              top: `${top}%`,
              filter: "blur(0.5px)",
              animation: `float ${dur}s ease-in-out ${delay}s infinite`,
              opacity: 0.6,
            }}
          />
        );
      })}
    </div>
  );
}
