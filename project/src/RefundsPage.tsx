import { LegalPage, LegalSection } from '@/LegalPage';

export function RefundsPage() {
  return (
    <LegalPage
      title="Refund Policy"
      lastUpdated="November 30, 2026"
      intro="We want you to be happy with ProposalFast. This policy explains how cancellations and refunds work for the Pro Plan subscription and the Lifetime Deal."
    >
      <LegalSection title="1. Cancel Anytime">
        <p>
          You can cancel your Pro Plan subscription at any time. Cancellation stops all future billing —
          you will not be charged again after you cancel. Your Pro access stays active until the end of
          the billing period you have already paid for, then automatically reverts to the free tier.
        </p>
      </LegalSection>

      <LegalSection title="2. 7-Day Refund Window">
        <p>
          If you are not satisfied with your purchase, you can request a full refund within{' '}
          <strong>7 days of the purchase date</strong>. This applies to both new Pro Plan subscriptions
          and Lifetime Deal purchases. To request a refund, simply email us at{' '}
          <a href="mailto:sachinaik11@gmail.com" className="text-emerald-700 font-medium hover:underline">
            sachinaik11@gmail.com
          </a>{' '}
          with the email you used for the purchase.
        </p>
      </LegalSection>

      <LegalSection title="3. How Refunds Are Processed">
        <p>
          Approved refunds are issued through Dodo Payments, our payment provider, back to the original
          payment method. Please allow a few business days for the refund to appear on your statement,
          depending on your bank or card issuer.
        </p>
      </LegalSection>

      <LegalSection title="4. After a Refund">
        <p>
          Once a refund is issued, your Pro Plan or Lifetime access ends immediately and your account
          returns to the free tier. Renewal payments made after the initial 7-day window are not eligible
          for a refund, but you can cancel anytime to stop future charges.
        </p>
      </LegalSection>

      <LegalSection title="5. Questions">
        <p>
          Any questions about billing, cancellations, or refunds? We are happy to help at{' '}
          <a href="mailto:sachinaik11@gmail.com" className="text-emerald-700 font-medium hover:underline">
            sachinaik11@gmail.com
          </a>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
