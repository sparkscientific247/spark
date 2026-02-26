import { Component, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DataService } from '../../../services/data-service';

@Component({
  selector: 'app-biocomma',
  standalone: false,
  templateUrl: './biocomma.html',
  styleUrl: './biocomma.scss'
})
export class Biocomma {
 @ViewChild('reversedPhaseHilicSection') reversedPhaseHilicSection!: ElementRef;

 constructor(
    private route: ActivatedRoute,
  private dataService: DataService
  ) { }


  ngOnInit(): void {
    // Scroll to top when the component loads
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.dataService.setCanonicalUrl(window.location.href);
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

    ngAfterViewInit() {
    this.route.fragment.subscribe(fragment => {
      if (fragment) {
        setTimeout(() => {
          const el = document.getElementById(fragment);
          if (el) {
            const headerOffset = 70; // 👈 your sticky header height
            const elementPosition = el.getBoundingClientRect().top;
            const offsetPosition =
              elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            });
          }
        });
      }
    });
  }

   setSEO() {
    const title = 'Biocomma Chromatography Columns Supplier | Spark Scientific';
    const description = 'Buy Biocomma ion exchange and protein purification columns from Spark Scientific. Trusted supplier for research and industrial laboratories.';
    const keywords = 'Lab Filtration Consumables, Sample Preparation Products, SPE QuEChERS Kits, Nucleic Acid Extraction Columns, Oligonucleotide Synthesis Solutions, Chromatography Mass Spectrometry Columns, Proteomics Consumables, Bioprocess Consumables, Laboratory Filtration Products, Disposable Erlenmeyer Flasks, Microporous Filtration Membranes, Solid Phase Extraction Cartridges, Biological Sample Collection Kits, Gene Detection Consumables, Protein Purification Columns';
    this.dataService.updatemeta(title, description, keywords);
  }
}
