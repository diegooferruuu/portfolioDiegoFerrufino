import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

// The PDF download is hidden while the CV is being rewritten. To bring it back,
// replace src/resume.pdf, add it to "assets" in angular.json and link it here.
@Component({
  selector: 'app-resume',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './resume.component.html',
})
export class ResumeComponent { }
