import { Routes } from "@angular/router";
import { HomeComponent } from "./components/home/home.component";
import { AboutComponent } from "./pages/about/about.component";
import { AlertaTempranaComponent } from "./pages/alerta-temprana/alerta-temprana.component";
import { EducationComponent } from "./pages/education/education.component";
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
      description: 'Portfolio of Diego Ferrufino, who is completing a degree in Systems Engineering in Cochabamba, Bolivia. Author of Alerta Temprana, an early-warning app for missing-person cases.',
      keywords: 'Diego Ferrufino, Systems Engineering, Alerta Temprana, Missing Persons App, Universidad Católica Boliviana, Software Engineering, Bolivia, Cochabamba, Portfolio'
    }
  },
  {
    path: 'about',
    component: AboutComponent,
    canActivate: [UrlNormalizationGuard],
    data: {
      title: 'About Me',
      description: 'Get to know Diego Ferrufino, a Systems Engineering degree candidate from Cochabamba, Bolivia.',
      keywords: 'About Diego Ferrufino, Full-Stack Developer Background, Angular Developer Profile, .NET Developer Experience'
    }
  },
  {
    path: 'education',
    component: EducationComponent,
    canActivate: [UrlNormalizationGuard],
    data: {
      title: 'Education',
      description: 'Diego Ferrufino\'s studies in Systems Engineering at Universidad Católica Boliviana, his degree project and languages.',
      keywords: 'Diego Ferrufino Education, Systems Engineering, Universidad Católica Boliviana, Degree Project'
    }
  },
  {
    path: 'experience',
    component: ExperienceComponent,
    canActivate: [UrlNormalizationGuard],
    data: {
      title: 'Experience',
      description: 'Diego Ferrufino\'s work experience and technical skills in software development.',
      keywords: 'Diego Ferrufino Experience, Full-Stack Developer Career, Angular Developer Jobs, .NET Developer Experience, Web Development Skills'
    }
  },
  {
    path: 'projects',
    component: ProjectsComponent,
    canActivate: [UrlNormalizationGuard],
    data: {
      title: 'Projects',
      description: 'Projects by Diego Ferrufino: Alerta Temprana, an early-warning app for missing-person cases, an electronic invoicing system, a corporate website and a computer vision app.',
      keywords: 'Diego Ferrufino Projects, Full-Stack Developer Portfolio, Angular Projects, .NET Applications, Web Development Portfolio'
    }
  },
  {
    path: 'projects/alerta-temprana',
    component: AlertaTempranaComponent,
    canActivate: [UrlNormalizationGuard],
    data: {
      title: 'Alerta Temprana',
      description: 'Alerta Temprana is a mobile app that alerts people near the place where a missing person was last seen. Degree project by Diego Ferrufino in Cochabamba, Bolivia.',
      keywords: 'Alerta Temprana, Missing Persons, Early Warning, Mobile App, Geolocation, Cochabamba, Bolivia, Diego Ferrufino'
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
      description: 'Background, skills and projects of Diego Ferrufino. Full CV available by email.',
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
