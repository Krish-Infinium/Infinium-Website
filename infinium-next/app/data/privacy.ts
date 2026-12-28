/**
 * Official Infinium Solution Privacy Policy content.
 * Source: https://www.infinium-solution.com/wordpress/privacy/
 *
 * Original legal wording is preserved intact. Any legacy discrepancies present on
 * the source page (duplicate bullets, legacy India office street address, or
 * omission of Germany / Updated Date) are documented in WEBSITE_COMPARISON_REPORT.md.
 */

export type PrivacySection = {
  id: string;
  heading: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
  cookies?: readonly { name: string; purpose: string }[];
  isContactSection?: boolean;
};

export const privacyMeta = {
  title: "Privacy Policy",
  description:
    "Read the official Infinium Solution Privacy Policy, covering GDPR compliance, information collection, data protection, opt-out rights, cookies, analytics, and retention.",
};

export const privacyHero = {
  eyebrow: "Legal & Compliance",
  title: "Privacy Policy",
  description:
    "Infinium Solution understands how important your privacy is, and we take care of the information we collect.",
};

export const privacyOutline = [
  { label: "What information we collect", href: "#information-we-collect" },
  { label: "What we use your information for", href: "#for-what-we-use" },
  { label: "How do we use your information", href: "#how-we-use" },
  { label: "How do we protect your information", href: "#how-we-protect" },
  { label: "Do we disclose any information to Third parties", href: "#third-party-disclosure" },
  { label: "How to Opt Out", href: "#how-to-opt-out" },
  { label: "Contacting Us", href: "#contacting-us" },
  { label: "Your consent", href: "#your-consent" },
  { label: "Changes to this privacy policy", href: "#changes-to-policy" },
  { label: "Cookies (List of cookies)", href: "#cookies" },
  { label: "Analytics Information", href: "#analytics-information" },
  { label: "Time data is kept", href: "#time-data-is-kept" },
] as const;

export const privacyIntroSections: readonly PrivacySection[] = [
  {
    id: "about-gdpr",
    heading: "About GDPR",
    paragraphs: [
      "On May 25, 2018, a new data privacy law, called the General Data Protection Regulation (GDPR), took effect in the European Union (EU). The GDPR expands privacy rights granted to EU individuals.",
    ],
  },
  {
    id: "overview",
    heading: "Overview",
    paragraphs: [
      "Infinium Solution understands how important your privacy is, and we take care of the information we collect",
    ],
  },
];

