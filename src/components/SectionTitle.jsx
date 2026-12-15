export const SectionTitle = ({ n, label, title }) => (
  <div className="mb-10">
    <p className="font-mono text-sm text-accent-soft mb-2">{n} / {label}</p>
    <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
  </div>
);
