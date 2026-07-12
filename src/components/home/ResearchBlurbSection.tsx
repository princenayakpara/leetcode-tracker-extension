export function ResearchBlurbSection() {
  return (
    <div className="mx-auto max-w-2xl py-10 text-center">
      <h2 className="text-xl font-semibold text-text-primary">The research angle</h2>
      <p className="mt-3 text-sm leading-relaxed text-text-secondary">
        Most tools that measure coding competency look only at outcomes — pass/fail, runtime, submission count.
        This project is built around a different hypothesis: the <em>process</em> behind a solution — how many
        attempts it took, how code evolved between edits, how often a solution was pasted in rather than typed —
        predicts competency more reliably than outcome data alone. Every chart on this site is a view into that
        process, captured directly from real coding sessions rather than inferred after the fact.
      </p>
      <p className="mt-4 text-xs">
        <a
          href="#"
          aria-disabled="true"
          title="Paper not yet published"
          onClick={(e) => e.preventDefault()}
          className="cursor-not-allowed text-text-secondary underline decoration-dotted underline-offset-2"
        >
          Read the paper (coming soon)
        </a>
      </p>
    </div>
  )
}
