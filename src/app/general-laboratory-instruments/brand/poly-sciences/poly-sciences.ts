import { Component, ElementRef, ViewChild } from '@angular/core';
import { DataService } from '../../../services/data-service';

@Component({
  selector: 'app-poly-sciences',
  standalone: false,
  templateUrl: './poly-sciences.html',
  styleUrl: './poly-sciences.scss'
})
export class PolySciences {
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
    const title = 'Poly Sciences Laboratory Products | Spark Scientific';
    const description = 'Shop Poly Sciences analytical and laboratory consumables at Spark Scientific. Quality products for research, pharma, and industrial labs.';
    const keywords = 'Polysciences, Inc, Specialty chemicals, Fine chemicals manufacturer, Custom synthesis, Contract manufacturing, Laboratory reagents, High purity monomers, High purity polymers, Microspheres & particles, Polymer microspheres, Fluorescent microspheres, Polystyrene microspheres , Silica microspheres , Carboxylate microspheres, Sulfate microspheres , Amino-functional microspheres , Magnetic microparticles ,Fluoresbrite® fluorescent particles , Biodegradable polymers,Polysciences, Specialty monomer synthesis';
    this.dataService.updatemeta(title, description, keywords);
  }
}
