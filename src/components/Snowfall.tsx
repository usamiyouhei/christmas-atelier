const layers = [
  {
    size: 1,
    duration: 20,
    opacity: 0.25,
  },
  {
    size: 2,
    duration: 13,
    opacity: 0.5,
  },
  {
    size: 4,
    duration: 8,
    opacity: 0.75,
  },
];

export default function Snowfall() {
  const snowflakes = Array.from({ length: 60 }, (_, index) => {
    const layer = layers[index % layers.length];

    const duration = layer.duration + (index % 5);

    return {
      id: index,
      left: (index * 73) % 100,
      size: layer.size,
      duration,
      opacity: layer.opacity,
      delay: -((index * 1.37) % duration),
    };
  });

  return (
    <div className="snowfall" aria-hidden="true">
      {snowflakes.map((snowflake) => (
        <span
          key={snowflake.id}
          className="snowflake"
          style={{
            left: `${snowflake.left}%`,
            width: `${snowflake.size}px`,
            height: `${snowflake.size}px`,
            opacity: snowflake.opacity,
            animationDuration: `${snowflake.duration}s`,
            animationDelay: `${snowflake.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
