const ITEMS = [
  '500+ UK Skilled Worker Visas',
  '100K+ YouTube Subscribers',
  'CV Reviews \u00b7 Interview Coaching \u00b7 Job Search Strategy',
  'Clients in UK \u00b7 Canada \u00b7 Australia \u00b7 Ireland \u00b7 UAE',
]

const SEP = (
  <span className="mx-6 text-amber/35 select-none" aria-hidden="true">
    &#9670;
  </span>
)

function TrustItems() {
  return (
    <>
      {ITEMS.map((item, i) => (
        <span key={i} className="inline-flex items-center whitespace-nowrap">
          <span className="font-body text-sm font-medium text-cream/75 tracking-wide">{item}</span>
          {SEP}
        </span>
      ))}
    </>
  )
}

export function TrustBar() {
  return (
    <div
      className="relative bg-navy2 overflow-hidden"
      aria-label="Social proof highlights"
    >
      {/* Amber top-edge line */}
      <div className="amber-line" aria-hidden="true" />

      {/* Marquee content */}
      <div className="py-5">
        {/* Accessible list for screen readers */}
        <ul className="sr-only" aria-label="Achievements">
          {ITEMS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        {/* Visual marquee */}
        <div className="flex animate-marquee" aria-hidden="true">
          <TrustItems />
          <TrustItems />
        </div>
      </div>

      {/* Amber bottom-edge line */}
      <div className="amber-line" aria-hidden="true" />
    </div>
  )
}
