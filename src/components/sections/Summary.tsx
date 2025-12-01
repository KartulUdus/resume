import { motion } from 'framer-motion';
import { useLanguage } from '../../app/providers/LanguageContext';
import './Summary.css';

interface SummaryProps {
  content: string;
  name: string;
}

export default function Summary({ content, name }: SummaryProps) {
  return (
    <section id="summary" className="summary">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {name}
        </motion.h2>
        <motion.div
          className="summary-content"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>
    </section>
  );
}


