import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterModule, RouterOutlet } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { FooterComponent } from './components/footer/footer.component';
import { HeaderComponent } from './components/header/header.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { GoogleAnalyticsService } from './service/google-analytics.service';
import { SeoService } from './service/seo.service';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    HomeComponent,
    SidebarComponent,
    FooterComponent,
    HeaderComponent,
    RouterOutlet, RouterLink, RouterLinkActive
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  constructor(
    private googleAnalyticsService: GoogleAnalyticsService,
    private seoService: SeoService
  ) { }

  ngOnInit() {
    this.googleAnalyticsService.loadGoogleAnalytics();



    // Set default SEO meta tags
    this.seoService.updateMetaTags({
      title: 'Diego Ferrufino | Full-Stack Developer & AI Engineer',
      description: 'Full-stack developer and AI engineer from Cochabamba, Bolivia. I build scalable web applications, REST APIs, multi-tenant SaaS platforms and AI-powered automation with Angular, React, .NET, Spring Boot and Python.',
      url: 'https://www.diegoferrufino.dev/',
      image: 'https://www.diegoferrufino.dev/assets/logo.jpg',
      keywords: 'Diego Ferrufino, Full-Stack Developer, AI Engineer, Angular, React, .NET, Spring Boot, Python, TypeScript, Software Engineer, Bolivia, Cochabamba, Portfolio'
    });

    // Ensure canonical URL is set for current page
    this.seoService.setCanonicalForCurrentPage();
  }
}
