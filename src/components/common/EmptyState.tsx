export function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-slate-300 py-16 text-center text-sm text-slate-500">
      {message}
    </div>
  )
}
