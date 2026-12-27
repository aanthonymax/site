import type { Metadata } from "next"
import Link from "next/link"
import { Check, CreditCard } from "lucide-react"
import { SiPaypal } from "react-icons/si"

export const metadata: Metadata = {
  title: "Collaborations",
  description:
    "Collaborate with Anthony Max on developer tools, open source, and useful products for the web.",
}

const offerings = [
  {
    name: "Repost",
    price: "$10",
    features: ["1 repost"],
  },
  {
    name: "Quote",
    price: "$20",
    features: ["1 quote post"],
  },
  {
    name: "Post",
    price: "$30",
    features: ["1 post on daily.dev, X (Twitter), and LinkedIn"],
  },
  {
    name: "Article + posts",
    price: "$70",
    features: [
      "1 article on dev.to, LinkedIn, and X (Twitter)",
      "2 posts on daily.dev, X (Twitter), and LinkedIn",
      "1 post on Hacker News",
    ],
  },
  {
    name: "Custom",
    price: null,
    features: ["Suggest your own format or idea"],
  },
]

export default function CollaborationsPage() {
  return (
    <main className="personal-container page-content collaboration-page">
      <div className="breadcrumb">
        <Link href="/">Home</Link> / Collaborations
      </div>
      <h1>Collaborations</h1>
      <p className="lead">I help share useful developer tools and projects.</p>

      <section className="content-section">
        <h2>Collaboration rates</h2>
        <div className="pricing-grid">
          {offerings.map((offer) => (
            <article className="pricing-card" key={offer.name}>
              <h3>{offer.name}</h3>
              <div className="payment-methods" aria-label="Payment methods">
                <span
                  role="img"
                  aria-label="PayPal"
                  title="PayPal"
                  tabIndex={0}
                >
                  <SiPaypal aria-hidden="true" focusable="false" />
                </span>
                <span role="img" aria-label="Card" title="Card" tabIndex={0}>
                  <CreditCard aria-hidden="true" focusable="false" />
                </span>
              </div>
              <p className="pricing-price">
                {offer.price ? (
                  <>
                    <strong>{offer.price}</strong> <span>USD · one-time</span>
                  </>
                ) : (
                  <strong>Let’s talk</strong>
                )}
              </p>
              <ul>
                {offer.features.map((feature) => (
                  <li key={feature}>
                    <Check size={16} aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
                {offer.name === "Article + posts" && (
                  <li>
                    <a href="#article-examples">See article examples</a>
                  </li>
                )}
              </ul>
              <a
                href={`mailto:aanthonymaxgithub@gmail.com?subject=${encodeURIComponent(`Collaboration: ${offer.name}`)}`}
              >
                {offer.price
                  ? `Ask about ${offer.name.toLowerCase()}`
                  : "Get in touch"}
              </a>
            </article>
          ))}
        </div>
        <p className="pricing-note">
          Payment by PayPal or card after we agree on the details. Contact me by{" "}
          <a href="mailto:aanthonymaxgithub@gmail.com?subject=Collaboration%20inquiry">
            email
          </a>{" "}
          or <a href="https://x.com/aanthonymax">on X</a>.
        </p>
      </section>

      <section className="content-section" id="article-examples">
        <h2>Article examples</h2>
        <p>Here are some articles I&apos;ve written:</p>
        <ul className="project-list">
          <li>
            <a href="https://dev.to/anthonymax/how-to-auto-approve-pull-requests-safely-testing-it-on-a-real-repo-3do">
              How to Auto-Approve Pull Requests Safely: Testing It on a Real
              Repo
            </a>
          </li>
          <li>
            <a href="https://dev.to/anthonymax/how-cursor-browseract-handles-dynamic-pages-without-brittle-selectors-dh4">
              How Cursor + BrowserAct Handles Dynamic Pages Without Brittle
              Selectors
            </a>
          </li>
          <li>
            <a href="https://dev.to/anthonymax/generative-ui-with-copilotkit-make-your-llm-agent-even-better-21cf">
              Generative UI With CopilotKit: make your LLM agent even better
            </a>
          </li>
        </ul>
        <p>
          More articles on <a href="https://x.com/aanthonymax/articles">X</a>.
        </p>
      </section>

      <section className="content-section">
        <h2>Who I&apos;ve worked with</h2>
        <p>
          <a href="https://www.getmaxim.ai/bifrost/">Bifrost</a>,{" "}
          <a href="https://www.browseract.com/">BrowserAct</a>,{" "}
          <a href="https://www.qodo.ai/">Qodo</a>,{" "}
          <a href="https://www.copilotkit.ai/">CopilotKit</a>,{" "}
          <a href="https://whitecircle.com/">White Circle</a>,{" "}
          <a href="https://monid.ai/">Monid</a>,{" "}
          <a href="https://vybe.build/">Vybe</a>,{" "}
          <a href="https://www.hud.io/">Hud</a>,{" "}
          <a href="https://apimart.ai/">APIMart</a>,{" "}
          <a href="https://overmindlab.ai/">Overmind</a>,{" "}
          <a href="https://youart.ai/">YouArt</a>, and others.
        </p>
      </section>

      <section className="content-section">
        <h2>Get in touch</h2>
        <p>
          Have a project in mind?{" "}
          <a href="mailto:aanthonymaxgithub@gmail.com?subject=Collaboration%20inquiry">
            aanthonymaxgithub@gmail.com
          </a>
          .
        </p>
      </section>
    </main>
  )
}
