/** Reused wherever a page is entirely backed by mocked data — same tone/phrasing as the
 *  "Derived from mocked verdict data" chart caption, just page-level instead of chart-level. */
export function MockDataNote() {
  return (
    <p className="mt-2 text-xs text-text-secondary">
      Showing sample data — this demo runs on mocked telemetry until the real backend is connected.
    </p>
  )
}
