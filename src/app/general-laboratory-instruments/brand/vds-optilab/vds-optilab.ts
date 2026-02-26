import { Component, ElementRef, ViewChild } from '@angular/core';
import { DataService } from '../../../services/data-service';

@Component({
  selector: 'app-vds-optilab',
  standalone: false,
  templateUrl: './vds-optilab.html',
  styleUrl: './vds-optilab.scss'
})
export class VDSOptilab {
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
    const title = 'VDS Optilab RI Detectors & Solutions | Spark Scientific';
    const description = 'Get high-performance VDS Optilab refractive index detectors for precise analysis. Spark Scientific provides trusted chromatography instruments and support.';
    const keywords = 'VDS Optilab, VDS Optilab HPLC columns, VDSpher silica gel columns, VDSpher Classic phase, VDSpher PUR phase, OptiAqua columns, Preparative chromatography columns VDS Optilab, Semi-preparative HPLC columns VDS Optilab, Analytical HPLC columns VDS Optilab, Ion exchange chromatography VDSpher, Normal phase chromatography VDS Optilab';
    this.dataService.updatemeta(title, description, keywords);
  }
}
