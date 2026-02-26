import { Component, ElementRef, ViewChild } from '@angular/core';
import { DataService } from '../../../services/data-service';

@Component({
  selector: 'app-advion-interchim',
  standalone: false,
  templateUrl: './advion-interchim.html',
  styleUrl: './advion-interchim.scss'
})
export class AdvionInterchim {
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
    const title = 'Advin Interchim Chromatography Products | Spark Scientific';
    const description = 'Discover Advin Interchim lab solutions and chromatography columns. Spark Scientific supplies reliable, high-quality analytical products.';
    const keywords = 'Advion Interchim Scientific, Advion compact mass spectrometer, expression CMS mass spectrometer, Plate Express TLC mass spec reader, Atmospheric Solids Analysis Probe (ASAP) mass spectrometry, Inert ASAP (iASAP) probe for mass spec, Touch Express OPSI sampling interface,vAPCI volatile APCI interface, SOLATION ICP-MS system, puriFlash flash chromatography system';
    this.dataService.updatemeta(title, description, keywords);
  }
}
