
export default function StatCard({ label, value, sub, accent }) {
  return (
    <div className="bg-surface border border-theme rounded-lg p-4">
      <p className="text-[11px] font-semibold uppercase tracking-widest text-tertiary mb-1">
        {label}
      </p>
      <p
        className="text-[26px] font-semibold leading-none mb-1"
        style={accent ? { color: accent } : {}}
      >
        {value}
      </p>
      {sub && <p className="text-[12px] text-tertiary">{sub}</p>}
    </div>
  )
}
