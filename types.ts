export interface Education {
  id: string;
  school: string;
  degree: string;
  location: string;
  dates: string;
  gpa?: string;
  details?: string; // Honors, coursework
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  dates: string;
  points: string[];
}

export interface Project {
  id: string;
  name: string;
  link?: string;
  dates: string;
  points: string[];
}

export interface SkillCategory {
  id: string;
  name: string; // e.g., Languages, Frameworks
  items: string; // Comma separated string for UI, parsed for display
}

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  date: string;
  link?: string;
}

export interface ResumeData {
  fullName: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  portfolio: string;
  education: Education[];
  skills: SkillCategory[];
  experience: Experience[];
  projects: Project[];
  certificates: Certificate[];
}

export const INITIAL_RESUME_STATE: ResumeData = {
  fullName: "Bhavesh Arora",
  email: "bhavesharoraXX@gmail.com",
  phone: "+91 9992392XX",
  linkedin: "linkedin.com/in/bhavesharora",
  github: "github.com/bhavesh",
  portfolio: "bhavesh.portfolio",
  education: [
    {
      id: 'edu1',
      school: "Indian Institute of Technology, Jodhpur",
      degree: "Master of Technology",
      location: "Jodhpur, India",
      dates: "June 2024 - June 2026",
      gpa: "9.06",
      details: "Departmental Rank 2"
    },
    {
      id: 'edu2',
      school: "Dronacharya College of Engineering",
      degree: "Bachelor of Technology",
      location: "Gurgaon, India",
      dates: "June 2019 - August 2023",
      gpa: "8.70"
    }
  ],
  skills: [
    { id: 'sk1', name: "Languages", items: "Python, SQL, JAVA" },
    { id: 'sk2', name: "Frameworks", items: "Pandas, NumPy, Scikit-Learn, Matplotlib, Gen AI, LangChain" },
    { id: 'sk3', name: "Tools", items: "Power BI, Excel, Tableau, MySQL, SQLite" }
  ],
  experience: [
    {
      id: 'exp1',
      company: "Delight Learning",
      role: "Data Scientist",
      location: "",
      dates: "April 24 - Present",
      points: [
        "An educational technology company focused on enhancing learning experiences through AI.",
        "Worked on building and deploying AI Agents for automating business workflows using LLMs.",
        "Integrating LangGraph with in-house APIs to build stateful pipelines."
      ]
    },
    {
      id: 'exp2',
      company: "American Express",
      role: "Data Scientist",
      location: "",
      dates: "November 23 - March 24",
      points: [
        "Created comprehensive Excel Dashboards to analyze customer churn trends.",
        "Developed and executed targeted marketing campaigns aimed at reducing customer inactivity.",
        "Managed Email and SMS campaigns to notify card members about regulatory requirements."
      ]
    }
  ],
  projects: [
    {
      id: 'proj1',
      name: "Paper2Code Prediction",
      link: "github.com/link",
      dates: "December 24 - Oct 2025",
      points: [
        "Built an end-to-end system transforming research papers into executable code.",
        "Implemented pipeline for parsing, extracting, and generating training scripts.",
        "Optimized workflow to support custom datasets and model configurations."
      ]
    }
  ],
  certificates: [
    {
      id: 'cert1',
      name: "Data Science Mentorship Program",
      issuer: "CampusX",
      date: "March 2024",
      link: "certificate-link"
    }
  ]
};