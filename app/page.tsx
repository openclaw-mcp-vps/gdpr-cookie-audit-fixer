export default function Page() {
  const faqs = [
    {
      q: "What GDPR violations does the scanner detect?",
      a: "We detect missing cookie consent banners, unlawful pre-ticked boxes, absent cookie policies, third-party trackers loaded before consent, and non-compliant cookie lifetimes."
    },
    {
      q: "How quickly do I get my compliant cookie banner?",
      a: "After purchase, your audit report and ready-to-install cookie banner code are generated within minutes. Just paste the snippet into your site."
    },
    {
      q: "Does this cover ePrivacy and CCPA as well?",
      a: "Yes. Our templates are designed to satisfy GDPR, ePrivacy Directive, and CCPA requirements so you stay covered across EU and US regulations."
    }
  ];

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          GDPR Compliance
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Auto-fix GDPR Cookie<br />
          <span className="text-[#58a6ff]">Compliance Violations</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Paste your domain, get a full cookie audit report, and receive a ready-to-install compliant cookie banner with legal documentation — in minutes.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-8 py-4 rounded-xl transition-colors duration-200"
        >
          Start Audit — $19/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. Instant access after payment.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20">
        {[
          { icon: "🔍", title: "Deep Cookie Scan", desc: "Detects all first & third-party cookies and trackers on your pages." },
          { icon: "⚖️", title: "Legal Banner Generator", desc: "Customizable, GDPR-ready consent banners you can deploy in one paste." },
          { icon: "📄", title: "Auto Legal Docs", desc: "Cookie policy and privacy notice generated for your specific domain." }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">{f.icon}</div>
            <h3 className="text-white font-semibold mb-1">{f.title}</h3>
            <p className="text-sm text-[#8b949e]">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple, Transparent Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro Plan</p>
          <p className="text-5xl font-extrabold text-white mb-1">$19</p>
          <p className="text-[#8b949e] text-sm mb-6">/month — cancel anytime</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited domain scans",
              "Full GDPR violation report",
              "Ready-to-install cookie banner",
              "Auto-generated cookie policy",
              "ePrivacy & CCPA coverage",
              "Email delivery of all assets"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-xl transition-colors duration-200"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
              <p className="text-sm text-[#8b949e]">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] pt-8 border-t border-[#21262d]">
        © {new Date().getFullYear()} GDPR Cookie Audit Fixer. Not legal advice.
      </footer>
    </main>
  );
}
