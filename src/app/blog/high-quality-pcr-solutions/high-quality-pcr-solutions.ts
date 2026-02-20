import { AfterViewInit, Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data-service';

@Component({
  selector: 'app-high-quality-pcr-solutions',
  standalone: false,
  templateUrl: './high-quality-pcr-solutions.html',
  styleUrl: './high-quality-pcr-solutions.scss'
})
export class HighQualityPcrSolutions implements OnInit, AfterViewInit {
  constructor(private dataService: DataService) { }

  ngOnInit() {
    this.dataService.updatemeta(
      "High Quality PCR Solutions: A Complete Workflow Guide for Reliable DNA Analysis",
      "Learn the complete PCR workflow to achieve high-quality DNA analysis with reliable results using optimized laboratory solutions and instruments.",
      "PCR workflow, DNA analysis, polymerase chain reaction, molecular biology, lab solutions, genetic testing, Spark Scientific Pvt. Ltd"
    )
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  }
}
