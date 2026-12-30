import { Component } from '@angular/core';
import { EducationComponent as EducationContentComponent } from '../../components/education/education.component';

@Component({
  selector: 'app-education-page',
  standalone: true,
  imports: [EducationContentComponent],
  templateUrl: './education.component.html'
})
export class EducationComponent { }
