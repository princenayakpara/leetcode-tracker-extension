const STEPS = [
  {
    title: 'Install the extension',
    description: 'A lightweight Chrome extension that watches your LeetCode tab.',
    icon: (
      <path
        d="M12 4v4m0 8v4m8-8h-4M8 12H4m13.66-5.66-2.83 2.83M8.17 15.17l-2.83 2.83m11.32 0-2.83-2.83M8.17 8.83 5.34 6"
        strokeLinecap="round"
      />
    ),
  },
  {
    title: 'Solve problems',
    description: 'Code as you normally would — every run, edit, and paste is captured.',
    icon: <path d="M8 9l-4 3 4 3m8-6 4 3-4 3M14 5l-4 14" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    title: 'See your process analysis',
    description: 'Attempt patterns, edit cadence, and paste behavior — visualized over time.',
    icon: (
      <path
        d="M4 19V5m0 14h16M8 15l3-4 3 3 4-6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
]

export function HowItWorksSection() {
  return (
    <div className="py-10">
      <h2 className="text-center text-xl font-semibold text-text-primary">How it works</h2>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {STEPS.map((step, i) => (
          <div key={step.title} className="relative flex flex-col items-center rounded-lg border border-border bg-surface p-6 text-center">
            <span className="absolute left-3 top-3 text-xs font-semibold text-text-secondary">{i + 1}</span>
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/10 text-accent">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="h-7 w-7">
                {step.icon}
              </svg>
            </div>
            <h3 className="mt-4 text-sm font-semibold text-text-primary">{step.title}</h3>
            <p className="mt-1 text-xs text-text-secondary">{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
