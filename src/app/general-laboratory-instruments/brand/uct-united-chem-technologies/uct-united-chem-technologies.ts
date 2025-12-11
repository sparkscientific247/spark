import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-uct-united-chem-technologies',
  standalone: false,
  templateUrl: './uct-united-chem-technologies.html',
  styleUrl: './uct-united-chem-technologies.scss'
})
export class UctUnitedChemTechnologies {
@ViewChild('reversedPhaseHilicSection') reversedPhaseHilicSection!: ElementRef;
  ngOnInit(): void {
    // Scroll to top when the component loads
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  scrollTo(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      const rect = element.getBoundingClientRect();
      const offset = window.scrollY + rect.top - 90; // adjust offset if needed
      window.scrollTo({
        top: offset,
        behavior: 'smooth'
      });
    }
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
