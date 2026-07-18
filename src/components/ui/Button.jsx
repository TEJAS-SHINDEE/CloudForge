export default function Button({
  children,
  variant = "primary",
}) {
  const styles = {
    primary:
      "bg-blue-600 hover:bg-blue-700 text-white",

    secondary:
      "border border-slate-700 hover:border-blue-500 text-white",

    ghost:
      "hover:bg-slate-800 text-slate-300",
  };

  return (
    <button
      className={`
        px-6
        py-3
        rounded-xl
        font-medium
        transition-all
        duration-300
        ${styles[variant]}
      `}
    >
      {children}
    </button>
  );
}