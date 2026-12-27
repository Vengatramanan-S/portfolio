
import {
  Component,
  ElementRef,
  HostListener,
  OnInit,
  computed,
  inject,
  signal
} from '@angular/core';

interface Experience {
  company: string;
  role: string;
  duration: string;
  location: string;
  responsibilities: string[];
  technologies: string[];
}

interface NodePosition {
  x: number;
  y: number;
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.scss'
})
export class ExperienceComponent implements OnInit {

  private elementRef = inject(ElementRef);

  experiences: Experience[] = [
    {
      company: 'L&T Construction',
      role: 'Senior Software Developer',
      duration: 'July 2026 – Present',
      location: 'Chennai, India',
      responsibilities: [
        'Automated 5+ manual business processes to improve operational efficiency.',
        'Developed new application features based on business requirements.',
        'Resolved application bugs and improved system stability.',
        'Created automation scripts to investigate and resolve user incidents.'
      ],
      technologies: [
        'C#',
        '.NET',
        'ASP.NET Core',
        'SQL Server',
        'JavaScript'
      ]
    },
    {
      company: 'Cameo',
      role: 'Software Developer',
      duration: 'August 2025 – April 2026',
      location: 'Chennai, India',
      responsibilities: [
        'Developed and maintained full-stack business applications.',
        'Worked on BRS application features using React and .NET Core.',
        'Implemented stored procedures, file uploads and comparison workflows.',
        'Worked on ERP modernization and asset management solutions.',
        'Improved processing workflows and application performance.'
      ],
      technologies: [
        'C#',
        '.NET Core',
        'React',
        'SQL Server',
        'REST API'
      ]
    },
    {
      company: 'Vcidex Solutions',
      role: 'Full Stack Developer',
      duration: 'August 2023 – August 2025',
      location: 'Chennai, India',
      responsibilities: [
        'Engineered an ERP Asset Management System handling 100,000+ asset records.',
        'Transformed a legacy application into an Angular SPA, reducing page load time by 50%.',
        'Improved database performance, reducing data retrieval time by 45%.',
        'Implemented data access using Entity Framework, LINQ and stored procedures.',
        'Applied N-Tier architecture and SOLID principles to improve maintainability.',
        'Collaborated with cross-functional teams to achieve 95% sprint delivery success.'
      ],
      technologies: [
        'C#',
        'ASP.NET MVC',
        'Angular',
        'SQL Server',
        'Entity Framework'
      ]
    }
  ];

  // Responsive node positions

  positions = signal<NodePosition[]>([
    { x: 17, y: 25 },
    { x: 83, y: 49 },
    { x: 18, y: 78 }
  ]);

  selectedIndex = signal<number | null>(null);

  selectedExperience = computed(() => {
    const index = this.selectedIndex();

    return index === null
      ? null
      : this.experiences[index];
  });

  private draggingIndex: number | null = null;

  private pointerOffset = {
    x: 0,
    y: 0
  };

  private hasMoved = false;
  private suppressNextClick = false;
  private clickResetTimer?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    this.updateResponsivePositions();
  }

  // Responsive positions based on screen width

  private getResponsivePositions(): NodePosition[] {
    const width = window.innerWidth;

    if (width <= 380) {
      return [
        { x: 25, y: 19 },
        { x: 75, y: 19 },
        { x: 50, y: 81 }
      ];
    }

    if (width <= 650) {
      return [
        { x: 25, y: 20 },
        { x: 75, y: 20 },
        { x: 50, y: 80 }
      ];
    }

    if (width <= 900) {
      return [
        { x: 20, y: 22 },
        { x: 80, y: 22 },
        { x: 50, y: 80 }
      ];
    }

    return [
      { x: 17, y: 25 },
      { x: 83, y: 49 },
      { x: 18, y: 78 }
    ];
  }

  private updateResponsivePositions(): void {
    if (this.draggingIndex !== null) return;

    this.positions.set(this.getResponsivePositions());
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    this.updateResponsivePositions();
  }

  // Company popup

  openDetails(index: number): void {
    if (this.suppressNextClick) {
      this.suppressNextClick = false;
      return;
    }

    this.selectedIndex.set(index);
  }

  closeDetails(): void {
    this.selectedIndex.set(null);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeDetails();
  }

  // Drag functionality

  startDrag(index: number, event: PointerEvent): void {
    if (event.button !== 0) return;

    const canvas = this.elementRef.nativeElement.querySelector(
      '.career-canvas'
    ) as HTMLElement;

    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const position = this.positions()[index];

    const nodeX = (position.x / 100) * rect.width;
    const nodeY = (position.y / 100) * rect.height;

    this.pointerOffset = {
      x: event.clientX - rect.left - nodeX,
      y: event.clientY - rect.top - nodeY
    };

    this.draggingIndex = index;
    this.hasMoved = false;
  }

  @HostListener('document:pointermove', ['$event'])
  moveNode(event: PointerEvent): void {
    if (this.draggingIndex === null) return;

    const canvas = this.elementRef.nativeElement.querySelector(
      '.career-canvas'
    ) as HTMLElement;

    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();

    const rawX =
      ((event.clientX - rect.left - this.pointerOffset.x) /
        rect.width) * 100;

    const rawY =
      ((event.clientY - rect.top - this.pointerOffset.y) /
        rect.height) * 100;

    const x = Math.max(12, Math.min(88, rawX));
    const y = Math.max(13, Math.min(87, rawY));

    const previous = this.positions()[this.draggingIndex];

    if (
      Math.abs(x - previous.x) > 0.3 ||
      Math.abs(y - previous.y) > 0.3
    ) {
      this.hasMoved = true;
    }

    this.positions.update(current =>
      current.map((position, index) =>
        index === this.draggingIndex
          ? { x, y }
          : position
      )
    );
  }

  @HostListener('document:pointerup')
  stopDrag(): void {
    if (this.draggingIndex === null) return;

    this.draggingIndex = null;

    if (this.hasMoved) {
      this.suppressNextClick = true;

      if (this.clickResetTimer) {
        clearTimeout(this.clickResetTimer);
      }

      this.clickResetTimer = setTimeout(() => {
        this.suppressNextClick = false;
      }, 250);
    }

    this.hasMoved = false;
  }

  // Creative curved connections

  connectionPath(index: number): string {
    const position = this.positions()[index];

    const controls = [
      { x: 27, y: 7 },
      { x: 76, y: 17 },
      { x: 31, y: 94 }
    ];

    const control = controls[index];

    return `
      M 50 50
      C ${control.x} ${control.y},
        ${control.x} ${position.y},
        ${position.x} ${position.y}
    `;
  }

  get crossConnection(): string {
    return 'M 13 87 C 38 8, 63 8, 87 87';
  }

  get upperOrbit(): string {
    return 'M 10 37 C 34 -3, 69 1, 91 48';
  }

  get lowerOrbit(): string {
    return 'M 8 61 C 35 105, 69 104, 92 57';
  }
}
