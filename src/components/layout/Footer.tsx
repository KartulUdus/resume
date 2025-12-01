import { motion } from 'framer-motion';
import { useLanguage } from '../../app/providers/LanguageContext';
import './Footer.css';

export default function Footer() {
  const { resumeData, language } = useLanguage();

  const labels = {
    en: {
      contact: 'Contact',
      openToRoles: "I'm open to senior engineering or tech lead roles in Estonia / remote EU.",
      builtWith: 'Built with React & TypeScript',
      deployed: 'Deployed via GitHub Actions to GitHub Pages',
      poweredBy: 'Content powered by',
      downloadJson: 'Download JSON CV',
    },
    et: {
      contact: 'Kontakt',
      openToRoles: 'Olen avatud vanema inseneri või tehnilise juhi rollidele Eestis / kaugtöö EU-s.',
      builtWith: 'Ehitatud React & TypeScript-iga',
      deployed: 'Juurutatud GitHub Actions-iga GitHub Pages-ile',
      poweredBy: 'Sisu põhineb',
      downloadJson: 'Laadi alla JSON CV',
    },
  };

  const t = labels[language];

  const copyEmail = () => {
    navigator.clipboard.writeText(resumeData.basics.email);
    // Could add a toast notification here
  };

  return (
    <footer id="contact" className="footer">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {t.contact}
        </motion.h2>
        <div className="footer-content">
          <div className="footer-contact">
            <div className="contact-item">
              <span className="contact-label">Email:</span>
              <div className="contact-value">
                <a href={`mailto:${resumeData.basics.email}`}>
                  {resumeData.basics.email}
                </a>
                <button onClick={copyEmail} className="copy-btn" title="Copy email">
                  📋
                </button>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-label">Phone:</span>
              <a href={`tel:${resumeData.basics.phone}`}>{resumeData.basics.phone}</a>
            </div>
            <div className="contact-item">
              <span className="contact-label">Location:</span>
              <span>{resumeData.basics.location}</span>
            </div>
            <div className="contact-profiles">
              {resumeData.sections.profiles.items.map((profile) => (
                <a
                  key={profile.id}
                  href={profile.url.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-link"
                >
                  {profile.network}
                </a>
              ))}
            </div>
          </div>
          <p className="footer-note">{t.openToRoles}</p>
        </div>
        <div className="footer-bottom">
          <div className="footer-tech">
            <span>{t.builtWith}</span>
            <span>·</span>
            <span>{t.deployed}</span>
            <span>·</span>
            <span>
              {t.poweredBy} <code>resume.json</code>
            </span>
          </div>
          <div className="footer-links">
            <a
              href={`/resume_${language}.json`}
              download
              className="footer-link"
            >
              {t.downloadJson}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}


