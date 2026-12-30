import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

interface Education {
  degree: string;
  school: string;
  dates: string;
  detail?: string;
}

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './education.component.html'
})
export class EducationComponent {
  education: Education[] = [
    {
      degree: 'B.S. in Systems Engineering',
      school: 'Universidad Católica Boliviana (UCB)',
      dates: '2022 - 2026',
      detail: 'Coursework completed in June 2026. Degree expected in April 2027.'
    },
    {
      degree: 'High School Diploma',
      school: 'Colegio Alemán Federico Froebel',
      dates: '2007 - 2021'
    }
  ];

  languages = [
    { name: 'Spanish', level: 'Native' },
    { name: 'English', level: 'Advanced' },
    { name: 'German', level: 'A2' }
  ];
}
