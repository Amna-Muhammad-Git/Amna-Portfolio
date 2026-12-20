export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  reportUrl: string | null;
}

export interface ProjectsFooter {
  text: string;
  url: string;
}

export interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  dates: string;
  isCurrent: boolean;
  placeholder: boolean;
  bullets: string[];
  link?: { label: string; url: string };
}

export interface SkillEnvelope {
  id: string;
  heading: string;
  items: string[];
}

export interface RiddleItem {
  id: string;
  title: string;
  question: string;
  choices: string[];
  answer: string;
}

export interface PortfolioData {
  name: string;
  title: string;
  siteTitle: string;
  cvUrl: string;
  downloadCvLabel: string;
  room: {
    coverTitle: string;
    lampCue: string;
    lampAriaLabel: string;
    openBookCue: string;
    turnPageHint: string;
  };
  greeting: {
    heading: string;
    body: string;
  };
  about: {
    heading: string;
    body: string;
    avatarAlt: string;
  };
  projectsHeading: string;
  projects: ProjectItem[];
  projectsFooter: ProjectsFooter;
  activities: {
    heading: string;
    puzzleTab: string;
    riddlesTab: string;
    puzzleSubtitle: string;
    puzzleCompleteTitle: string;
    puzzleCompleteCaption: string;
    shuffleLabel: string;
    playAgainLabel: string;
    riddlesSubtitle: string;
    revealLabel: string;
    nextRiddleLabel: string;
    seeStarsLabel: string;
    startAgainLabel: string;
  };
  riddles: RiddleItem[];
  experience: {
    heading: string;
    items: ExperienceItem[];
  };
  education: {
    heading: string;
    institution: string;
    degree: string;
    location: string;
    dates: string;
    courseworkLabel: string;
    coursework: string[];
  };
  skillsPage: {
    heading: string;
    subtitle: string;
    closeLabel: string;
    completionMessage: string;
    skipLabel: string;
  };
  skills: SkillEnvelope[];
  social: {
    heading: string;
    subtitle: string;
    closeBookLabel: string;
    email: string;
    linkedin: string;
    github: string;
  };
  navigation: {
    back: string;
    next: string;
    bookmarkTooltip: string;
  };
}
