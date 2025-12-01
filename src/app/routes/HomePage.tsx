import Nav from '../../components/layout/Nav';
import Hero from '../../components/sections/Hero';
import Summary from '../../components/sections/Summary';
import Experience from '../../components/sections/Experience';
import Skills from '../../components/sections/Skills';
import Languages from '../../components/sections/Languages';
import Interests from '../../components/sections/Interests';
import Footer from '../../components/layout/Footer';
import { useLanguage } from '../providers/LanguageContext';
import './HomePage.css';

export default function HomePage() {
  const { resumeData } = useLanguage();

  return (
    <div className="home-page">
      <Nav />
      <Hero />
      {resumeData.sections.summary.visible && (
        <Summary
          content={resumeData.sections.summary.content}
          name={resumeData.sections.summary.name}
        />
      )}
      {resumeData.sections.experience.visible && (
        <Experience items={resumeData.sections.experience.items} />
      )}
      {resumeData.sections.skills.visible && (
        <Skills items={resumeData.sections.skills.items} />
      )}
      {resumeData.sections.languages.visible && (
        <Languages items={resumeData.sections.languages.items} />
      )}
      {resumeData.sections.interests.visible && (
        <Interests items={resumeData.sections.interests.items} />
      )}
      <Footer />
    </div>
  );
}


