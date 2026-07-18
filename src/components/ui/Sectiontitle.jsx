export default function SectionTitle({
  title,
  subtitle,
  center = true,
}) {
  return (
    <div
      className={`mb-14 ${
        center ? "text-center" : ""
      }`}
    >
      <h2 className="text-4xl font-bold tracking-tight">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-slate-400 max-w-3xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}