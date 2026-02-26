import { Component, ElementRef, ViewChild } from '@angular/core';
import { DataService } from '../../../services/data-service';


@Component({
  selector: 'app-nano-chrom',
  standalone: false,
  templateUrl: './nano-chrom.html',
  styleUrl: './nano-chrom.scss'
})
export class NanoChrom {
@ViewChild('reversedPhaseHilicSection') reversedPhaseHilicSection!: ElementRef;
  constructor(private dataService: DataService) {}
  ngOnInit(): void {
    this.dataService.setCanonicalUrl(window.location.href);
    // Scroll to top when the component loads
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.setSEO() ;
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
    const title = 'NanoChrom HPLC Columns Supplier | Spark Scientific';
    const description = 'Get NanoChrom high-performance HPLC columns from Spark Scientific. Premium chromatography solutions for research and pharma labs.';
    const keywords = 'NanoChrom Technologies, NanoChrom chromatography consumables, HPLC column manufacturer, UHPLC column supplier, ChromCore LC columns, ChromCore reversed-phase columns, ChromCore normal phase columns, ChromCore HILIC columns, ChromCore ion exchange columns, ChromCore application-specific columns, ChromCore UHPLC columns, ChromCore silica columns, ChromCore NH2 columns, ChromCore sugar columns, BioCore chromatography columns, Biopharmaceutical separation columns, Protein, peptide, oligonucleotide separation';
    this.dataService.updatemeta(title, description, keywords);
  }
}
