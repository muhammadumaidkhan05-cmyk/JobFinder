// A small reusable Button. "variant" picks the visual style so callers
// don't need to repeat Tailwind classes everywhere.
export default function Button({
  children,
  variant = "primary",
  className = "",
  ...rest
}) {
  const base =
    variant === "primary"
      ? "btn-primary"
      : variant === "secondary"
      ? "btn-secondary"
      : "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors";

  return (
    <button className={`${base} ${className}`} {...rest}>
      {children}
    </button>
  );
}
