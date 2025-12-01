import { motion } from 'framer-motion';
import { useLanguage } from '../../app/providers/LanguageContext';
import { SkillItem } from '../../domain/resume';
import './Skills.css';

interface SkillsProps {
  items: SkillItem[];
}

export default function Skills({ items }: SkillsProps) {
  const { language } = useLanguage();

  const engineeringSkills = items.filter(
    (skill) =>
      skill.name.includes('Backend') ||
      skill.name.includes('Frontend') ||
      skill.name.includes('Cloud') ||
      skill.name.includes('Data') ||
      skill.name.includes('Mobile') ||
      skill.name.includes('Mobiil')
  );

  const leadershipSkills = items.filter((skill) =>
    skill.name.includes('Leadership') || skill.name.includes('Juhtimine')
  );

  return (
    <section id="skills" className="skills">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {language === 'en' ? 'Skills' : 'Oskused'}
        </motion.h2>
        <div className="skills-grid">
          <div className="skills-column">
            <h3 className="skills-column-title">
              {language === 'en' ? 'Engineering' : 'Arendus'}
            </h3>
            {engineeringSkills.map((skill, index) => (
              <motion.div
                key={skill.id}
                className="skill-item"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="skill-header">
                  <h4 className="skill-name">{skill.name}</h4>
                  <span className="skill-level">{skill.level}/5</span>
                </div>
                <p className="skill-description">{skill.description}</p>
                <div className="skill-bar">
                  <motion.div
                    className="skill-bar-fill"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(skill.level / 5) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                  />
                </div>
                <div className="skill-keywords">
                  {skill.keywords.map((keyword) => (
                    <span key={keyword} className="skill-keyword">
                      {keyword}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
          <div className="skills-column">
            <h3 className="skills-column-title">
              {language === 'en' ? 'Leadership & Delivery' : 'Juhtimine ja tarne'}
            </h3>
            {leadershipSkills.map((skill, index) => (
              <motion.div
                key={skill.id}
                className="skill-item"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="skill-header">
                  <h4 className="skill-name">{skill.name}</h4>
                  <span className="skill-level">{skill.level}/5</span>
                </div>
                <p className="skill-description">{skill.description}</p>
                <div className="skill-bar">
                  <motion.div
                    className="skill-bar-fill"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(skill.level / 5) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                  />
                </div>
                <div className="skill-keywords">
                  {skill.keywords.map((keyword) => (
                    <span key={keyword} className="skill-keyword">
                      {keyword}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


