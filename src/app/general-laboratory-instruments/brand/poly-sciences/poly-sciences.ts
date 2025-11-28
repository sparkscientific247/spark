import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-poly-sciences',
  standalone: false,
  templateUrl: './poly-sciences.html',
  styleUrl: './poly-sciences.scss'
})
export class PolySciences {
ngOnInit(): void {
    // Scroll to top when this component loads
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
