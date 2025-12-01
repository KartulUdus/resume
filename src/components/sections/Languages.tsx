import { motion } from 'framer-motion';
import { useLanguage } from '../../app/providers/LanguageContext';
import { LanguageItem } from '../../domain/resume';
import './Languages.css';

interface LanguagesProps {
  items: LanguageItem[];
}

const languageFlags: Record<string, string> = {
  Estonian: '🇪🇪',
  'Eesti keel': '🇪🇪',
  English: '🇬🇧',
  'Inglise keel': '🇬🇧',
  Russian: '🇷🇺',
  'Vene keel': '🇷🇺',
};

export default function Languages({ items }: LanguagesProps) {
  const { language } = useLanguage();

  return (
    <section className="languages">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {language === 'en' ? 'Languages' : 'Keeled'}
        </motion.h2>
        <div className="languages-grid">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              className="language-item"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="language-header">
                <span className="language-flag">{languageFlags[item.name] || '🌐'}</span>
                <h3 className="language-name">{item.name}</h3>
              </div>
              <p className="language-description">{item.description}</p>
              <div className="language-level">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className={`level-dot ${i < item.level ? 'filled' : ''}`}
                  />
                ))}
                <span className="level-text">{item.level}/5</span>
              </div>
            </motion.div>
          ))}
        </div>
        <motion.p
          className="languages-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {language === 'en'
            ? "I'm comfortable working in English or Estonian."
            : 'Olen mugav töötama nii inglise kui eesti keeles.'}
        </motion.p>
      </div>
    </section>
  );
}


