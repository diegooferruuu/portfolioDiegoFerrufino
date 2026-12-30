import { Component } from '@angular/core';

interface Experience {
  position: string;
  company: string;
  companyUrl: string;
  startDate: string;
  endDate: string;
  achievements: string[];
}

interface Education {
  degree: string;
  school: string;
  dates: string;
  detail?: string;
}

@Component({
  selector: 'app-experience',
  standalone: true,
  templateUrl: './experience.component.html'
})
export class ExperienceComponent {
  experiences: Experience[] = [
    {
      position: 'Full-Stack & AI Developer',
      company: 'Independent Projects',
      companyUrl: '',
      startDate: '2025',
      endDate: 'Present',
      achievements: [
        'Lead and develop private software projects, from requirements to deployment',
        'Prototyped LLM-powered sales agents and multi-tenant WhatsApp customer service agents for a client'
      ]
    },
    {
      position: 'Tech & Network Lead',
      company: 'Ferretería América',
      companyUrl: 'https://ferreteriaamerica.com',
      // TODO: confirm the start year (the CV says 2024).
      startDate: '2025',
      endDate: 'Present',
      achievements: [
        'Led the design, development and launch of the company\'s official website',
        'Developed the company\'s electronic invoicing system, in production for more than six months',
        'Managed network infrastructure and routing across multiple branch locations'
      ]
    },
    {
      position: 'Software Developer Intern',
      company: 'Datax S.R.L.',
      companyUrl: 'https://datax.com.bo',
      startDate: 'January 2026',
      endDate: 'June 2026',
      achievements: [
        'Designed and built an AI data-ingestion agent that automates previously manual workflows',
        'Audited and processed technical reports with analysis tooling',
        'Contributed to the backend architecture of the platform'
      ]
    }
  ];

  education: Education[] = [
    {
      degree: 'B.S. in Systems Engineering',
      school: 'Universidad Católica Boliviana (UCB)',
      dates: '2022 - 2026',
      detail: 'Coursework completed in June 2026. Degree expected in April 2027. Degree project: a mobile early-warning app for missing-person cases.'
    },
    {
      degree: 'High School Diploma',
      school: 'Colegio Alemán Federico Froebel',
      dates: '2007 - 2021'
    }
  ];

  languages = ['Spanish (native)', 'English (advanced)', 'German (A2)'];
}
