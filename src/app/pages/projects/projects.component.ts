import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectsComponent as ProjectsContentComponent } from '../../components/projects/projects.component';

import { SeoService } from '../../service/seo.service';

@Component({
  selector: 'app-projects-page',
  standalone: true,
  imports: [CommonModule, ProjectsContentComponent],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent implements OnInit {

  constructor(private seoService: SeoService) {}

  ngOnInit(): void {
    this.seoService.updateMetaTags({
      title: 'Projects – Diego Ferrufino',
      description: 'Projects by Diego Ferrufino: the Ferretería América website, an invoicing system, an early-warning app for missing persons, a computer vision app and e-commerce platforms.',
      url: 'https://www.diegoferrufino.dev/projects',
      keywords: 'Diego Ferrufino Projects, Full-Stack Developer Portfolio, Angular Projects, .NET Applications, Web Development Portfolio, Software Development Projects'
    });
  }
}
