import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  protected readonly sections = [
    { number: '01', title: 'About me', path: '/about', detail: 'A short introduction and professional background.' },
    { number: '02', title: 'Skills', path: '/skills', detail: 'Technical and interpersonal skills.' },
    { number: '03', title: 'Education', path: '/education', detail: 'Studies, courses, and academic milestones.' },
    { number: '04', title: 'Experience', path: '/experience', detail: 'Roles, responsibilities, and achievements.' },
    { number: '05', title: 'Projects', path: '/projects', detail: 'Selected work and the tools behind it.' },
    { number: '06', title: 'Contact', path: '/contact', detail: 'Professional contact details and profiles.' }
  ];
}
