import { Component, OnInit } from '@angular/core';
import { DataService } from '../../../services/data-service';

@Component({
  selector: 'app-thermo-fisher-scientific',
  standalone: false,
  templateUrl: './thermo-fisher-scientific.html',
  styleUrl: './thermo-fisher-scientific.scss'
})
export class ThermoFisherScientific {
  constructor(private dataService: DataService) {}
  ngOnInit(): void {
    this.dataService.setCanonicalUrl(window.location.href);
    // Scroll to top when this component loads
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.setSEO();
  }
   setSEO() {
    const title = 'Thermo Fisher Scientific Products Supplier | Spark Scientific';
    const description = 'Source Thermo Fisher Scientific chromatography and lab solutions from Spark Scientific. Reliable supply, authentic products, and expert assistance.';
    const keywords = 'Thermo Fisher Scientific, Thermo Fisher India, Laboratory instruments & reagents, Scientific research tools, Life science solutions, Analytical instrumentation, Specialty chemicals, Clinical diagnostics, Lab consumables & supplies, Laboratory services, Protein biology research, Diagnostics & clinical testing, Environmental / chemical analysis, Genomics & gene expression studies, Bioprocessing & scale-up manufacturing, Synthetic biology, High-throughput screening';
    this.dataService.updatemeta(title, description, keywords);
  }
}
