export interface JobOffer {
  id: string;
  title: string;
  company: string;
  logo: string; // url or placeholder
  description: string;
  requirements: string[]; // dynamic list
  experience: "Junior" | "Intermédiaire" | "Senior" | "Tous niveaux";
  salaryMin: number;
  salaryMax: number;
  contractType: "CDI" | "CDD" | "Stage" | "Freelance" | "Alternance";
  location: string;
  isRemote: "Présentiel" | "Hybride" | "Sédentaire" | "Télétravail";
  deadline: string;
  isFeatured: boolean;
  isOpen: boolean;
  postedAt: string;
  category: string;
}

export interface CandidateProfile {
  id: string;
  name: string;
  jobTitle: string;
  photo: string;
  experienceYears: number;
  skills: string[];
  experiences: {
    id: string;
    role: string;
    company: string;
    duration: string;
    description: string;
  }[];
  education: {
    id: string;
    diploma: string;
    school: string;
    year: string;
  }[];
  cvUrl?: string; // name or file contents simulation
  cvName?: string;
  coverLetterName?: string;
  portfolioUrl?: string;
  contact: {
    email: string;
    phone: string;
    whatsapp?: string;
    linkedin?: string;
  };
  savedJobs: string[]; // jobIds
}

export interface Candidacy {
  id: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  candidateId: string;
  candidateName: string;
  candidateJob: string;
  candidatePhoto: string;
  cvName: string;
  coverLetterName?: string;
  status: "Optionnelle" | "Envoyée" | "Analyse" | "Entretien" | "Acceptée" | "Refusée";
  appliedAt: string;
  notes?: string; // Recruiter comments
  aiScore?: number; // Matching score % calculated by Gemini
  aiFeedback?: string; // Detailed matched evaluation by Gemini
}

export interface Message {
  id: string;
  senderId: string; // "candidate-x" or "recruiter-x" or name
  senderName: string;
  senderRole: "candidate" | "recruiter";
  recipientId: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface AppNotification {
  id: string;
  userId: string; // recipient
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: "info" | "success" | "warning" | "interview";
}

export interface CareerArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  author: string;
  readTime: string;
  imageUrl: string;
  date: string;
}
