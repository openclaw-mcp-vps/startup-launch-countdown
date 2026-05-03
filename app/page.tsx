export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          Pre-launch Growth Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Turn Waitlist Signups Into{" "}
          <span className="text-[#58a6ff]">Viral Growth</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Build a pre-launch landing page in minutes. Capture emails, reward referrals, and unlock features automatically as your audience grows — no code required.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start for $39/mo
          </a>
          <a
            href="#pricing"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-base"
          >
            See Pricing
          </a>
        </div>
        <p className="mt-4 text-xs text-[#8b949e]">No credit card required to explore. Cancel anytime.</p>
        <div className="mt-14 grid grid-cols-3 gap-6 border border-[#21262d] rounded-xl p-6 bg-[#161b22]">
          {[
            ["3 min", "Avg. setup time"],
            ["40%", "Avg. referral rate"],
            ["10x", "List growth vs. static forms"]
          ].map(([stat, label]) => (
            <div key={label}>
              <div className="text-2xl font-bold text-[#58a6ff]">{stat}</div>
              <div className="text-xs text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#58a6ff]/40 rounded-2xl p-8 bg-[#161b22] text-center shadow-lg shadow-[#58a6ff]/5">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#58a6ff]">Growth Plan</span>
          <div className="mt-3 mb-1">
            <span className="text-5xl font-extrabold text-white">$39</span>
            <span className="text-[#8b949e] ml-1">/mo</span>
          </div>
          <p className="text-sm text-[#8b949e] mb-6">Everything you need to launch and grow</p>
          <ul className="text-sm text-left space-y-3 mb-8">
            {[
              "Unlimited landing pages",
              "Email capture + CSV export",
              "Viral referral links per subscriber",
              "Milestone-based feature unlocks",
              "Custom domain support",
              "Resend-powered transactional emails",
              "Real-time analytics dashboard"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-base"
          >
            Get Started — $39/mo
          </a>
          <p className="mt-3 text-xs text-[#8b949e]">Billed monthly. Cancel anytime.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            [
              "How does the referral system work?",
              "Each subscriber gets a unique referral link. When they share it and someone signs up, both parties move up the waitlist and unlock bonus features automatically based on configurable milestones."
            ],
            [
              "Do I need to know how to code?",
              "Not at all. LaunchLoop provides a visual builder for your landing page and handles all the referral tracking, email delivery, and milestone logic out of the box."
            ],
            [
              "Can I use my own domain?",
              "Yes. Every plan includes custom domain support. Point your DNS to LaunchLoop and your landing page will live at your own URL within minutes."
            ]
          ].map(([q, a]) => (
            <details key={q as string} className="border border-[#21262d] rounded-lg bg-[#161b22] group">
              <summary className="px-5 py-4 cursor-pointer font-semibold text-white list-none flex justify-between items-center">
                {q}
                <span className="text-[#58a6ff] text-lg group-open:rotate-45 transition-transform inline-block">+</span>
              </summary>
              <p className="px-5 pb-4 text-sm text-[#8b949e] leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} LaunchLoop. All rights reserved.
      </footer>
    </main>
  );
}
