import { Component, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DataService } from '../../../services/data-service';
@Component({
  selector: 'app-macharey-nagel',
  standalone: false,
  templateUrl: './macharey-nagel.html',
  styleUrl: './macharey-nagel.scss'
})
export class MachareyNagel {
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
    const title = 'Macherey-Nagel Columns & Consumables | Spark Scientific';
    const description = 'Explore Macherey-Nagel chromatography columns and lab consumables. Spark Scientific delivers authentic products with reliable technical assistance.';
    const keywords = 'MACHEREY-NAGEL, MACHEREY-Nagel analytical chemistry, Filtration products MACHEREY-NAGEL, Chromatography consumables, HPLC columns MACHEREY-NAGEL, GC columns MACHEREY-NAGEL, SPE columns MN-net, Filter membranes MN-net, Test strips water analysis MACHEREY-NAGEL, Rapid test papers MACHEREY-NAGEL, Bioanalysis kits MACHEREY-NAGEL, DNA purification kits, Protein purification, Water analysis test kits';
    this.dataService.updatemeta(title, description, keywords);
  }
}
