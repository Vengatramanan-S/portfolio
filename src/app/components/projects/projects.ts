
import { Component, computed, signal } from '@angular/core';

type ProjectCategory = 'All' | 'Full Stack' | 'Frontend' | 'Backend';

interface Project {
  number: string;
  name: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  technologies: string[];
  highlights: string[];
  github: string;
  featured: boolean;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class ProjectsComponent {

  selectedCategory = signal<ProjectCategory>('All');

  categories: ProjectCategory[] = [
    'All',
    'Full Stack',
    'Frontend',
    'Backend'
  ];

  projects: Project[] = [
    {
      number: '01',
      name: 'BRS Application',
      category: 'Full Stack',
      description:
        'A business record processing application with document uploads, comparison workflows and automated ID mapping.',
      technologies: [
        'React',
        '.NET Core',
        'C#',
        'SQL Server'
      ],
      highlights: [
        'Reduced processing effort by approximately 40%.',
        'Saved more than 20 hours of manual work per week.'
      ],
      github: 'https://github.com/Vengatramanan123',
      featured: true
    },
    {
      number: '02',
      name: 'ERP Application',
      category: 'Full Stack',
      description:
        'Modernization of an enterprise ERP application from .NET Framework to a React and C# based architecture.',
      technologies: [
        'React',
        'C#',
        '.NET',
        'SQL Server',
        'RDLC'
      ],
      highlights: [
        'Supported business workflows for 150+ customers.',
        'Worked on invoicing, inventory and reporting features.'
      ],
      github: 'https://github.com/Vengatramanan123',
      featured: true
    },
    {
      number: '03',
      name: 'Asset Management',
      category: 'Full Stack',
      description:
        'An asset management application built to manage enterprise assets through a structured web interface.',
      technologies: [
        'Angular',
        '.NET',
        'C#',
        'SQL Server'
      ],
      highlights: [
        'Developed asset management functionality.',
        'Worked with an architecture based on MVVM.'
      ],
      github: 'https://github.com/Vengatramanan123',
      featured: false
    },
    {
      number: '04',
      name: 'Myth AI (In Progress)',
      category: 'Full Stack',
      description:
        'An AI-focused meeting application with a modern frontend and secure backend API.',
      technologies: [
        'Python'
      ],
      highlights: [
        'Built AI Voice Assistant for personal things Wrap up.',
        'It will wrap up all the day to day activites'
      ],
      github: 'https://github.com/Vengatramanan123',
      featured: true
    }
  ];

  filteredProjects = computed(() => {
    const category = this.selectedCategory();

    if (category === 'All') {
      return this.projects;
    }

    return this.projects.filter(
      project => project.category === category
    );
  });

  setCategory(category: ProjectCategory): void {
    this.selectedCategory.set(category);
  }
}
