import { Component, ElementRef, ViewChild } from '@angular/core';
import { DataService } from '../../../services/data-service';

@Component({
  selector: 'app-scas-sumica-chemical-analysis-service',
  standalone: false,
  templateUrl: './scas-sumica-chemical-analysis-service.html',
  styleUrl: './scas-sumica-chemical-analysis-service.scss'
})
export class ScasSumicaChemicalAnalysisService {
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
    const title = 'Sumi Chiral HPLC Columns Supplier | Spark Scientific';
    const description = 'Order Sumi Chiral columns for advanced chiral separations. Spark Scientific ensures quality products and dependable lab solutions nationwide.';
    const keywords = 'Chemical Analysis Services, Analytical Testing Laboratory , Sumika Chemical Analysis Service, Integrated Analytical Company, Life Sciences Analytical Solutions, Pharmaceutical Testing Services, GLP and GMP Quality Assurance, Data Integrity in Pharmaceutical Analysis, Material Science Analysis, Environmental and Safety Evaluation, Carbon-Neutral Material Testing, Semiconductor Material Analysis, Mobility Material Research, Battery Material Evaluation, Regulatory Science Consulting, HPLC Column Supplier, Elemental Analyzer (Nitrogen, Carbon, Hydrogen), Scientific Evaluation Technology, Technical Analysis Partner, Analytical Technologies Think Tank';
    this.dataService.updatemeta(title, description, keywords);
  }
}
