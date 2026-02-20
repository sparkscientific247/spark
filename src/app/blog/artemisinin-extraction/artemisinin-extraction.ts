import { AfterViewInit, Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data-service';

@Component({
  selector: 'app-artemisinin-extraction',
  standalone: false,
  templateUrl: './artemisinin-extraction.html',
  styleUrl: './artemisinin-extraction.scss'
})
export class ArtemisininExtraction implements OnInit, AfterViewInit {
  constructor(private dataService: DataService) { }

  ngOnInit() {
    this.dataService.updatemeta(
      "Artemisinin Extraction: Complete Lab Process Guide for Indian Researchers & Pharma Teams",
      "A complete laboratory guide to artemisinin extraction for Indian researchers and pharmaceutical teams, covering methods, safety, and best practices.",
      "artemisinin extraction, pharmaceutical research India, lab extraction process, herbal compound isolation, pharma laboratory methods, Spark Scientific Pvt. Ltd"
    )
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  }
}
