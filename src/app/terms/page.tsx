import type { Metadata } from "next";
import LegalView, { A, ContactLines, type LegalSection } from "../components/legal/LegalView";

/*
 * /terms (Step 6B). A clear starting version in plain words.
 * It will be reviewed by a Nigerian lawyer later.
 */

export const metadata: Metadata = {
  title: "Terms of Service | Bombin AI",
  description: "The terms for using Bombin AI: accounts, our products, quotes and orders, acceptable use, AI replies and more. Governed by the laws of Nigeria.",
  alternates: { canonical: "/terms" },
};

const SUMMARY = [
  <>Bombin is in early access: features can change, and some products are &ldquo;Coming soon&rdquo;.</>,
  <>Calculator prices are estimates. The final price and timeline are confirmed on WhatsApp before you pay anything.</>,
  <>No spam or scams. Follow the rules of WhatsApp, Meta, Instagram and TikTok.</>,
  <>Our AI can make mistakes. You stay responsible for your products, prices and promises, and you can take over any chat.</>,
  <>Your content stays yours. These terms follow the laws of Nigeria.</>,
];

const SECTIONS: LegalSection[] = [
  {
    id: "agreement",
    title: "Who we are and agreeing to these terms",
    body: (
      <>
        <p>
          Bombin AI is run by <strong>BOMBIN AI LTD</strong>, a company registered with the Corporate Affairs Commission (CAC),
          Nigeria (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;Bombin&rdquo;). Our website is{" "}
          <A href="https://www.bombinai.com">www.bombinai.com</A>.
        </p>
        <p>
          These terms apply when you use our website, create an account, use our app or order one of our services. By doing
          any of these, you agree to these terms and to our <A href="/privacy">Privacy Policy</A>. If you do not agree, please do
          not use Bombin.
        </p>
        <p>If you use Bombin for a business, you confirm that you are allowed to accept these terms for that business.</p>
      </>
    ),
  },
  {
    id: "early-access",
    title: "Early access",
    body: (
      <>
        <p>
          Bombin is in <strong>early access</strong>. We are building and improving it every week, so features, designs and
          plans may change. Some products are marked <strong>&ldquo;Coming soon&rdquo;</strong>: they are not available yet, and
          we can&apos;t promise an exact launch date.
        </p>
      </>
    ),
  },
  {
    id: "accounts",
    title: "Your account",
    body: (
      <>
        <ul>
          <li>You must be <strong>18 or older</strong> to create an account.</li>
          <li>Give accurate information and keep it up to date.</li>
          <li>Keep your log-in details safe and don&apos;t share them. You are responsible for what happens in your account.</li>
          <li>One person or business per account.</li>
          <li>Tell us straight away if you think someone else has used your account.</li>
        </ul>
      </>
    ),
  },
  {
    id: "products",
    title: "Our products",
    body: (
      <>
        <ul>
          <li>
            <strong>AI sales assistant:</strong> replies to your customers, answers questions and helps you close sales. It
            works with WhatsApp now; Instagram, TikTok and Messenger are coming soon.
          </li>
          <li>
            <strong>Website Development:</strong> websites built for your business.
          </li>
          <li>
            <strong>AI Marketing:</strong> AI content, SEO and ads.
          </li>
          <li>
            <strong>AI Automation:</strong> AI agents and automated workflows for your business.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "quotes-orders",
    title: "Quotes and orders",
    body: (
      <>
        <ul>
          <li>
            Prices shown by our price calculators are <strong>estimates</strong>, based on the options you choose.
          </li>
          <li>
            The <strong>final price and timeline are confirmed with you on WhatsApp before any payment</strong>.
          </li>
          <li>Work starts only after we both agree on the scope and the payment terms are confirmed.</li>
          <li>Any extra work outside the agreed scope will be quoted separately before we do it.</li>
        </ul>
      </>
    ),
  },
  {
    id: "payments",
    title: "Subscriptions and payments",
    body: (
      <>
        <p>
          Plan prices are as shown on our <A href="/pricing">Pricing page</A>, in Nigerian Naira (₦). Billing for subscriptions
          is not live yet. When it goes live, we will confirm the billing details (such as how and when you are charged, and how
          to cancel) before you pay anything.
        </p>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <>
        <p>When you use Bombin, you must not:</p>
        <ul>
          <li>send spam or unsolicited bulk messages;</li>
          <li>break the rules of WhatsApp/Meta, Instagram, TikTok or any other app you connect;</li>
          <li>sell illegal products or services, or run scams or misleading offers;</li>
          <li>harass, threaten or abuse anyone;</li>
          <li>use other people&apos;s data without the right to do so;</li>
          <li>try to break, overload or get around the security of Bombin.</li>
        </ul>
        <p>
          We may suspend or close accounts that break these rules, to protect our users, their customers and Bombin.
        </p>
      </>
    ),
  },
  {
    id: "third-parties",
    title: "Third-party platforms",
    body: (
      <>
        <p>
          Bombin works with apps run by other companies, such as WhatsApp and Meta, Google and TikTok. Those apps have their own
          terms and policies, and you must follow them too.
        </p>
        <p>
          We are not responsible for their outages, changes or decisions. For example, if Meta restricts or bans a WhatsApp
          number, that is Meta&apos;s decision, not ours. We will help where we reasonably can.
        </p>
      </>
    ),
  },
  {
    id: "ai-replies",
    title: "AI replies",
    body: (
      <>
        <ul>
          <li>
            Our AI works hard to give good answers, but <strong>it can make mistakes</strong>.
          </li>
          <li>
            You stay responsible for your products, prices, stock, delivery and any promises made to your customers.
          </li>
          <li>Keep your business information in Bombin up to date so the AI answers correctly.</li>
          <li>
            You can <strong>take over any chat</strong> at any time.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Your content and our brand",
    body: (
      <>
        <p>
          <strong>Our platform and brand</strong> (the Bombin AI name, logo, website, app and software) belong to BOMBIN AI LTD.
          You may not copy or reuse them without our written permission.
        </p>
        <p>
          <strong>Your content stays yours.</strong> This includes your business details, products, prices and chats. You give
          us permission to use your content only to provide and improve the service for you, as described in our{" "}
          <A href="/privacy">Privacy Policy</A>.
        </p>
        <p>
          For work we create for you (such as a website), ownership and handover are agreed in your order before work starts.
        </p>
      </>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <>
        <p>
          We provide Bombin &ldquo;as is&rdquo; during early access. We work hard to keep it running well, but we can&apos;t
          promise it will always be available or free of errors.
        </p>
        <p>As far as the law allows:</p>
        <ul>
          <li>
            we are not responsible for indirect losses, such as lost profits, lost sales or lost data, that come from using or
            not being able to use Bombin;
          </li>
          <li>
            our total responsibility to you for any claim is limited to the amount you paid us for the service in question in
            the three (3) months before the claim.
          </li>
        </ul>
        <p>Nothing in these terms limits any responsibility that cannot be limited under Nigerian law.</p>
      </>
    ),
  },
  {
    id: "ending",
    title: "Ending the service",
    body: (
      <>
        <p>
          You can stop using Bombin at any time, and you can ask us to delete your account (see our{" "}
          <A href="/privacy#make-a-request">Privacy Policy</A>).
        </p>
        <p>
          We may suspend or end your access if you break these terms, if the law requires it, or if we stop offering a
          product. Where we reasonably can, we will tell you first.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <>
        <p>
          We may update these terms as Bombin grows. We will change the &ldquo;Last updated&rdquo; date at the top. If a change
          is important, we will tell you by email, WhatsApp or in the app before it takes effect. If you keep using Bombin after
          a change, you accept the new terms.
        </p>
      </>
    ),
  },
  {
    id: "governing-law",
    title: "Governing law",
    body: (
      <>
        <p>
          These terms are governed by the <strong>laws of the Federal Republic of Nigeria</strong>. If there is a problem, please
          contact us first: we will try to solve it quickly and fairly. If we can&apos;t, the dispute will be settled under
          Nigerian law.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <>
        <p>For any question about these terms, contact BOMBIN AI LTD:</p>
        <ContactLines />
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalView
      eyebrow="Legal"
      title="Terms of"
      glow="Service"
      intro="The rules for using Bombin AI, written in plain words."
      summary={SUMMARY}
      sections={SECTIONS}
    />
  );
}
