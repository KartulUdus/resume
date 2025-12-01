import { motion } from 'framer-motion';
import { useLanguage } from '../../app/providers/LanguageContext';
import { InterestItem } from '../../domain/resume';
import './Interests.css';

interface InterestsProps {
  items: InterestItem[];
}

const interestIcons: Record<string, string> = {
  '3D printing': '🎨',
  '3D‑printimine': '🎨',
  'Homelabbing & Self-Hosted Infrastructure': '🖥️',
  'Kodulabor - isemajutatud serveri infrastruktuur': '🖥️',
  'Cue Sports': '🎱',
  'Piljard': '🎱',
};

const interestDescriptions: Record<string, { en: string; et: string }> = {
  '3D printing': {
    en: 'Designing and repairing household parts using Tinkercad/Blender; enjoy mesh repair and modelling.',
    et: 'Koduseid osi kujundamine ja parandamine Tinkercad/Blenderiga; meeldib mesh parandus ja modelleerimine.',
  },
  '3D‑printimine': {
    en: 'Designing and repairing household parts using Tinkercad/Blender; enjoy mesh repair and modelling.',
    et: 'Koduseid osi kujundamine ja parandamine Tinkercad/Blenderiga; meeldib mesh parandus ja modelleerimine.',
  },
  'Homelabbing & Self-Hosted Infrastructure': {
    en: 'Linux server admin, Docker, DNS/TLS, monitoring – running my own media stack and services.',
    et: 'Linuxi serverihaldus, Docker, DNS/TLS, monitooring – jooksutan oma meedia stacki ja teenuseid.',
  },
  'Kodulabor - isemajutatud serveri infrastruktuur': {
    en: 'Linux server admin, Docker, DNS/TLS, monitoring – running my own media stack and services.',
    et: 'Linuxi serverihaldus, Docker, DNS/TLS, monitooring – jooksutan oma meedia stacki ja teenuseid.',
  },
  'Cue Sports': {
    en: 'Competitive 8-ball and 9-ball; strategy and precision translate well into engineering work.',
    et: 'Võistluslik 8 pall ja 9 pall; strateegia ja täpsus sobivad hästi inseneritööga.',
  },
  'Piljard': {
    en: 'Competitive 8-ball and 9-ball; strategy and precision translate well into engineering work.',
    et: 'Võistluslik 8 pall ja 9 pall; strateegia ja täpsus sobivad hästi inseneritööga.',
  },
};

export default function Interests({ items }: InterestsProps) {
  const { language } = useLanguage();

  return (
    <section id="interests" className="interests">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {language === 'en' ? 'Outside of Work' : 'Väljaspool tööd'}
        </motion.h2>
        <div className="interests-grid">
          {items.map((item, index) => {
            const description =
              interestDescriptions[item.name]?.[language] ||
              item.keywords.join(', ');
            
            return (
              <motion.div
                key={item.id}
                className="interest-item"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="interest-icon">
                  {interestIcons[item.name] || '✨'}
                </div>
                <h3 className="interest-name">{item.name}</h3>
                <p className="interest-description">{description}</p>
                <div className="interest-keywords">
                  {item.keywords.map((keyword) => (
                    <span key={keyword} className="interest-keyword">
                      {keyword}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


