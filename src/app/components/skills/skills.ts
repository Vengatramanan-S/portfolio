
import { Component } from '@angular/core';

interface SkillGroup {
  number: string;
  category: string;
  description: string;
  skills: string[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class SkillsComponent {

  skillGroups: SkillGroup[] = [
    {
      number: '01',
      category: 'Backend Development',
      description: 'Building APIs and server-side applications.',
      skills: [
        'C#',
        '.NET',
        'ASP.NET Core',
        'Web API',
        'MVC',
        'Microservices'
      ]
    },
    {
      number: '02',
      category: 'Frontend Development',
      description: 'Creating responsive and interactive interfaces.',
      skills: [
        'Angular',
        'React',
        'TypeScript',
        'JavaScript',
        'HTML5',
        'SCSS'
      ]
    },
    {
      number: '03',
      category: 'Database',
      description: 'Working with relational databases and queries.',
      skills: [
        'SQL Server',
        'MySQL',
        'Oracle',
        'PostgreSQL',
        'Stored Procedures'
      ]
    },
    {
      number: '04',
      category: 'Tools & Technologies',
      description: 'Development, deployment and automation tools.',
      skills: [
        'Git',
        'GitHub',
        'IIS',
        'REST APIs',
        'Azure',
        'Linux',
        'Python'
      ]
    }
  ];

}