export const privacyBodySections: readonly PrivacySection[] = [
  {
    id: "information-we-collect",
    heading: "What information do we collect from visitors visiting infinum-solution.com?",
    paragraphs: [
      "Infiniumsolution collects personally identifiable information from you. When you register for an account on our site, subscribe to our newsletter, request a quote or through any other channel, you may be asked to provide details like your name, company name, e-mail address, mailing address, phone number.",
      "However, you may visit our site anonymously. When you consent for privacy policy, we store IP Address, The date and time of the consent, and the details of the browser you use to visit our websites.",
      "As you navigate the Websites, certain passive information may also be collected, including Internet Protocol addresses, cookies, navigational data, the browser software you use, your operating system, the date and time you access our Websites.",
    ],
  },
  {
    id: "for-what-we-use",
    heading: "For what do we use the information we collect?",
    paragraphs: [
      "We collect information from you when you fill out a form or enter information on our site. We use the information we collect.",
      "Like your email address, to interact with you directly. For example, we may send you a notification to let you know about upcoming trends, changes or improvements to our services, or important technological developments and events that could affect websites and web services. To improve our website based on the information and feedback we receive from our customers.",
      "To identify you as a contracting party.",
    ],
  },
  {
    id: "how-we-use",
    heading: "How do we use your information?",
    paragraphs: [
      "Infiniumsolution collects information from you when you register an account, fill up and send us information using the contact us form on our website, sign up for our newsletter, explore the website or use certain other features of our website in the following ways:",
    ],
    bullets: [
      "Your information helps us provide you with better services in response to your customer service requests.",
      "To administer a contest, promotion, survey or other site feature.",
      "To send emails in response to a request we receive from you.",
      "To send you information about additional products and services we provide.",
      "In response to inquiries and other questions, we receive from you.",
      "In response to inquiries and other questions, we receive from you.",
    ],
  },
  {
    id: "how-we-protect",
    heading: "How do we protect your information?",
    paragraphs: [
      "To ensure integrity, all data transits are encrypted to align with best practices for protecting confidentiality and data integrity. E.g. all browsing is transmitted via Secure Socket Layer (SSL) technology. We implement a variety of security measures to maintain the safety of your personal information when you enter, submit, or access your personal information. Your information is stored on our database.",
    ],
  },
  {
    id: "third-party-disclosure",
    heading: "Do we disclose any information to Third Parties?",
    paragraphs: [
      "Infiniumsolution does not sell, rent, or share your personal identifiable information to outside parties.",
      "Legally required disclosure – Infiniumsolution will not disclose the customers data to law enforcement except when instructed by you or where it is required by law. When governments make a lawful demand for customer data from Infiniumsolution strives to limit the disclosure. Infiniumsolution will only release specific data mandated by the relevant legal demand.",
    ],
  },
  {
    id: "how-to-opt-out",
    heading: "How to Opt Out",
    paragraphs: ["You have the right to ask us"],
    bullets: [
      "Not to process your personal information.",
      "Correct any personal information that is incorrect or outdated.",
      "Remove your personal information when you wish us to delete your information after we have no necessary need to keep it.",
      "Stop sending you marketing materials and promotions.",
      "Stop sending you marketing materials and promotions.",
    ],
  },
  {
    id: "contacting-us",
    heading: "Contacting Us",
    paragraphs: [
      "If you have any questions regarding this Privacy Policy, you may contact us using the information below.",
    ],
    isContactSection: true,
  },
  {
    id: "your-consent",
    heading: "Your Consent",
    paragraphs: [
      "We encourage you to read this Privacy Policy in its entirety before submitting any Personal Information.",
    ],
  },
  {
    id: "changes-to-policy",
    heading: "Changes to this privacy policy",
    paragraphs: [
      "Infiniumsolution has the discretion to update this privacy policy at any time. When we do, we will revise the updated date at the bottom of this page.",
      "We encourage Users to check this page for any changes frequently, to stay informed about how we are helping to protect the personal information we collect.",
      "You acknowledge and agree that it is your responsibility to review this privacy policy periodically and become aware of modifications.",
    ],
  },
  {
    id: "cookies",
    heading: "Cookies",
    paragraphs: [
      "Cookies are small files of information, which save specific information about your visit. Cookies are used to assist in producing overall site visitor statistics. Cookies, by themselves, cannot be used to find out the identity of any user. Even if our website assigns a cookie when you visit it, we will never know who you are unless you specifically tell us who you are by filling out a contact form.",
      "A clear cookie policy notice has been added to our page and will reappear on your screen once cookies have expired.",
    ],
  },
  {
    id: "list-of-cookies",
    heading: "List of Cookies",
    cookies: [
      {
        name: "Website cookie",
        purpose: "Necessary cookie are required to make a website usable by enabling basic functions.",
      },
      {
        name: "Google Analytics",
        purpose: "To analyze traffic and monitor site performance.",
      },
    ],
  },
  {
    id: "analytics-information",
    heading: "Analytics Information",
    paragraphs: [
      "Infiniumsolution may use Google Analytics to collect information regarding visitor behavior. This analytics data is not tied to any Personal Information.",
    ],
  },
  {
    id: "time-data-is-kept",
    heading: "Time data is kept",
    paragraphs: [
      "We have to keep your information for as long as it is necessary to complete our obligations under any contract made.",
      "Cookie data are saved for up to 12 Months.",
    ],
  },
];

export const privacySourceContactLines = [
  "Infiniumsolution India – Rajyash Riverium, South Vasana, Ahmedabad.",
  "Infiniumsolution UK – 2, Mitcham Walk, Aylesbury HP19 9HF, London, United Kingdom",
] as const;

export const privacyOptOutClosing =
  "After you have consented to Infiniumsolution processing your personal Information, you may withdraw that consent at any time. For that please drop us an email at";
