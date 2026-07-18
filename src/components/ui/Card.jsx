export default function Card({
  children,
  className = "",
}) {
  return (
    <div
      className={`
        rounded-3xl
        border
        border-slate-800
        bg-slate-900/60
        backdrop-blur-lg
        p-6
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-blue-500
        hover:shadow-xl
        ${className}
      `}
    >
      {children}
    </div>
  );
}