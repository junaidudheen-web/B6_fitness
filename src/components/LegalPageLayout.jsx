import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './LegalPageLayout.css';

/**
 * Shared layout for legal and policy pages (Privacy Policy, Terms of Service).
 */
const LegalPageLayout = ({
  titleStart,
  titleHighlight,
  subtitle,
  lastUpdated,
  intro,
  sections,
  crossLinkLabel,
  crossLinkTo,
}) => {
  return (
    <div className="legal-page">
      <section
        className="legal-page-header"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop')",
        }}
      >
        <div className="legal-header-overlay"></div>
        <div className="container legal-header-content">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {titleStart} <span className="text-primary">{titleHighlight}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {subtitle}
          </motion.p>
          <span className="legal-updated">Last Updated: {lastUpdated}</span>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="legal-content-wrapper">
            <div className="glass-card legal-intro-card">
              <p>{intro}</p>
            </div>

            <div className="legal-sections">
              {sections.map((section, idx) => (
                <article key={idx} className="glass-card legal-section-card">
                  <h2>
                    {idx + 1}. {section.heading}
                  </h2>
                  {section.paragraphs?.map((text, pIdx) => (
                    <p key={pIdx}>{text}</p>
                  ))}
                  {section.items && (
                    <ul className="legal-section-list">
                      {section.items.map((item, iIdx) => (
                        <li key={iIdx}>{item}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>

            <div className="glass-card legal-contact-box">
              <div>
                <h3>Questions About This Policy?</h3>
                <p>
                  Contact G6 Fitness 360 at info@g6fitness360.com or +91 98765 43210.
                </p>
              </div>
              <div className="legal-contact-links">
                <Link to={crossLinkTo} className="btn btn-outline">
                  {crossLinkLabel}
                </Link>
                <Link to="/contact" className="btn btn-primary">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LegalPageLayout;
