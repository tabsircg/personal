export interface LegalPage {
  path: string;
  title: string;
  description: string;
  lastUpdated: string;
  sections: { title: string; content: string | string[] }[];
}
export const LEGAL_PAGES: LegalPage[] = [
  {
    path: "/privacy",
    title: "Privacy Policy",
    description:
      "How tabsircg.com collects, uses and stores your information, including analytics and Stripe payment processing.",
    lastUpdated: "February 11, 2026",
    sections: [
      {
        title: "1. Information We Collect",
        content: [
          "We collect information you provide directly: name, email address, payment information, and any details shared during project communication.",
          "We automatically collect basic usage data such as IP address, browser type, and pages visited through analytics tools. We do not sell your data to third parties.",
        ],
      },
      {
        title: "2. How We Use Your Information",
        content: [
          "To provide and improve our services and SaaS products.",
          "To process payments and send transaction-related communications.",
          "To respond to inquiries and provide customer support.",
          "To send occasional updates about our services (you can opt out at any time).",
        ],
      },
      {
        title: "3. Payment Processing",
        content:
          "Payments are processed by Stripe. We do not store your credit card details on our servers. Stripe's privacy policy governs the handling of your payment information. Visit stripe.com/privacy for details.",
      },
      {
        title: "4. Data Storage & Security",
        content: [
          "All our services and infrastructure are hosted on Hetzner, a German data center provider that is fully GDPR-compliant under EU law. Data processed through our non-cloud products is stored exclusively within the EU, ensuring it is not transferred to jurisdictions with weaker privacy standards.",
          "Hetzner maintains ISO 27001:2022 certification for information security, uses state-of-the-art encryption protocols, and undergoes regular independent security audits by TÜV Rheinland. We have a Data Processing Agreement (DPA) in place with Hetzner in accordance with Art. 28 GDPR.",
          "We implement additional security measures including HTTPS encryption across all services, access controls, and secure authentication practices. However, no method of transmission over the internet is 100% secure.",
        ],
      },
      {
        title: "5. Third-Party Services",
        content:
          "We may use third-party services that collect data under their own privacy policies. Key providers include: Stripe (payments - stripe.com/privacy), Hetzner (hosting - hetzner.com/legal/privacy-policy), and Vercel (edge delivery - vercel.com/legal/privacy-policy).",
      },
      {
        title: "6. Cookies",
        content:
          "Our website may use cookies for analytics and functionality. You can disable cookies in your browser settings, though some features may not work as intended.",
      },
      {
        title: "7. Your Rights",
        content: [
          "Under GDPR and applicable data protection laws, you have the right to access, correct, delete, or export your personal data at any time.",
          "For SaaS products, you can manage or delete your account data through the product's settings. For all other requests, contact us at hello@tabsircg.com.",
        ],
      },
      {
        title: "8. Children's Privacy",
        content:
          "Our services are not directed at individuals under 13. We do not knowingly collect personal information from children.",
      },
      {
        title: "9. Changes to This Policy",
        content:
          "We may update this privacy policy from time to time. Changes take effect upon posting to this page.",
      },
      {
        title: "10. Contact",
        content:
          "For privacy-related questions, contact us at hello@tabsircg.com.",
      },
    ],
  },
  {
    path: "/terms",
    title: "Terms of Service",
    description:
      "The terms governing web development, SaaS products and automation services provided by TabsirCG Web & AI Solutions LLC.",
    lastUpdated: "February 11, 2026",
    sections: [
      {
        title: "1. Agreement to Terms",
        content:
          "By accessing or using services provided by TabsirCG Web & AI Solutions LLC ('Company', 'we', 'us'), you agree to be bound by these Terms of Service. If you do not agree, do not use our services.",
      },
      {
        title: "2. Services",
        content: [
          "We provide web development, SaaS products, workflow automation, and related digital services. The specific scope, deliverables, and timeline for custom projects are defined in individual project agreements or proposals.",
          "For SaaS products (such as Scheduly), additional product-specific terms may apply and will be presented at the time of purchase or signup.",
        ],
      },
      {
        title: "3. Payments",
        content: [
          "All payments are processed securely through Stripe. By making a payment, you agree to Stripe's terms of service in addition to ours.",
          "For custom projects, payment terms (deposits, milestones, final payment) are outlined in the project proposal. For SaaS subscriptions, billing occurs on a recurring basis as specified at checkout.",
          "All prices are in USD unless otherwise stated.",
        ],
      },
      {
        title: "4. Intellectual Property",
        content: [
          "For custom development work, upon full payment, you receive ownership of the final deliverables unless otherwise agreed in writing.",
          "We retain the right to use general techniques, knowledge, and non-proprietary components developed during the project. We may showcase the work in our portfolio unless you request otherwise.",
          "SaaS products remain the intellectual property of TabsirCG Web & AI Solutions LLC. Your subscription grants you a license to use the product, not ownership.",
        ],
      },
      {
        title: "5. Client Responsibilities",
        content:
          "You are responsible for providing accurate information, timely feedback, and necessary access or content required for project completion. Delays caused by lack of client input may affect project timelines.",
      },
      {
        title: "6. Limitation of Liability",
        content:
          "To the maximum extent permitted by law, TabsirCG Web & AI Solutions LLC shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services or products. Our total liability shall not exceed the amount paid by you for the specific service in question.",
      },
      {
        title: "7. Termination",
        content:
          "Either party may terminate a project agreement with written notice. In case of termination, you are responsible for payment of all work completed up to the termination date. SaaS subscriptions can be cancelled at any time through your account dashboard.",
      },
      {
        title: "8. Changes to Terms",
        content:
          "We reserve the right to update these terms at any time. Changes take effect immediately upon posting. Continued use of our services constitutes acceptance of the updated terms.",
      },
      {
        title: "9. Contact",
        content:
          "For questions about these terms, contact us at hello@tabsircg.com.",
      },
    ],
  },
  {
    path: "/refund-policy",
    title: "Refund Policy",
    description:
      "Refund terms for custom development projects and SaaS subscriptions, including milestone and prorating rules.",
    lastUpdated: "February 11, 2026",
    sections: [
      {
        title: "1. Custom Development Projects",
        content: [
          "Due to the nature of custom development work, refunds are evaluated on a case-by-case basis.",
          "If work has not yet started, you may request a full refund of any deposit paid.",
          "If work is in progress, refunds are prorated based on the amount of work completed. You will receive all deliverables completed up to that point.",
          "Once a project milestone is delivered and approved, that portion is non-refundable.",
        ],
      },
      {
        title: "2. SaaS Subscriptions",
        content: [
          "You may cancel your subscription at any time. Cancellation takes effect at the end of your current billing period - you retain access until then.",
          "We do not provide partial refunds for unused time within a billing period.",
          "If you experience a critical issue that prevents you from using the product and we are unable to resolve it within a reasonable timeframe, you may request a refund for the current billing period.",
        ],
      },
      {
        title: "3. How to Request a Refund",
        content:
          "To request a refund, email us at hello@tabsircg.com with your name, the service or product in question, and the reason for your request. We aim to respond within 2 business days.",
      },
      {
        title: "4. Processing",
        content:
          "Approved refunds are processed through Stripe and returned to the original payment method. Refunds typically appear within 5-10 business days depending on your bank or card issuer.",
      },
      {
        title: "5. Disputes",
        content:
          "If you believe a charge was made in error or have a billing dispute, please contact us at hello@tabsircg.com before initiating a chargeback. We are committed to resolving issues fairly and promptly.",
      },
    ],
  },
];
