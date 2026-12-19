export default function Snowfall() {
  const snowflakes = Array.from({ length: 40 }, (_, index) => ({
    id: index,
    left: (index * 73) % 100,
    size: 2 + (index % 4),
    duration: 8 + (index % 12),
    delay: -(index * 0.7),
  }));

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
            animationDuration: `${snowflake.duration}s`,
            animationDelay: `${snowflake.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
