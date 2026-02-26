import { Component, ElementRef, ViewChild } from '@angular/core';
import { DataService } from '../../../services/data-service';


@Component({
  selector: 'app-shodex',
  standalone: false,
  templateUrl: './shodex.html',
  styleUrl: './shodex.scss'
})
export class Shodex {
@ViewChild('reversedPhaseHilicSection') reversedPhaseHilicSection!: ElementRef;
  constructor(private dataService: DataService) {}
  ngOnInit(): void {
    this.dataService.setCanonicalUrl(window.location.href);
    // Scroll to top when the component loads
     this. setSEO();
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
   setSEO() {
    const title = 'Shodex Standards | HPLC Calibration & SEC Standards – Spark Scientific';
    const description = 'Explore high-quality Shodex calibration standards and SEC kits for HPLC/GPC chromatography. Precision standards for accurate analysis and reliable laboratory results.';
    const keywords = 'Shodex HPLC Columns, Polymer-based HPLC Columns, Size Exclusion Chromatography (SEC) Columns, Aqueous SEC Columns, Organic GPC Columns, Sugar Analysis HPLC Columns, HILIC Columns — Shodex, Ion Exchange Chromatography Columns, Anion Exchange HPLC Columns, Cation Exchange HPLC Columns, Chiral HPLC Columns, Calibration Standards for SEC, Pullulan Calibration Standards, Polystyrene Calibration Standards, Reversed Phase Polymer Columns, USP Compliant HPLC Columns, HPLC Column Distributors, High-pH Resistant HPLC Columns, Protein & Antibody Analysis Columns, Analytical Chromatography Solutions';
    this.dataService.updatemeta(title, description, keywords);
  }
}
