export function WindowsLogo({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M0 0h11.377v11.372H0zM12.623 0H24v11.372H12.623zM0 12.623h11.377V24H0zM12.623 12.623H24V24H12.623z" />
    </svg>
  );
}

export function BrandImg({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <img
      src={`/brand/${name}.svg`}
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      className="brand-img"
      loading="lazy"
    />
  );
}
