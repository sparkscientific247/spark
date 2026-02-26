import { Component, ElementRef, ViewChild } from '@angular/core';
import { DataService } from '../../../services/data-service';


@Component({
  selector: 'app-shinwa-chemical-industries',
  standalone: false,
  templateUrl: './shinwa-chemical-industries.html',
  styleUrl: './shinwa-chemical-industries.scss'
})
export class ShinwaChemicalIndustries {
@ViewChild('reversedPhaseHilicSection') reversedPhaseHilicSection!: ElementRef;
  constructor(private dataService: DataService) {}
  ngOnInit(): void {
    this.dataService.setCanonicalUrl(window.location.href);
    // Scroll to top when the component loads
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this. setSEO();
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
    const title = 'Thermo Fisher Scientific Products Supplier | Spark Scientific';
    const description = 'Source Thermo Fisher Scientific chromatography and lab solutions from Spark Scientific. Reliable supply, authentic products, and expert assistance.';
    const keywords = '"Shinwa Chemical Industries, Shinwa CPC, Chromatography Technology, HPLC Columns Manufacturer, GC (Gas Chromatography) Columns, Capillary GC Columns, Packing Materials for HPLC, Packing Materials for Gas Chromatography, Analytical Reagents Company, Fine Chemicals for Environmental Analysis, Test Reagents for Analytical Instruments, Separation Science Experts, Chemical Separation Technology, Chromatography Support Materials, Porous Silica Supports (Shinwasorb), Shinwasorb GC Support, Monolithic Silica Columns, ULTRON HPLC Columns';
this.dataService.updatemeta(title, description, keywords);
  }
}
