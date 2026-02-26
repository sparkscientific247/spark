import { Component, ElementRef, ViewChild } from '@angular/core';
import { DataService } from '../../../services/data-service';

@Component({
  selector: 'app-sielc-technologies',
  standalone: false,
  templateUrl: './sielc-technologies.html',
  styleUrl: './sielc-technologies.scss'
})
export class SielcTechnologies {
@ViewChild('reversedPhaseHilicSection') reversedPhaseHilicSection!: ElementRef;
  constructor(private dataService: DataService) {}
  ngOnInit(): void {
    this.dataService.setCanonicalUrl(window.location.href);
    // Scroll to top when the component loads
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.setSEO();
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
   setSEO() {
    const title = 'SIELC Technologies HPLC Columns | Spark Scientific';
    const description = 'Explore SIELC Technologies mixed-mode and specialty HPLC columns. Spark Scientific delivers authentic products with technical expertise.';
    const keywords = 'SIELC Technologies, HPLC column manufacturer, High-Performance Liquid Chromatography solutions, Mixed-mode HPLC columns, Primesep HPLC columns, Obelisc LiSC technology, SHARC hydrogen-bonding columns, BIST ion-exchange columns, Newcrom HPLC phases, Lipak mixed-mode columns, Chromni universal column, Promix peptide and protein columns, Legacy USP-compliant HPLC columns, Single-ended HPLC column design,Zero dead-volume column adapter, Guard columns for HPLC, Silica-based stationary phases, Column selectivity for complex separations, Method development service (HPLC), Preparative chromatography as a service';
    this.dataService.updatemeta(title, description, keywords);
  }
}
