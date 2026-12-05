import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  protected readonly navigationLinks = [
    { label: 'About Me', path: '/about' },
    { label: 'Skills', path: '/skills' },
    { label: 'Education', path: '/education' },
    { label: 'Contacts', path: '/contact' },
    { label: 'Work Experience', path: '/experience' },
    { label: 'Portfolio', path: '/projects' }
  ];
}
