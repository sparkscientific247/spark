import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-advion-interchim',
  standalone: false,
  templateUrl: './advion-interchim.html',
  styleUrl: './advion-interchim.scss'
})
export class AdvionInterchim {
   @ViewChild('reversedPhaseHilicSection') reversedPhaseHilicSection!: ElementRef;

  scrollTo(sectionId: string) {
    const element = document.getElementById(sectionId); // works, but using ViewChild is more Angular-friendly

    if (element) {
      const rect = element.getBoundingClientRect();
      const offset = window.scrollY + rect.top - 90; // 90px top space

      window.scrollTo({
        top: offset,
        behavior: 'smooth'
      });
    }
  }
}
