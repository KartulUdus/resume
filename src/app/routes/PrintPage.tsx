import { useParams } from 'react-router-dom';
import { useLanguage } from '../providers/LanguageContext';
import { Language } from '../../domain/resume';
import './PrintPage.css';

export default function PrintPage() {
  const { lang } = useParams<{ lang?: string }>();
  const { resumeData, setLanguage } = useLanguage();

  // Override language if specified in URL
  if (lang && (lang === 'en' || lang === 'et')) {
    setLanguage(lang as Language);
  }

  return (
    <div className="print-page">
      <div className="print-container">
        <header className="print-header">
          <div className="print-name-section">
            <h1>{resumeData.basics.name}</h1>
            <p className="print-headline">{resumeData.basics.headline}</p>
            <p className="print-meta">
              {resumeData.basics.location} · {resumeData.basics.email} · {resumeData.basics.phone}
            </p>
          </div>
        </header>

        {resumeData.sections.summary.visible && (
          <section className="print-section">
            <h2>{resumeData.sections.summary.name}</h2>
            <div
              className="print-content"
              dangerouslySetInnerHTML={{ __html: resumeData.sections.summary.content }}
            />
          </section>
        )}

        {resumeData.sections.experience.visible && (
          <section className="print-section">
            <h2>{resumeData.sections.experience.name}</h2>
            {resumeData.sections.experience.items.map((item) => (
              <div key={item.id} className="print-experience-item">
                <div className="print-experience-header">
                  <h3>{item.position} - {item.company}</h3>
                  <span className="print-date">{item.date}</span>
                </div>
                <p className="print-location">{item.location}</p>
                <div
                  className="print-content"
                  dangerouslySetInnerHTML={{ __html: item.summary }}
                />
              </div>
            ))}
          </section>
        )}

        {resumeData.sections.skills.visible && (
          <section className="print-section">
            <h2>{resumeData.sections.skills.name}</h2>
            <div className="print-skills">
              {resumeData.sections.skills.items.map((skill) => (
                <div key={skill.id} className="print-skill-item">
                  <h4>{skill.name} ({skill.level}/5)</h4>
                  <p>{skill.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {resumeData.sections.languages.visible && (
          <section className="print-section">
            <h2>{resumeData.sections.languages.name}</h2>
            <div className="print-languages">
              {resumeData.sections.languages.items.map((lang) => (
                <div key={lang.id} className="print-language-item">
                  <strong>{lang.name}</strong> - {lang.description} ({lang.level}/5)
                </div>
              ))}
            </div>
          </section>
        )}

        {resumeData.sections.interests.visible && (
          <section className="print-section">
            <h2>{resumeData.sections.interests.name}</h2>
            <div className="print-interests">
              {resumeData.sections.interests.items.map((interest) => (
                <div key={interest.id} className="print-interest-item">
                  <strong>{interest.name}</strong> - {interest.keywords.join(', ')}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}


