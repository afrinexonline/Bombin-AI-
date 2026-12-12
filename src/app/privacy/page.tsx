import type { Metadata } from "next";
import LegalView, { A, ContactLines, type LegalSection } from "../components/legal/LegalView";

/*
 * /privacy (Step 6B). A clear starting version written for what Bombin actually does
 * today and is building. It will be reviewed by a Nigerian lawyer later.
 */

export const metadata: Metadata = {
  title: "Privacy Policy | Bombin AI",
  description: "How BOMBIN AI LTD collects, uses and protects your personal data, and the rights you have under the Nigeria Data Protection Act 2023 and the GDPR.",
  alternates: { canonical: "/privacy" },
};

const SUMMARY = [
  <>We collect only what we need to run your account, our AI sales assistant and the services you order.</>,
  <>We <strong className="font-semibold text-white">never sell</strong> your personal data.</>,
  <>Your customers&apos; chats are private to your business and are never shown to other vendors.</>,
  <>Our AI learns from your chat history only if you clearly agree.</>,
  <>You can ask to see, correct or delete your data at any time on WhatsApp or by email.</>,
];

const SECTIONS: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>
          Bombin AI is run by <strong>BOMBIN AI LTD</strong>, a company registered with the Corporate Affairs Commission (CAC),
          Nigeria. Our website is <A href="https://www.bombinai.com">www.bombinai.com</A>.
        </p>
        <p>
          This policy explains what personal data we collect, why we collect it, who helps us process it, and the choices and
          rights you have. When we say &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;Bombin&rdquo;, we mean BOMBIN AI LTD.
          When we say &ldquo;you&rdquo;, we mean anyone who visits our website, joins our waitlist, orders a service or uses our
          app.
        </p>
        <p>
          We wrote this policy with the <strong>Nigeria Data Protection Act 2023 (NDPA)</strong> in mind and, for visitors from
          Europe, the <strong>EU General Data Protection Regulation (GDPR)</strong>. For the personal data described here, BOMBIN
          AI LTD is the data controller.
        </p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <p>We only collect what we need. Depending on how you use Bombin, this can include:</p>
        <h3>Account details</h3>
        <p>
          Your name, email address and password when you create an account. Your password is stored securely by our
          log-in provider in a protected (hashed) form. We never see it.
        </p>
        <h3>Google sign-in details</h3>
        <p>
          If you choose to sign in with Google, Google shares your name, email address and profile picture with us. We never
          get your Google password.
        </p>
        <h3>Business details you enter</h3>
        <p>
          During onboarding and in your dashboard: your business name, industry, location, phone number, preferred tone for
          the AI, and your payout bank details (bank name and account number).
        </p>
        <h3>Service orders and quotes</h3>
        <p>
          When you build a price for Website Development, AI Marketing or AI Automation and confirm an order: your name, business
          name, WhatsApp number, email (if you give it), notes, the options you chose and the estimate. If you are logged in, the
          order is linked to your account so it shows in &ldquo;My orders&rdquo;.
        </p>
        <h3>Waitlist sign-ups</h3>
        <p>When you join a waitlist: your name, WhatsApp number, email (if you give it) and the apps you want.</p>
        <h3>Messages from your customers</h3>
        <p>
          When you connect a business app (WhatsApp today; Instagram, TikTok and Messenger are coming soon), messages your
          customers send to that business account are processed so our AI can read them and reply for you. This can include
          the customer&apos;s name, phone number or username, and what they write.
        </p>
        <h3>Technical data</h3>
        <p>
          Basic information sent by your device when you use our website, such as your device and browser type, IP address,
          and log data (for example, the time of a request and any errors). We use it to keep the service working and secure.
        </p>
        <h3>Small browser storage</h3>
        <p>
          A few small items saved in your browser, for example to keep you logged in and to remember choices like light or
          dark theme. See <A href="#cookies">Browser storage and cookies</A>.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How we use your data",
    body: (
      <>
        <p>We use personal data to:</p>
        <ul>
          <li>create your account, log you in and keep your account secure;</li>
          <li>provide our AI sales assistant and the services you order;</li>
          <li>prepare your quotes and contact you on WhatsApp about your orders;</li>
          <li>send account emails, such as confirming your email or resetting your password;</li>
          <li>answer your questions and give support;</li>
          <li>improve our product and fix problems;</li>
          <li>prevent fraud, spam and abuse;</li>
          <li>meet our legal duties.</li>
        </ul>
        <h3>Our legal reasons</h3>
        <p>Under the NDPA and the GDPR, we rely on these lawful bases:</p>
        <ul>
          <li>
            <strong>Contract:</strong> to give you the account, assistant and services you asked for.
          </li>
          <li>
            <strong>Consent:</strong> for example, before our AI learns from your chat history. You can withdraw consent at
            any time.
          </li>
          <li>
            <strong>Legitimate interests:</strong> to keep Bombin secure, prevent abuse and improve our product, in ways you
            would reasonably expect.
          </li>
          <li>
            <strong>Legal obligation:</strong> when the law requires us to keep or share certain information.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "ai-and-chats",
    title: "AI and your customers' chats",
    body: (
      <>
        <p>
          <strong>Your customers&apos; chats are private.</strong> They belong to your business and are never shown to other
          vendors.
        </p>
        <p>
          <strong>AI learning needs your clear consent.</strong> Our AI learns from your past chat history (for example, to
          match your tone and answers) only if you clearly agree. You can withdraw that consent at any time.
        </p>
        <p>
          To reply to your customers, our AI sends the relevant messages to an AI model provider (see{" "}
          <A href="#service-providers">Who helps us</A>) and sends the reply back through your connected app.
        </p>
        <p>
          As a vendor, you are responsible for using Bombin with your own customers in a lawful way, including telling them
          how you handle their messages where the law requires it.
        </p>
      </>
    ),
  },
  {
    id: "service-providers",
    title: "Who helps us (service providers)",
    body: (
      <>
        <p>We use trusted companies to run Bombin. They process data for us, only to provide their service:</p>
        <ul>
          <li>
            <strong>Supabase</strong>: our database and log-in system. Our servers are in the EU (Frankfurt, Germany).
          </li>
          <li>
            <strong>Vercel</strong>: hosts our website.
          </li>
          <li>
            <strong>Brevo</strong>: sends our account emails (for example, email confirmation and password reset).
          </li>
          <li>
            <strong>Google</strong>: Google sign-in, when you choose it.
          </li>
          <li>
            <strong>Meta</strong>: WhatsApp, and other Meta apps once you connect them.
          </li>
          <li>
            <strong>AI model providers</strong> (such as Google Gemini and Anthropic): to generate AI replies when AI features
            are active.
          </li>
        </ul>
        <p>
          Some of these companies (such as Google and Meta) also have their own terms and privacy policies for the accounts
          you hold with them.
        </p>
        <p>
          We may also share data if the law requires it (for example, a valid order from a court or regulator), or to protect
          the rights and safety of our users and of Bombin.
        </p>
      </>
    ),
  },
  {
    id: "no-selling",
    title: "We don't sell your data",
    body: (
      <>
        <p>
          We do <strong>not</strong> sell your personal data, and we do not share it with advertisers so they can target you.
        </p>
      </>
    ),
  },
  {
    id: "international-transfers",
    title: "Sending data outside Nigeria",
    body: (
      <>
        <p>
          Some of our service providers process data outside Nigeria (for example, in the European Union or the United
          States). When this happens, we use providers that offer recognised safeguards for international transfers, such as
          standard contractual clauses and strong security measures, as the NDPA and the GDPR require.
        </p>
      </>
    ),
  },
  {
    id: "how-long",
    title: "How long we keep data",
    body: (
      <>
        <p>We keep personal data only as long as we need it:</p>
        <ul>
          <li>
            <strong>Account and business details:</strong> while your account is open. If you ask us to delete your account,
            we delete or anonymise this data within a reasonable time.
          </li>
          <li>
            <strong>Orders and quotes:</strong> for as long as needed to deliver the service and keep proper business and tax
            records.
          </li>
          <li>
            <strong>Waitlist sign-ups:</strong> until the app you asked about launches and we have told you, or until you ask us
            to remove you.
          </li>
          <li>
            <strong>Technical and log data:</strong> for a short period, for security and fixing problems.
          </li>
        </ul>
        <p>We may keep some data longer if the law requires it or to settle a dispute.</p>
      </>
    ),
  },
  {
    id: "security",
    title: "How we protect your data",
    body: (
      <>
        <ul>
          <li>Data is encrypted in transit (HTTPS) between your device and our services.</li>
          <li>Access to personal data is limited to people and systems that need it to run Bombin.</li>
          <li>
            Our database uses row-level security, so each account can only reach its own data, and sensitive tables can only be
            reached by our own server.
          </li>
          <li>Secret keys are kept on our servers only, never in your browser.</li>
        </ul>
        <p>
          No online service can be 100% secure, but we work hard to protect your data. If a data breach puts your rights at
          risk, we will act quickly and inform you and the authorities as the law requires.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Browser storage and cookies",
    body: (
      <>
        <p>We use a small amount of browser storage (local storage) to:</p>
        <ul>
          <li>keep you logged in;</li>
          <li>remember your choices, such as light or dark theme;</li>
          <li>save your onboarding progress on your device until it is saved to your account.</li>
        </ul>
        <p>
          We do not use advertising cookies. If you choose Google sign-in, Google may set its own cookies to run its sign-in
          window. You can clear your browser storage at any time; you will then need to log in again.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <>
        <p>
          Bombin is for businesses and adults. It is <strong>not for anyone under 18</strong>, and we do not knowingly collect
          data from children. If you believe a child has given us personal data, contact us and we will delete it.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>Under the NDPA and, where it applies, the GDPR, you have the right to:</p>
        <ul>
          <li>
            <strong>access</strong> the personal data we hold about you;
          </li>
          <li>
            <strong>correct</strong> data that is wrong or incomplete;
          </li>
          <li>
            <strong>delete</strong> your data;
          </li>
          <li>
            <strong>object</strong> to, or ask us to limit, how we use your data;
          </li>
          <li>
            <strong>withdraw consent</strong> at any time, where we rely on consent;
          </li>
          <li>
            <strong>data portability</strong>: get your data in a common format, or have it sent to another provider;
          </li>
          <li>
            <strong>complain</strong> to the Nigeria Data Protection Commission (NDPC), or to your local data protection
            authority if you are in Europe.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "make-a-request",
    title: "How to make a request",
    body: (
      <>
        <p>To use any of your rights, contact us:</p>
        <ContactLines />
        <p>
          Please tell us what you would like us to do. We may ask you to confirm your identity first, to protect your data. We
          will reply within a reasonable time and within the time the law allows. Making a request is free.
        </p>
        <p>
          If you are not happy with our answer, you can complain to the Nigeria Data Protection Commission (NDPC) at{" "}
          <A href="https://ndpc.gov.ng" external>ndpc.gov.ng</A>.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <>
        <p>
          We may update this policy as Bombin grows (for example, when new apps or features launch). We will change the
          &ldquo;Last updated&rdquo; date at the top. If a change is important, we will tell you by email, WhatsApp or in the
          app before it takes effect.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <>
        <p>For any privacy or data question, contact BOMBIN AI LTD:</p>
        <ContactLines />
        <p>
          See also our <A href="/terms">Terms of Service</A>.
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalView
      eyebrow="Legal"
      title="Privacy"
      glow="Policy"
      intro="How Bombin AI collects, uses and protects your personal data, in plain words."
      summary={SUMMARY}
      sections={SECTIONS}
    />
  );
}
