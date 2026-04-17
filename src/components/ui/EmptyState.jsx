export default function EmptyState({
  icon = '📭',
  message = 'No tasks here',
  sub,
  action,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="text-4xl mb-3">{icon}</div>
      <p className="text-[15px] font-medium text-primary mb-1">{message}</p>
      {sub && <p className="text-[13px] text-tertiary mb-4">{sub}</p>}
      {action}
    </div>
  )
}
