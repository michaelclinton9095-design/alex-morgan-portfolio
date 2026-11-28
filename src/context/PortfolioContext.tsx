import React, { createContext, useContext } from 'react';
import {
  ProfileData, Project, SkillCategory, Service, Experience, Education, ContactInquiry, SiteSettings
} from '../types';
import {
  initialProfileData, initialProjects, initialSkills, initialServices,
  initialExperience, initialEducation, initialSettings
} from '../data/portfolioData';

interface PortfolioContextType {
  profile: ProfileData;
  projects: Project[];
  skills: SkillCategory[];
  services: Service[];
  experience: Experience[];
  education: Education[];
  settings: SiteSettings;
  submitInquiry: (inquiry: Omit<ContactInquiry, 'id' | 'createdAt' | 'read'>) => void;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Purely frontend-based: Data is sourced directly from portfolioData.ts
  const profile = initialProfileData;
  const projects = initialProjects;
  const skills = initialSkills;
  const services = initialServices;
  const experience = initialExperience;
  const education = initialEducation;
  const settings = initialSettings;

  const submitInquiry = (inquiry: Omit<ContactInquiry, 'id' | 'createdAt' | 'read'>) => {
    // Pure client-side inquiry handler (logs to console and confirms receipt)
    console.log('[Portfolio Client Inquiry]:', inquiry);
  };

  return (
    <PortfolioContext.Provider value={{
      profile,
      projects,
      skills,
      services,
      experience,
      education,
      settings,
      submitInquiry
    }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) throw new Error('usePortfolio must be used within PortfolioProvider');
  return context;
};
