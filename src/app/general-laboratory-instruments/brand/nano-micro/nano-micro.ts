import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-nano-micro',
  standalone: false,
  templateUrl: './nano-micro.html',
  styleUrl: './nano-micro.scss'
})
export class NanoMicro {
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
