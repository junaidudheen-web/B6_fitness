import React from 'react';
import LegalPageLayout from '../components/LegalPageLayout';

const TERMS_SECTIONS = [
  {
    heading: 'Acceptance of Terms',
    paragraphs: [
      'By accessing or using the G6 Fitness 360 website (https://www.g6fitness360.com), submitting trial or membership inquiries, communicating with us on WhatsApp or Meta platforms, or using our gym and wellness facilities, you agree to be bound by these Terms of Service.',
    ],
  },
  {
    heading: 'Services & Membership Plans',
    paragraphs: [
      'G6 Fitness 360 offers gym memberships, personal training, group fitness classes, outdoor fitness, and recovery amenities including steam bath, sauna, ice bath, jacuzzi, nutrition bar, and a supervised children’s play area.',
    ],
    items: [
      'Membership fees, trial availability, class schedules, and inclusions depend on the specific plan selected (Basic, Premium, or Elite VIP) and are subject to facility policies.',
      'Memberships are personal and non-transferable unless expressly approved in writing by G6 Fitness 360 management.',
      'We reserve the right to update operating hours, equipment availability, or class schedules for maintenance or safety.',
    ],
  },
  {
    heading: 'Health, Safety & Assumption of Risk',
    paragraphs: [
      'Physical exercise and recovery therapies (such as strength training, high-intensity classes, steam, sauna, and ice baths) carry inherent physical risks. By participating, you confirm that you are medically fit to exercise or have consulted a qualified physician.',
    ],
    items: [
      'You agree to follow all safety guidelines, trainer instructions, and posted facility rules.',
      'You must inform trainers immediately of any pre-existing medical conditions, injuries, or discomfort during training or recovery sessions.',
    ],
  },
  {
    heading: 'Member & Website Conduct',
    paragraphs: [
      'All members and visitors must maintain a respectful, safe, and family-friendly environment across our facilities and digital channels.',
    ],
    items: [
      'Harassment, abusive language, misuse of equipment, or unauthorized commercial solicitation on premises or via our messaging channels is strictly prohibited.',
      'You agree not to submit false information, spam, or attempt to disrupt or gain unauthorized access to our website.',
    ],
  },
  {
    heading: 'Messaging & Electronic Communications',
    paragraphs: [
      'When you submit your contact details or message G6 Fitness 360 via WhatsApp, phone, or email, you consent to receive responses regarding your inquiry, trial booking, or membership services. You may opt out of non-essential messages at any time by replying STOP or emailing info@g6fitness360.com.',
    ],
  },
  {
    heading: 'Payments, Cancellations & Refunds',
    paragraphs: [
      'Membership fees are payable in advance according to the selected monthly or annual billing cycle. Membership freezes, cancellations, or refund requests are handled in accordance with the specific terms communicated at enrollment and applicable consumer laws.',
    ],
  },
  {
    heading: 'Intellectual Property',
    paragraphs: [
      'All branding, logos, text, graphics, layout, and media displayed on the G6 Fitness 360 website are the property of G6 Fitness 360 or its licensors and may not be copied, reproduced, or redistributed without prior written consent.',
    ],
  },
  {
    heading: 'Limitation of Liability',
    paragraphs: [
      'To the fullest extent permitted by law, G6 Fitness 360 shall not be liable for any indirect, incidental, or consequential damages arising from the use of our website or facilities, or for loss of personal belongings not secured in designated storage.',
    ],
  },
  {
    heading: 'Governing Law & Contact Information',
    paragraphs: [
      'These Terms of Service are governed by the laws of India, with jurisdiction in Kerala.',
      'For questions regarding these Terms, contact G6 Fitness 360 at G6 Fitness 360 Building, Main Road, Kondotty, Kerala 673638, email info@g6fitness360.com or support@g6fitness360.com, or call +91 98765 43210.',
    ],
  },
];

const TermsOfService = () => {
  return (
    <LegalPageLayout
      titleStart="Terms of"
      titleHighlight="Service"
      subtitle="Terms and conditions governing use of the G6 Fitness 360 website and services."
      lastUpdated="December 8, 2026"
      intro="Welcome to G6 Fitness 360. These Terms of Service govern your access to our website (https://www.g6fitness360.com), communications via Meta / WhatsApp Business channels, and use of our fitness and recovery facilities in Kondotty, Kerala, India."
      sections={TERMS_SECTIONS}
      crossLinkLabel="View Privacy Policy"
      crossLinkTo="/privacy-policy"
    />
  );
};

export default TermsOfService;
