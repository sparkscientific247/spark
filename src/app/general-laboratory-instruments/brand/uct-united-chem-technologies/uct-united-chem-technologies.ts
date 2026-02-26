import { Component, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DataService } from '../../../services/data-service';

@Component({
  selector: 'app-uct-united-chem-technologies',
  standalone: false,
  templateUrl: './uct-united-chem-technologies.html',
  styleUrl: './uct-united-chem-technologies.scss'
})
export class UctUnitedChemTechnologies {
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
    const title = 'UCT SPE Columns & Sample Prep Solutions | Spark Scientific';
    const description = 'Order UCT solid phase extraction (SPE) columns and sample prep products. Spark Scientific ensures reliable supply and expert lab support.';
    const keywords = 'HPLC columns from UCT, Vacuum extraction manifolds, Positive pressure sample prep manifold, PFAS extraction solutions, Derivatization reagents for sample prep, GC liners deactivated with silane, Selectra HPLC columns, Beta-glucuronidase enzyme (SelectraZyme), Forensic toxicology testing kits, Analytical toxicology kits, Environmental sample preparation, Clinical sample prep solutions, Forensic analytical chemistry, Agricultural residue testing, Specialty chemical manufacturing, Organosilane chemistry';
    this.dataService.updatemeta(title, description, keywords);
  }
}
