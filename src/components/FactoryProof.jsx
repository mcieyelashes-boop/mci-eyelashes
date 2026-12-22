// ─── Owner-confirmed facts ONLY ──────────────────────────────────────────────
// This section replaced a block of fabricated testimonials (invented names,
// locations, and results like "+40% reorder rate"). Do not reintroduce social
// proof here until the owner supplies real, attributable customer quotes.
//
// Confirmed and safe to state:
//   • Lashes are made in MCI's own factory in Purbalingga, together with
//     partner workshops (owner, 12 December 2026). No factory size, staff
//     count or capacity is confirmed: never state one.
//   • Live video call from the factory floor available on request
//   • Free samples on existing catalog styles; buyer covers shipping
//   • MOQ 100 pairs per style, mix and match allowed
//   • 5 working days production on 100-pair orders
// ─────────────────────────────────────────────────────────────────────────────

const proofs = [
  {
    title: 'See where it is made',
    desc: 'Book a live video call from the factory floor in Purbalingga, Indonesia, and watch lashes being made.',
  },
  {
    title: 'Test before you buy',
    desc: 'Samples of any existing catalog style are free. You only cover the shipping.',
  },
  {
    title: 'Start small',
    desc: 'Minimum order is 100 pairs per style, and you can mix and match styles to reach it.',
  },
  {
    title: 'Know your timeline',
    desc: 'A 100-pair order goes into production and ships in 5 working days.',
  },
]

export default function FactoryProof() {
  return (
    <section id="before-you-order" className="section section--alt">
      <div className="container">
        <header className="section-head">
          <div>
            <p className="eyebrow">Before you order</p>
            <h2 className="title">Check us before you commit</h2>
          </div>
          <p className="lede">
            Our lashes are made in our own factory in Purbalingga, together with partner workshops. Here is how to check us yourself, before you spend anything.
          </p>
        </header>

        <ol className="proofs" role="list">
          {proofs.map(({ title, desc }) => (
            <li key={title} className="proof">
              <h3>{title}</h3>
              <p>{desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
