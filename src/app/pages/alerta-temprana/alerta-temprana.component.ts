import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SeoService } from '../../service/seo.service';

// Every figure and claim on this page comes from the degree project document.
@Component({
  selector: 'app-alerta-temprana-page',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './alerta-temprana.component.html'
})
export class AlertaTempranaComponent implements OnInit {
  readonly playStoreUrl = 'https://play.google.com/store/apps/details?id=download.alertatemprana';

  facts = [
    { label: 'Role', value: 'Sole author and developer' },
    { label: 'University', value: 'Universidad Católica Boliviana' },
    { label: 'Status', value: 'Completed, public defense pending' },
    { label: 'Built with', value: 'React Native, Expo, NestJS, PostgreSQL and PostGIS' }
  ];

  steps = [
    {
      title: 'Report',
      text: 'A person with a registered ID document describes who is missing, when and where they were last seen.'
    },
    {
      title: 'Sign',
      text: 'Before anything is shared, they sign a sworn statement of their relationship to the missing person on their own phone.'
    },
    {
      title: 'Alert',
      text: 'Only people near the last known place are notified: within 2 km when a relative reports, 1 km otherwise. Alerts expire after 24 or 12 hours unless they are renewed.'
    },
    {
      title: 'Respond',
      text: 'Anyone who sees the person can send a structured sighting report to the authorities by call or WhatsApp. The reported person can also withdraw the alert.'
    }
  ];

  decisions = [
    {
      title: 'A small radius, on purpose',
      text: 'Alerts sent to everyone end up ignored. The 2 km radius comes from published data on how far missing people are found: it covers 75% of cases involving children aged one to three, and the median distance for people with dementia.'
    },
    {
      title: 'Removing a feature that could be abused',
      text: 'An early version extended alerts to 10 km when a second person backed the report. Two people acting together could have used it to spread a false report, so I took it out.'
    },
    {
      title: 'Accountability with little personal data',
      text: 'Each statement is digitally signed and stored in a record that cannot be altered. ID numbers are kept only as a cryptographic hash, and the last known place only as a zone of about 1 km.'
    },
    {
      title: 'An architecture chosen by comparison',
      text: 'I evaluated three architectures against six quality scenarios. A layered modular monolith was the only one that met all six.'
    }
  ];

  results = [
    {
      figure: '629',
      label: 'automated tests, all passed',
      text: 'Including 310 that run against a real PostgreSQL and PostGIS database.'
    },
    {
      figure: '10',
      label: 'people in usability sessions',
      text: 'All six tasks met the acceptance criteria set beforehand. The usability score (SUS) was 70.0 with the first eight participants, close to the reference average of 68.'
    },
    {
      figure: '3 of 3',
      label: 'field alerts reached only the right phones',
      text: 'With four phones, each alert arrived at the two inside the area and at neither of the two outside.'
    },
    {
      figure: '9.4 s',
      label: 'median time to reach a phone',
      text: 'Timed with a stopwatch in the field test, from the signature to the notification on each phone.'
    }
  ];

  limits = [
    'It is a working prototype with no formal integration with the Bolivian police.',
    'It only reaches people who have the app and opened it in the last 72 hours.',
    'It records who made each report, but it cannot confirm that an ID is authentic or that a report is true.',
    'It was tested with fictional cases, a small group of people and Android phones.'
  ];

  nextSteps = [
    'Integrate with the police unit in charge of these cases, so sightings arrive through an official channel.',
    'Run a longer trial with more people, on their own phones and in their daily routine.',
    'Adjust the radius to each person, using local data on where missing people are found.'
  ];

  constructor(private seoService: SeoService) {}

  ngOnInit(): void {
    this.seoService.updateMetaTags({
      image: 'https://www.diegoferrufino.dev/assets/alerta-temprana.webp'
    });
  }
}
