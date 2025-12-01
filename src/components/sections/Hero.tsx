import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../app/providers/LanguageContext';
import './Hero.css';

const techStack = ['Node.js', 'TypeScript', 'React', 'GCP', 'PostgreSQL', 'Terraform', 'GitHub Actions'];

const labels = {
  en: {
    viewCvEt: 'View CV (ET)',
    viewCvEn: 'View CV (EN)',
    emailMe: 'Email me',
    emailCopied: 'Email copied!',
    lastUpdated: 'Last updated: 2025-01',
  },
  et: {
    viewCvEt: 'Vaata CV-d (ET)',
    viewCvEn: 'Vaata CV-d (EN)',
    emailMe: 'Saada e-kiri',
    emailCopied: 'Aadress kopeeritud!',
    lastUpdated: 'Viimati uuendatud: 2025-01',
  },
};

export default function Hero() {
  const { resumeData, language } = useLanguage();
  const t = labels[language as keyof typeof labels];
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    if (emailCopied) {
      const timer = setTimeout(() => setEmailCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [emailCopied]);

  const handleEmailClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    
    // Copy to clipboard
    try {
      await navigator.clipboard.writeText(resumeData.basics.email);
      setEmailCopied(true);
      
      // Also open mailto after a brief delay (user can cancel if they only wanted to copy)
      setTimeout(() => {
        window.location.href = `mailto:${resumeData.basics.email}`;
      }, 300);
    } catch (err) {
      console.error('Failed to copy email:', err);
      // Fallback: if clipboard fails, just open mailto
      window.location.href = `mailto:${resumeData.basics.email}`;
    }
  };

  return (
    <section className="hero">
      <div className="hero-gradient"></div>
      <div className="container">
        <div className="hero-content">
          <motion.div
            className="hero-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="hero-name">{resumeData.basics.name}</h1>
            <p className="hero-headline">{resumeData.basics.headline}</p>
            <p className="hero-location">{resumeData.basics.location}</p>
            <p className="hero-pitch">
              {language === 'en'
                ? 'Senior TypeScript/Node & React engineer with GCP pipelines and team leadership experience.'
                : 'Vanem TypeScript/Node ja React arendaja GCP torustike ja meeskonnajuhi kogemusega.'}
            </p>
            <div className="hero-tech">
              {techStack.map((tech, index) => (
                <span key={tech} className="tech-chip">
                  {tech}
                  {index < techStack.length - 1 && ' · '}
                </span>
              ))}
            </div>
          </motion.div>
          <motion.div
            className="hero-right"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="hero-avatar">
              <img src={resumeData.basics.picture.url} alt={resumeData.basics.name} />
            </div>
            <div className="hero-actions">
              <button
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = `${window.location.origin}/Derek-Maekask-resume-ee.pdf`;
                  link.target = '_blank';
                  link.rel = 'noopener noreferrer';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
                className="btn btn-primary"
              >
                {t.viewCvEt}
              </button>
              <button
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = `${window.location.origin}/Derek-Maekask-resume-en.pdf`;
                  link.target = '_blank';
                  link.rel = 'noopener noreferrer';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
                className="btn btn-primary"
              >
                {t.viewCvEn}
              </button>
              <button
                onClick={handleEmailClick}
                className={`btn btn-secondary ${emailCopied ? 'email-copied' : ''}`}
                title={emailCopied ? t.emailCopied : t.emailMe}
              >
                {emailCopied ? (
                  <>
                    <span className="check-icon">✓</span> {t.emailCopied}
                  </>
                ) : (
                  t.emailMe
                )}
              </button>
            </div>
            <p className="hero-updated">{t.lastUpdated}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}


