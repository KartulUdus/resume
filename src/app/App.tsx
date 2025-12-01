import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './providers/LanguageContext';
import { ThemeProvider } from './providers/ThemeContext';
import HomePage from './routes/HomePage';
import PrintPage from './routes/PrintPage';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/cv" element={<PrintPage />} />
            <Route path="/cv/:lang" element={<PrintPage />} />
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;

