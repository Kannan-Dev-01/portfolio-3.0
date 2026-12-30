import { Component, DOCUMENT, afterNextRender, inject, signal } from '@angular/core';

import { experience, person, skills, smallerWork, work } from './content';

type Theme = 'light' | 'dark';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly doc = inject(DOCUMENT);

  protected readonly person = person;
  protected readonly work = work;
  protected readonly smallerWork = smallerWork;
  protected readonly experience = experience;
  protected readonly skills = skills;
  protected readonly year = new Date().getFullYear();

  /** Known only in the browser; the prerendered page shows no toggle label until then. */
  protected readonly theme = signal<Theme | null>(null);

  constructor() {
    afterNextRender(() => {
      const set = this.doc.documentElement.getAttribute('data-theme');
      const dark = set ? set === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
      this.theme.set(dark ? 'dark' : 'light');
    });
  }

  protected toggleTheme(): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    this.doc.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('portfolio-theme', next);
    } catch {
      // Private mode: the choice just isn't remembered.
    }
  }
}
