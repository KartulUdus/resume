export type Language = 'en' | 'et';

export interface ResumeData {
  basics: {
    name: string;
    headline: string;
    email: string;
    phone: string;
    location: string;
    url: {
      label: string;
      href: string;
    };
    picture: {
      url: string;
      size: number;
      aspectRatio: number;
      borderRadius: number;
    };
  };
  sections: {
    summary: {
      name: string;
      content: string;
      visible: boolean;
    };
    experience: {
      name: string;
      items: ExperienceItem[];
      visible: boolean;
    };
    education: {
      name: string;
      items: EducationItem[];
      visible: boolean;
    };
    skills: {
      name: string;
      items: SkillItem[];
      visible: boolean;
    };
    languages: {
      name: string;
      items: LanguageItem[];
      visible: boolean;
    };
    interests: {
      name: string;
      items: InterestItem[];
      visible: boolean;
    };
    profiles: {
      name: string;
      items: ProfileItem[];
      visible: boolean;
    };
  };
  metadata: {
    theme: {
      background: string;
      text: string;
      primary: string;
    };
  };
}

export interface ExperienceItem {
  id: string;
  visible: boolean;
  company: string;
  position: string;
  location: string;
  date: string;
  summary: string;
  url: {
    label: string;
    href: string;
  };
}

export interface EducationItem {
  id: string;
  visible: boolean;
  institution: string;
  studyType: string;
  area: string;
  date: string;
  summary: string;
}

export interface SkillItem {
  id: string;
  visible: boolean;
  name: string;
  description: string;
  level: number;
  keywords: string[];
}

export interface LanguageItem {
  id: string;
  visible: boolean;
  name: string;
  description: string;
  level: number;
}

export interface InterestItem {
  id: string;
  visible: boolean;
  name: string;
  keywords: string[];
}

export interface ProfileItem {
  id: string;
  visible: boolean;
  network: string;
  username: string;
  icon: string;
  url: {
    label: string;
    href: string;
  };
}


