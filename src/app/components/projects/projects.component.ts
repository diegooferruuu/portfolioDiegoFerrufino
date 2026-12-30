import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface ProjectLink {
  label: string;
  /** Leave empty to show the link as "coming soon". */
  url: string;
}

interface Project {
  title: string;
  tagline: string;
  description: string[];
  techStack: string[];
  image: string;
  link?: ProjectLink;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html'
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      title: 'Ferretería América',
      tagline: 'Corporate website · Live in production',
      description: [
        'Designed, built and launched the official website of a Cochabamba hardware retailer in business since 1959, with two stores.',
        'Showcases a catalog of 8,000+ products, partner brands and store locations, with one-tap WhatsApp quotes for customers.'
      ],
      // TODO: confirm the exact stack used for this site.
      techStack: ['Responsive Design', 'SEO', 'Hosting & Domains', 'Networking'],
      image: '/assets/ferreteria-america.webp',
      link: {
        label: 'Visit website',
        url: 'https://ferreteriaamerica.com'
      }
    },
    {
      title: 'Invoicing & Billing System',
      tagline: 'Electronic invoicing · In production',
      description: [
        'Built for Ferretería América to issue digitally signed electronic invoices through SIAT, Bolivia\'s national tax platform.',
        'Brings products, branches, customers, quotes and sales together. The company has used it for more than six months.'
      ],
      techStack: ['React', 'NestJS', 'TypeScript', 'PostgreSQL', 'SOAP', 'Docker'],
      image: '/assets/invoicing-system.webp'
    },
    {
      title: 'Alerta Temprana',
      tagline: 'Degree project · Early warning for missing persons',
      description: [
        'Mobile app that alerts people near the place where a missing person was last seen. Designed and developed single-handedly as a Systems Engineering degree project.',
        'Each report is backed by a sworn statement signed on the phone, and alerts expire on their own or can be withdrawn by the reported person.',
        'Validated with 629 automated tests, usability sessions with ten participants and a field test in which only the phones inside the alert area were notified.',
        'Academic project, not an official emergency service.'
      ],
      techStack: ['React Native', 'Expo', 'NestJS', 'PostgreSQL', 'PostGIS'],
      image: '/assets/alerta-temprana.webp',
      link: {
        label: 'View on Google Play',
        url: 'https://play.google.com/store/apps/details?id=download.alertatemprana'
      }
    },
    {
      title: 'Recognizer',
      tagline: 'Computer vision · University project',
      description: [
        'Measures elbow and knee angles in real time from a webcam or a video file, and counts squat and biceps curl repetitions.',
        'Pose detection runs entirely in the browser, so the video never leaves the device. Sessions export to Excel and CSV.',
        'Started as a university project for a university magazine and was later rebuilt as a web app.'
      ],
      techStack: ['React', 'TypeScript', 'MediaPipe', 'Computer Vision', 'Docker'],
      image: '/assets/recognizer.webp',
      link: {
        label: 'Try it live',
        url: 'https://recognizer.diegoferrufino.dev'
      }
    },
    {
      title: 'ENCUADRADOS · E-commerce & CRM',
      tagline: 'Online store with customer management',
      description: [
        'Full online sales platform with WhatsApp integration that notifies customers about their orders in real time.',
        'Analytics dashboard to track business KPIs and manage customer relationships in one place.'
      ],
      techStack: ['React', 'Node.js', 'WhatsApp API', 'MongoDB', 'AWS'],
      image: '/assets/encuadrados.webp'
    },
    {
      title: 'Bookstore Management System',
      tagline: 'Microservices inventory platform',
      description: [
        'Inventory management system built on a microservices architecture, designed to scale each service independently.',
        'Secure JWT-based authentication and a real-time dashboard for monitoring stock levels.'
      ],
      techStack: ['C#', '.NET', 'Razor Pages', 'JWT', 'SQL Server', 'Microservices'],
      image: '/assets/bookstore-system.webp'
    }
  ];
}
