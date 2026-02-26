import { Component, ElementRef, ViewChild } from '@angular/core';
import { DataService } from '../../../services/data-service';


@Component({
  selector: 'app-poly-lc',
  standalone: false,
  templateUrl: './poly-lc.html',
  styleUrl: './poly-lc.scss'
})
export class PolyLc {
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
    const title = 'PolyLC HPLC Columns & Consumables | Spark Scientific';
    const description = 'Get PolyLC specialty HPLC columns for advanced separations. Spark Scientific offers genuine products with fast response and technical support.';
    const keywords = 'PolyLC, HPLC columns, Bioseparation columns, Hydrophilic interaction chromatography (HILIC), Hydrophobic interaction chromatography (HIC), Ion exchange chromatography, Size exclusion chromatography (SEC), Chromatography resins, Portable HPLC system, On-site HPLC, Hemoglobin variant analysis ,PolyLC, Peptide mapping, Protein purification, Monoclonal antibody characterization, Oligonucleotide / DNA analysis';
    this.dataService.updatemeta(title, description, keywords);
  }
}
