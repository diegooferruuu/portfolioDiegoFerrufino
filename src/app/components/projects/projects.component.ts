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
      tagline: 'Business web app · Interactive demo',
      description: [
        'Web application for issuing invoices, managing customers and products, and keeping a complete sales history.',
        'Includes a reporting dashboard so business owners can follow revenue and pending payments at a glance.'
      ],
      // TODO: confirm the exact stack used for this system.
      techStack: ['Angular', '.NET', 'SQL Server', 'REST API'],
      image: '/assets/invoicing-system.webp',
      link: {
        label: 'Try the demo',
        // TODO: add the public demo URL once the test environment is live.
        url: ''
      }
    },
    {
      title: 'Recognizer',
      tagline: 'Computer vision web app · Live demo',
      description: [
        'Measures elbow and knee angles in real time from a webcam or a video file, and counts squat and biceps curl repetitions.',
        'Pose detection runs entirely in the browser, so the video never leaves the device. Sessions export to Excel and CSV.'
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
