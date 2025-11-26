import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-scas-sumica-chemical-analysis-service',
  standalone: false,
  templateUrl: './scas-sumica-chemical-analysis-service.html',
  styleUrl: './scas-sumica-chemical-analysis-service.scss'
})
export class ScasSumicaChemicalAnalysisService {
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
