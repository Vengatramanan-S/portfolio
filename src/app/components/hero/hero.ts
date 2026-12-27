
import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class HeroComponent {

  name = 'Vengatramanan S';

  roles = [
    'Senior Software Developer',
    '.NET Developer',
    'Full Stack Developer'
  ];

  socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/Vengatramanan123'
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/vengat-ramanan-5989b1192'
    }
  ];

}
