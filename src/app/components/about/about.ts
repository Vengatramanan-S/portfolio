
import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class AboutComponent {

  highlights = [
    {
      value: '3+',
      label: 'Years of experience'
    },
    {
      value: '5+',
      label: 'Processes automated'
    },
    {
      value: 'Full Stack',
      label: 'Development focus'
    }
  ];

  interests = [
    'Problem Solving',
    'Clean Code',
    'Automation',
    'Continuous Learning'
  ];
}
