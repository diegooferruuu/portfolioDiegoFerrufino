import { Routes } from "@angular/router";
import { HomeComponent } from "./components/home/home.component";
import { AboutComponent } from "./pages/about/about.component";
import { ExperienceComponent } from "./pages/experience/experience.component";
import { ProjectsComponent } from "./pages/projects/projects.component";
// import { ContactComponent } from "./pages/contact/contact.component";
import { ResumeComponent } from "./pages/resume/resume.component";
import { UrlNormalizationGuard } from "./guards/url-normalization.guard";

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    canActivate: [UrlNormalizationGuard],
    data: {
      title: 'Home',
      description: 'Full-stack developer and AI engineer from Cochabamba, Bolivia. I build scalable web applications, REST APIs, multi-tenant SaaS platforms and AI-powered automation with Angular, React, .NET, Spring Boot and Python.',
      keywords: 'Diego Ferrufino, Full-Stack Developer, AI Engineer, Angular, React, .NET, Spring Boot, Python, TypeScript, Software Engineer, Bolivia, Cochabamba, Portfolio'
    }
  },
  {
    path: 'about',
    component: AboutComponent,
    canActivate: [UrlNormalizationGuard],
    data: {
      title: 'About Me',
      description: 'Get to know Diego Ferrufino, a full-stack developer and AI engineer from Cochabamba, Bolivia.',
      keywords: 'About Diego Ferrufino, Full-Stack Developer Background, Angular Developer Profile, .NET Developer Experience'
    }
  },
  {
    path: 'experience',
    component: ExperienceComponent,
    canActivate: [UrlNormalizationGuard],
    data: {
      title: 'Experience',
      description: 'Diego Ferrufino\'s work history and technical skills as a full-stack developer and AI engineer.',
      keywords: 'Diego Ferrufino Experience, Full-Stack Developer Career, Angular Developer Jobs, .NET Developer Experience, Web Development Skills'
    }
  },
  {
    path: 'projects',
    component: ProjectsComponent,
    canActivate: [UrlNormalizationGuard],
    data: {
      title: 'Projects',
      description: 'Projects by Diego Ferrufino: the Ferretería América website, an invoicing system, an early-warning app for missing persons, a computer vision app, e-commerce platforms and more.',
      keywords: 'Diego Ferrufino Projects, Full-Stack Developer Portfolio, Angular Projects, .NET Applications, Web Development Portfolio'
    }
  },
  // {
  //   path: 'contact',
  //   component: ContactComponent,
  //   canActivate: [UrlNormalizationGuard],
  //   data: {
  //     title: 'Contact',
  //     description: 'Get in touch with Diego Ferrufino for collaboration opportunities, project inquiries, or professional discussions.',
  //     keywords: 'Contact Diego Ferrufino, Hire Full-Stack Developer, Angular Developer Contact, .NET Developer Hire, Web Development Services'
  //   }
  // },
  {
    path: 'resume',
    component: ResumeComponent,
    canActivate: [UrlNormalizationGuard],
    data: {
      title: 'Resume',
      description: 'Download Diego Ferrufino\'s resume: skills, experience and projects as a full-stack developer and AI engineer.',
      keywords: 'Diego Ferrufino Resume, Full-Stack Developer CV, Angular Developer Resume, .NET Developer CV, Web Developer Resume Download'
    }
  },
  // Legacy hash-based URL redirects
  {
    path: 'about-me',
    redirectTo: '/about',
    pathMatch: 'full'
  },
  {
    path: 'skills',
    redirectTo: '/experience',
    pathMatch: 'full'
  },
  {
    path: 'testimonials',
    redirectTo: '/experience',
    pathMatch: 'full'
  },
  { path: '**', redirectTo: '' } // Wildcard route for 404 pages
];
