export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-24">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          A/B Testing for AI Prompts
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Stop Guessing Which Prompt{' '}
          <span className="text-[#58a6ff]">Actually Converts</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-10">
          Run rigorous split tests on your AI prompts, track real conversions via webhook, and ship the version that drives results — not the one that feels right.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Start Testing for $49/mo
        </a>
        <p className="text-sm text-[#8b949e] mt-4">Cancel anytime. No lock-in.</p>
      </section>

      {/* Feature highlights */}
      <section className="grid sm:grid-cols-3 gap-6 mb-24">
        {[
          { title: 'Create Tests in Seconds', desc: 'Define prompt variants A and B, set your traffic split, and go live instantly.' },
          { title: 'Conversion Webhooks', desc: 'Send a single POST to our API when a user converts. We handle the attribution.' },
          { title: 'Clear Winner Detection', desc: 'Statistical significance indicators tell you exactly when to ship the winner.' },
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="text-white font-semibold mb-2">{f.title}</h3>
            <p className="text-[#8b949e] text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-24" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-4">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$49</p>
          <p className="text-[#8b949e] mb-8">/month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited A/B tests',
              'Conversion webhook API',
              'Real-time analytics dashboard',
              'Statistical significance alerts',
              'Up to 10 AI integrations',
              'Email support',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-20" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: 'How does conversion tracking work?',
              a: 'When a user completes a goal (purchase, signup, click), your backend sends a POST request to our webhook endpoint with the session ID. We automatically attribute the conversion to the correct prompt variant.',
            },
            {
              q: 'Which AI providers are supported?',
              a: 'Any provider — OpenAI, Anthropic, Gemini, or your own model. You manage the API calls; we manage the test logic and analytics.',
            },
            {
              q: 'When can I declare a winner?',
              a: 'The dashboard shows a confidence indicator. We recommend waiting for 95% statistical significance before shipping a winner, and we flag that threshold automatically.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm border-t border-[#30363d] pt-8">
        <p>&copy; {new Date().getFullYear()} AI Prompt A/B Test Runner. All rights reserved.</p>
      </footer>
    </main>
  )
}
