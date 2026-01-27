import { Component, ElementRef, ViewChild } from '@angular/core';
import { DataService } from '../../../services/data-service';

@Component({
  selector: 'app-scas-sumica-chemical-analysis-service',
  standalone: false,
  templateUrl: './scas-sumica-chemical-analysis-service.html',
  styleUrl: './scas-sumica-chemical-analysis-service.scss'
})
export class ScasSumicaChemicalAnalysisService {
   @ViewChild('reversedPhaseHilicSection') reversedPhaseHilicSection!: ElementRef;
  constructor(private dataService: DataService) {}
  ngOnInit(): void {
    this.dataService.setCanonicalUrl(window.location.href);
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
