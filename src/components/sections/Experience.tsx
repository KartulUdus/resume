import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../app/providers/LanguageContext';
import { ExperienceItem } from '../../domain/resume';
import './Experience.css';

interface ExperienceProps {
  items: ExperienceItem[];
}

export default function Experience({ items }: ExperienceProps) {
  const { language } = useLanguage();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const extractStack = (summary: string): string[] => {
    const stackMatch = summary.match(/Stack:\s*([^<]+)/i);
    if (stackMatch) {
      return stackMatch[1]
        .split(',')
        .map(s => s.trim())
        .filter(Boolean);
    }
    return [];
  };

  return (
    <section id="experience" className="experience">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {language === 'en' ? 'Experience' : 'Töökogemus'}
        </motion.h2>
        <div className="timeline">
          {items.map((item, index) => {
            const stack = extractStack(item.summary);
            const isExpanded = expandedId === item.id;
            
            return (
              <motion.div
                key={item.id}
                className="timeline-item"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <div className="experience-header">
                    <div>
                      <h3 className="experience-company">{item.company}</h3>
                      <p className="experience-position">{item.position}</p>
                      <p className="experience-meta">
                        {item.location} · {item.date}
                      </p>
                    </div>
                    {stack.length > 0 && (
                      <button
                        onClick={() => toggleExpand(item.id)}
                        className="expand-btn"
                      >
                        {isExpanded
                          ? (language === 'en' ? 'Less' : 'Vähem')
                          : (language === 'en' ? 'More' : 'Rohkem')}
                      </button>
                    )}
                  </div>
                  <div
                    className="experience-summary"
                    dangerouslySetInnerHTML={{ __html: item.summary }}
                  />
                  {isExpanded && stack.length > 0 && (
                    <motion.div
                      className="experience-stack"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                    >
                      <p className="stack-label">
                        {language === 'en' ? 'Stack:' : 'Tehnoloogiad:'}
                      </p>
                      <div className="stack-badges">
                        {stack.map((tech) => (
                          <span key={tech} className="stack-badge">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


