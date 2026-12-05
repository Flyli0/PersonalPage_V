import { Routes } from '@angular/router';
import { Home } from './home';
import { ProfileSection } from './profile-section';

export const routes: Routes = [
  { path: '', component: Home, title: 'Home | Persona Portfolio' },
  { path: 'about', component: ProfileSection, data: { section: 'about' }, title: 'About | Persona Portfolio' },
  { path: 'skills', component: ProfileSection, data: { section: 'skills' }, title: 'Skills | Persona Portfolio' },
  { path: 'education', component: ProfileSection, data: { section: 'education' }, title: 'Education | Persona Portfolio' },
  { path: 'experience', component: ProfileSection, data: { section: 'experience' }, title: 'Experience | Persona Portfolio' },
  { path: 'projects', component: ProfileSection, data: { section: 'projects' }, title: 'Projects | Persona Portfolio' },
  { path: 'contact', component: ProfileSection, data: { section: 'contact' }, title: 'Contact | Persona Portfolio' },
  { path: '**', redirectTo: '' }
];
