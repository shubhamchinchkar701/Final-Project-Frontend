import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {

  // Hero section data
  title: string = 'About Our Platform';
  subtitle: string = 'Building smart solutions for better management and growth.';

  // About content
  whoWeAre: string = `
    We provide a powerful admin dashboard designed to manage users,
    categories, and services efficiently. Our goal is to simplify
    workflows and improve productivity.
  `;

  mission: string = `
    To deliver scalable and user-friendly solutions that empower
    businesses to grow faster with better control and insights.
  `;

  // Features (dynamic)
  features = [
    {
      title: 'User Management',
      description: 'Manage users, roles, and permissions بسهولة.'
    },
    {
      title: 'Dashboard Analytics',
      description: 'Track performance with real-time data insights.'
    },
    {
      title: 'Secure System',
      description: 'Advanced authentication and authorization system.'
    }
  ];

  // Team members (dynamic)
  team = [
    {
      name: 'John Doe',
      role: 'Frontend Developer',
      image: 'https://via.placeholder.com/120'
    },
    {
      name: 'Jane Smith',
      role: 'Backend Developer',
      image: 'https://via.placeholder.com/120'
    },
    {
      name: 'Alex Lee',
      role: 'UI/UX Designer',
      image: 'https://via.placeholder.com/120'
    }
  ];

}