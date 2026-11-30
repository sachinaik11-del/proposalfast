import { LegalPage, LegalSection } from '@/LegalPage';

export function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      lastUpdated="November 30, 2026"
      intro="This Privacy Policy explains what information ProposalFast collects, how it is used, and the choices you have. We keep this policy short and honest: we collect as little as possible, and we never sell your personal data."
    >
      <LegalSection title="1. What We Collect">
        <p>
          ProposalFast is designed to work without an account, so we collect very little:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            <strong>Account email</strong> — if you create an account or contact us, we store your email
            address so we can identify you, provide support, and send service-related messages.
          </li>
          <li>
            <strong>Proposal text inputs</strong> — the client names, project types, notes, timelines,
            and prices you enter. These are used only to generate your proposals.
          </li>
          <li>
            <strong>Basic technical data</strong> — standard, short-lived technical records (such as
            request logs) needed to keep the service running and secure.
          </li>
        </ul>
        <p>We do not use third-party advertising trackers, and we do not build advertising profiles.</p>
      </LegalSection>

      <LegalSection title="2. How We Use Your Information">
        <p>
          Your proposal text inputs are sent to our AI generation service for the sole purpose of
          producing the proposal draft you asked for. Your email is used for account identification,
          billing correspondence, and support. We do not use your inputs to train public AI models, and
          we do not share them with advertisers.
        </p>
      </LegalSection>

      <LegalSection title="3. Payments">
        <p>
          All payments for the Pro Plan and the Lifetime Deal are processed securely by{' '}
          <strong>Dodo Payments</strong>, our payment provider. Your card details go directly to Dodo
          Payments' secure checkout — they are never visible to or stored by ProposalFast. We receive
          only the information needed to confirm your purchase (such as your email and subscription
          status).
        </p>
      </LegalSection>

      <LegalSection title="4. What We Never Do">
        <ul className="list-disc pl-6 space-y-1.5">
          <li>We never sell your personal data to anyone.</li>
          <li>We never rent or trade your email address.</li>
          <li>We never use your proposal content for advertising or public model training.</li>
        </ul>
      </LegalSection>

      <LegalSection title="5. Data Retention & Deletion">
        <p>
          We keep your proposal inputs only as long as needed to provide the service (for example, to
          maintain your proposal history). If you want your data deleted, email us at{' '}
          <a href="mailto:sachinaik11@gmail.com" className="text-emerald-700 font-medium hover:underline">
            sachinaik11@gmail.com
          </a>{' '}
          and we will remove it promptly.
        </p>
      </LegalSection>

      <LegalSection title="6. Your Rights">
        <p>
          Depending on where you live, you may have rights to access, correct, export, or delete your
          personal data. To exercise any of these rights, contact us at the email above — we will respond
          as quickly as we reasonably can.
        </p>
      </LegalSection>

      <LegalSection title="7. Changes to This Policy">
        <p>
          If we make material changes to this policy, we will update this page and the "last updated"
          date. Continued use of the service after changes are posted constitutes acceptance of the
          updated policy.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
