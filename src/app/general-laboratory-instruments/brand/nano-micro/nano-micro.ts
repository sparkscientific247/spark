import { Component, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DataService } from '../../../services/data-service';

@Component({
  selector: 'app-nano-micro',
  standalone: false,
  templateUrl: './nano-micro.html',
  styleUrl: './nano-micro.scss'
})
export class NanoMicro {
@ViewChild('reversedPhaseHilicSection') reversedPhaseHilicSection!: ElementRef;
constructor(
    private route: ActivatedRoute,
    private dataService: DataService
  ) { }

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
    const title = 'Nano-Micro Chromatography Columns | Spark Scientific';
    const description = 'Discover Nano-Micro HPLC and specialty chromatography columns. Spark Scientific offers authentic products with professional technical assistance.';
    const keywords = 'ChromCore reversed-phase columns, ChromCore C18 columns, ChromCore AQ C18 column, ChromCore Polar C18 column, ChromCore 120 C18-T column,Normal phase HILIC columns, ChromCore NH2 HILIC column, High-purity porous silica particles, High-efficiency HPLC columns, Preparative chromatography columns, Semi-preparative LC columns, Chiral LC columns for enantiomer separation, Coated chiral chromatography column, Bonded chiral chromatography column, Sample preparation SPE products, Solid-phase extraction (SPE) columns';
    this.dataService.updatemeta(title, description, keywords);
  }
}
