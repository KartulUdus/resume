import { motion } from 'framer-motion';
import { useLanguage } from '../../app/providers/LanguageContext';
import { useTheme } from '../../app/providers/ThemeContext';
import './Nav.css';

const navItems = {
  en: ['About', 'Experience', 'Skills', 'Interests', 'Contact'],
  et: ['Kokkuvõte', 'Töökogemus', 'Oskused', 'Huvialad', 'Kontakt'],
};

export default function Nav() {
  const { language, toggleLanguage } = useLanguage();
  const { theme, setTheme, darkMode, toggleDarkMode } = useTheme();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const sectionIds = ['summary', 'experience', 'skills', 'interests', 'contact'];

  return (
    <motion.nav
      className="nav"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="nav-container">
        <div className="nav-links">
          {navItems[language].map((item, index) => (
            <button
              key={item}
              onClick={() => scrollToSection(sectionIds[index])}
              className="nav-link"
            >
              {item}
            </button>
          ))}
        </div>
        <div className="nav-controls">
          <button
            onClick={toggleDarkMode}
            className="dark-mode-toggle"
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
          <button
            onClick={() => {
              const themes: Array<'default' | 'minimal' | 'modern'> = ['default', 'minimal', 'modern'];
              const currentIndex = themes.indexOf(theme);
              const nextIndex = (currentIndex + 1) % themes.length;
              setTheme(themes[nextIndex]);
            }}
            className="theme-toggle"
            title="Toggle theme"
          >
            🎨
          </button>
          <button onClick={toggleLanguage} className="language-toggle">
            <span className={language === 'et' ? 'active' : ''}>ET</span>
            <span className="separator">|</span>
            <span className={language === 'en' ? 'active' : ''}>EN</span>
          </button>
        </div>
      </div>
    </motion.nav>
  );
}

