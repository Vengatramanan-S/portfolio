
import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class ContactComponent {
  readonly github =
    'https://github.com/Vengatramanan123';

  readonly linkedin =
    'https://www.linkedin.com/in/vengat-ramanan-5989b1192';

  readonly currentYear = new Date().getFullYear();
}
