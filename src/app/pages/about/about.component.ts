import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AboutMeComponent } from '../../components/about-me/about-me.component';

import { SeoService } from '../../service/seo.service';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [CommonModule, AboutMeComponent],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent implements OnInit {

  constructor(private seoService: SeoService) {}

  ngOnInit(): void {
    this.seoService.updateMetaTags({
      title: 'About Me – Diego Ferrufino',
      description: 'Get to know Diego Ferrufino, a full-stack developer and AI engineer from Cochabamba, Bolivia, and the kind of software he builds.',
      url: 'https://www.diegoferrufino.dev/about',
      keywords: 'About Diego Ferrufino, Full-Stack Developer Background, Angular Developer Profile, .NET Developer Experience, Web Developer Skills'
    });
  }
}
