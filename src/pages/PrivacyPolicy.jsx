import React from 'react';
import LegalPageLayout from '../components/LegalPageLayout';

const PRIVACY_SECTIONS = [
  {
    heading: 'Information We Collect',
    paragraphs: [
      'When you visit https://www.g6fitness360.com, submit an inquiry, book a free trial, or communicate with us via WhatsApp or other Meta platforms, we may collect personal information that you voluntarily provide.',
    ],
    items: [
      'Contact details such as your full name, email address, and phone or WhatsApp number.',
      'Inquiry and membership details, including preferred training programs, fitness goals, and messages sent through our contact form.',
      'Communication records when you interact with our official WhatsApp Business account or social media channels.',
      'Basic technical data such as browser type, device information, IP address, and pages visited for website security and performance.',
    ],
  },
  {
    heading: 'How We Use Your Information',
    paragraphs: [
      'G6 Fitness 360 uses the collected data solely to deliver and improve our fitness, wellness, and customer support services.',
    ],
    items: [
      'Responding to your inquiries, scheduling free gym trials, and assisting with membership registration.',
      'Sending service notifications, appointment confirmations, and membership updates via phone, email, or WhatsApp.',
      'Operating, maintaining, and improving our website, facilities, and member experience.',
      'Complying with applicable Indian laws, safety requirements, and Meta Platform / WhatsApp Business policies.',
    ],
  },
  {
    heading: 'Meta & WhatsApp Business Communications',
    paragraphs: [
      'If you choose to contact G6 Fitness 360 through WhatsApp, Instagram, or Facebook, your messages and phone number are processed to respond to your requests and provide customer support. We only message users who have initiated contact or opted in to receive updates from us.',
      'Interactions on Meta platforms are also governed by Meta’s Privacy Policy and WhatsApp’s Terms of Service.',
    ],
  },
  {
    heading: 'Data Sharing & Disclosure',
    paragraphs: [
      'We do not sell, rent, or trade your personal information to third parties for marketing purposes.',
    ],
    items: [
      'Trusted service providers who help operate our website or communication channels (such as hosting and messaging infrastructure) under confidentiality obligations.',
      'Legal or regulatory authorities when required to comply with applicable law, court order, or protect the safety of our members and staff.',
    ],
  },
  {
    heading: 'Cookies & Third-Party Embedded Content',
    paragraphs: [
      'Our website may use essential browser storage and third-party embeds (such as Google Maps on our Contact page and Google Fonts) to display location information and ensure proper rendering. You can control cookies through your browser settings.',
    ],
  },
  {
    heading: 'Data Retention & Security',
    paragraphs: [
      'We retain personal information only for as long as necessary to fulfill the purposes outlined in this policy, manage active memberships, or satisfy legal obligations. We apply reasonable administrative and technical safeguards to protect your data against unauthorized access or disclosure.',
    ],
  },
  {
    heading: 'Your Rights & Data Deletion Requests',
    paragraphs: [
      'You have the right to request access to, correction of, or deletion of your personal information held by G6 Fitness 360, as well as to opt out of WhatsApp or promotional communications at any time.',
      'To submit a data access or deletion request, email us at info@g6fitness360.com or support@g6fitness360.com with the subject line "Data Deletion Request" and your registered name and phone number or email. We will verify your identity and process your request within 7 business days.',
    ],
  },
  {
    heading: 'Children’s Privacy',
    paragraphs: [
      'Our online services are intended for adults and individuals aged 18 and above. Minors may only enroll in G6 Fitness 360 programs or use supervised areas with verifiable parental or guardian consent.',
    ],
  },
  {
    heading: 'Contact & Policy Updates',
    paragraphs: [
      'We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. Any updates will be posted on this page with an updated revision date.',
      'Business Name: G6 Fitness 360 | Address: G6 Fitness 360 Building, Main Road, Kondotty, Kerala 673638, India | Email: info@g6fitness360.com | Phone: +91 98765 43210.',
    ],
  },
];

const PrivacyPolicy = () => {
  return (
    <LegalPageLayout
      titleStart="Privacy"
      titleHighlight="Policy"
      subtitle="How G6 Fitness 360 collects, uses, and protects your personal information."
      lastUpdated="December 8, 2026"
      intro="G6 Fitness 360 ('we', 'our', or 'us'), located in Kondotty, Kerala, India, respects your privacy and is committed to protecting the personal data you share with us through our website (https://www.g6fitness360.com), in-person facility inquiries, and Meta / WhatsApp Business messaging channels."
      sections={PRIVACY_SECTIONS}
      crossLinkLabel="View Terms of Service"
      crossLinkTo="/terms-of-service"
    />
  );
};

export default PrivacyPolicy;
