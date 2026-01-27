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
  }
}
