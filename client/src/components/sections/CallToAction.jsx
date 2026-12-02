import './CallToAction.css'

export default function CallToAction() {
  return (
    <section id="get-started" className="cta">
      <div className="container cta__inner">
        <h2>Ready to see your reading clearly?</h2>
        <p>Start your shelf in under a minute, then invite your friends. It&apos;s free.</p>
        {/* TODO: point this at the sign-up route once auth exists. */}
        <button type="button" className="btn btn--primary">Create your free shelf</button>
      </div>
    </section>
  )
}
