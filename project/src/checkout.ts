export type CheckoutPlan = 'pro' | 'lifetime';

export const CHECKOUT_LINKS: Record<CheckoutPlan, string> = {
  pro: 'https://checkout.dodopayments.com/buy/pdt_0NsgZG64ARoWjBsDx2Bqu?quantity=1',
  lifetime: 'https://checkout.dodopayments.com/buy/pdt_0NsgaEPFFPubBB8BRSGds?quantity=1',
};

export function openCheckout(plan: CheckoutPlan): void {
  window.open(CHECKOUT_LINKS[plan], '_blank', 'noopener,noreferrer');
}