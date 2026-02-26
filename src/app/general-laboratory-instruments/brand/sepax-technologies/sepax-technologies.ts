import { Component, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DataService } from '../../../services/data-service';

@Component({
  selector: 'app-sepax-technologies',
  standalone: false,
  templateUrl: './sepax-technologies.html',
  styleUrl: './sepax-technologies.scss'
})
export class SepaxTechnologies {
@ViewChild('reversedPhaseHilicSection') reversedPhaseHilicSection!: ElementRef;

constructor(
    private route: ActivatedRoute,
    private dataService: DataService
  ) { }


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
    const title = 'Sepex Technologies HPLC Columns | Spark Scientific';
    const description = 'Explore Sepex Technologies chromatography columns for accurate analysis. Spark Scientific delivers premium lab solutions with expert service.';
    const keywords = 'Bioseparation, Chromatography Columns, HPLC Columns, Process Chromatography, Preparative Chromatography, Analytical Chromatography, Bulk Chromatography Media, Resin Manufacturing, Size Exclusion Chromatography (SEC), Ion Exchange Chromatography (IEX), Hydrophobic Interaction Chromatography (HIC), Affinity Chromatography, Mixed-Mode Chromatography, Reversed Phase (RP) Chromatography, Surface Chemistry, Ligand Immobilization';
    this.dataService.updatemeta(title, description, keywords);
  }
}
