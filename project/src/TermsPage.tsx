import { LegalPage, LegalSection } from '@/LegalPage';

export function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      lastUpdated="November 30, 2026"
      intro="These Terms and Conditions govern your use of ProposalFast, an AI-powered proposal generation service operated by Sachin Suresh Naik, Gandhidham, Gujarat 370201, India. By accessing or using ProposalFast, you agree to be bound by these terms."
    >
      <LegalSection title="1. About the Service">
        <p>
          ProposalFast is a software-as-a-service (SaaS) tool that turns the project notes you provide
          into formatted, AI-generated proposal drafts. The service is provided via our website and may
          be accessed without an account for the free tier, subject to the usage limits described on our
          pricing page.
        </p>
      </LegalSection>

      <LegalSection title="2. Operator & Contact">
        <p>
          ProposalFast is operated by Sachin Suresh Naik, Gandhidham, Gujarat 370201, India. For any
          questions about these terms or the service, contact us at{' '}
          <a href="mailto:sachinaik11@gmail.com" className="text-emerald-700 font-medium hover:underline">
            sachinaik11@gmail.com
          </a>.
        </p>
      </LegalSection>

      <LegalSection title="3. Subscriptions & Billing">
        <p>
          ProposalFast offers a paid monthly subscription (the Pro Plan) and a one-time lifetime purchase,
          processed securely through our payment provider, Dodo Payments. Subscription billing recurs
          monthly on the date of your original purchase until you cancel. You may cancel at any time;
          cancellation stops future charges but does not retroactively refund amounts already billed,
          except as described in our Refund Policy.
        </p>
        <p>
          Prices are shown in US dollars and may be updated from time to time. Any price change will not
          affect your current billing cycle; it will apply from your next renewal.
        </p>
      </LegalSection>

      <LegalSection title="4. Acceptable Use">
        <p>
          You agree not to use ProposalFast to create content that is unlawful, fraudulent, defamatory,
          harassing, or infringing of others' rights. You agree not to:
        </p>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>Resell, sublicense, or provide service access to third parties without written permission.</li>
          <li>Attempt to circumvent usage limits, reverse-engineer the service, or scrape the platform.</li>
          <li>Use automated systems, bots, or scripts to access the service outside its normal interface.</li>
          <li>Upload malicious code or interfere with the service's operation or other users' access.</li>
        </ul>
        <p>
          We may suspend or terminate access if you violate these rules, without prejudice to any other
          remedies available.
        </p>
      </LegalSection>

      <LegalSection title="5. AI-Generated Proposals — No Guarantee">
        <p>
          Proposals produced by ProposalFast are AI-generated drafts based on the text you provide. They
          are intended as a starting point only. We make <strong>no guarantee</strong> that any proposal
          will be accurate, complete, fit for a particular purpose, or result in winning a client, a
          contract, or any business outcome. You are solely responsible for reviewing, editing, and
          verifying any proposal before sending it to a client.
        </p>
      </LegalSection>

      <LegalSection title="6. Your Content">
        <p>
          You retain ownership of the notes, client names, and other text you enter into ProposalFast.
          You grant us a limited license to process that input solely to generate your proposals and
          operate the service. We do not claim ownership of your generated proposals.
        </p>
      </LegalSection>

      <LegalSection title="7. Disclaimers & Limitation of Liability">
        <p>
          The service is provided "as is" and "as available" without warranties of any kind, express or
          implied. To the maximum extent permitted by law, ProposalFast and its operator shall not be
          liable for any indirect, incidental, special, or consequential damages, or for any loss of
          profits, revenue, data, or business opportunities arising from your use of the service.
        </p>
      </LegalSection>

      <LegalSection title="8. Changes to These Terms">
        <p>
          We may update these terms from time to time. Material changes will be reflected on this page
          with a new "last updated" date. Continued use of the service after changes are posted
          constitutes acceptance of the updated terms.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
