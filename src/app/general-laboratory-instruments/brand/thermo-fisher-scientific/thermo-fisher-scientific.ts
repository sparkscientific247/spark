import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-thermo-fisher-scientific',
  standalone: false,
  templateUrl: './thermo-fisher-scientific.html',
  styleUrl: './thermo-fisher-scientific.scss'
})
export class ThermoFisherScientific {
ngOnInit(): void {
    // Scroll to top when this component loads
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
