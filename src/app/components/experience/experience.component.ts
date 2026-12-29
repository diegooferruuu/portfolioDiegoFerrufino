import { Component } from '@angular/core';

interface Experience {
  position: string;
  company: string;
  companyUrl: string;
  startDate: string;
  endDate: string;
  achievements: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  templateUrl: './experience.component.html'
})
export class ExperienceComponent {
  experiences: Experience[] = [
    {
      position: 'Software Developer',
      company: 'Datax S.R.L.',
      companyUrl: 'https://datax.com.bo',
      startDate: 'January 2026',
      endDate: 'Present',
      achievements: [
        'Designed and built an AI data-ingestion agent that automates complex, previously manual workflows',
        'Audited and processed more than 200 technical reports with analysis tooling, improving data accuracy',
        'Contributed to the backend architecture to keep the platform scalable and efficient'
      ]
    },
    {
      position: 'AI Developer',
      company: 'Independent Projects',
      companyUrl: '',
      startDate: '2025',
      endDate: 'Present',
      achievements: [
        'Built LLM-powered sales agents and decision-support systems for small and medium businesses',
        'Developed multi-tenant WhatsApp agents for customer service, designed for high availability and easy integration'
      ]
    },
    {
      position: 'Tech & Network Lead',
      company: 'Ferretería América',
      companyUrl: '',
      startDate: '2025',
      endDate: '2026',
      achievements: [
        'Led the design, development and launch of the company\'s official website',
        'Managed network infrastructure and routing across multiple branch locations, maintaining 99.9% uptime'
      ]
    }
  ];
}
