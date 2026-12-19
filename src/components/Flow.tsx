// Architecture diagram: the signal path through a system, as boxes on one traced line.
export default function Flow({ steps }: { steps: string[] }) {
  return (
    <ol className="flex flex-col gap-0 md:flex-row md:flex-wrap md:items-stretch" aria-label="System architecture">
      {steps.map((s, i) => {
        const [head, sub] = s.split(' · ')
        return (
          <li key={s} className="flex flex-col md:flex-row md:items-center">
            <div className="border rule px-4 py-3">
              <span className="label block !text-signal">{String(i + 1).padStart(2, '0')}</span>
              <span className="block text-base">{head}</span>
              {sub && <span className="label block">{sub}</span>}
            </div>
            {i < steps.length - 1 && (
              <span aria-hidden="true" className="mx-auto h-6 w-px bg-signal md:mx-0 md:h-px md:w-8" />
            )}
          </li>
        )
      })}
    </ol>
  )
}
