// Settings for /assessment. Values left as null are TODOs for Oskar: never invent them.

export const assessmentConfig = {
  slug: "/assessment",
  storageKey: "lidtech-cpr-assessment-v1",

  /** Privacy policy page. The email gate stays disabled in production builds if this is null. */
  privacyPolicyUrl: "/privacy/" as string | null,

  /**
   * Checkout URL for Cloud Platform Readiness Checklist Pro. Set to null to hide the whole offer.
   * TODO(Oskar): replace with the Stripe checkout URL before Lemon Squeezy stops processing on
   * 2027-03-31, and update the payment provider on the privacy page at the same time.
   */
  proUrl: "https://lidtech.lemonsqueezy.com/checkout/buy/68500903-46c4-47df-9ae6-677f3a48379d" as string | null,

  discoveryCallUrl: "https://calendly.com/oskar-lidtech/introduction",

  mailerLite: {
    /**
     * Action URL from the "HTML code" embed of the "CPR Assessment (site)" form (account 2348072).
     * This form carries the cpr_* fields and adds subscribers to the "CPR Assessment" group, which
     * triggers the results email. It is never rendered; this page posts to it directly.
     * Do not use the landing-page form 7XJPTU here: it has only name and email.
     */
    formAction: "https://assets.mailerlite.com/jsonp/2348072/forms/204218347895654215/subscribe",
  },

  consentText:
    "By submitting, you get your results and occasional emails from Lidtech AB. Your scores are stored with your email so follow-up is relevant to you. Your individual answers are not sent to us. Unsubscribe any time.",
} as const;
