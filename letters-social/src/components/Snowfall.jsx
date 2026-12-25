const SNOWFLAKES = Array.from({ length: 36 }, (_, index) => {
  const glyphs = ["❄", "❅", "❆", "•"];
  const left = ((index * 19 + 7) % 96) + 2;
  const size = 10 + (index % 5) * 3;
  const duration = 7.5 + (index % 7) * 1.4;
  const delay = -((index * 1.35) % 14);
  const drift = (index % 2 === 0 ? 1 : -1) * (18 + (index % 4) * 12);
  const opacity = 0.45 + (index % 5) * 0.11;

  return {
    id: index,
    glyph: glyphs[index % glyphs.length],
    left: `${left}%`,
    size: `${size}px`,
    duration: `${duration.toFixed(1)}s`,
    delay: `${delay.toFixed(2)}s`,
    drift: `${drift}px`,
    opacity: opacity.toFixed(2),
  };
});

function Snowfall({ enabled = true }) {
  if (!enabled) return null;

  return (
    <div className="snowfall-layer" aria-hidden="true">
      {SNOWFLAKES.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={{
            left: flake.left,
            fontSize: flake.size,
            opacity: flake.opacity,
            "--fall-duration": flake.duration,
            "--fall-delay": flake.delay,
            "--snow-drift": flake.drift,
          }}
        >
          {flake.glyph}
        </span>
      ))}
    </div>
  );
}

export default Snowfall;
