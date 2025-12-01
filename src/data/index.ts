import resumeEn from './resume_en.json';
import resumeEt from './resume_et.json';
import type { ResumeData } from '../domain/resume';
import type { Language } from '../domain/resume';

const resumes: Record<Language, ResumeData> = {
  en: resumeEn as ResumeData,
  et: resumeEt as ResumeData,
};

export function getResume(lang: Language): ResumeData {
  return resumes[lang];
}

export { type ResumeData, type Language } from '../domain/resume';

