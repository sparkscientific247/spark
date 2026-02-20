import { Component } from '@angular/core';
import { DataService } from '../../services/data-service';

@Component({
  selector: 'app-western-blot-reproducibility-issues',
  standalone: false,
  templateUrl: './western-blot-reproducibility-issues.html',
  styleUrl: './western-blot-reproducibility-issues.scss'
})
export class WesternBlotReproducibilityIssues {
  constructor(private dataService: DataService) { }

  ngOnInit() {
    this.dataService.updatemeta(
      "Western Blot Reproducibility Issues: Why Results Vary and How to Address Them",
      "Learn why Western blot results vary and discover proven methods to improve reproducibility, accuracy, and consistency in your protein analysis experiments.",
      "western blot reproducibility, protein analysis, lab errors, blotting techniques, research accuracy, troubleshooting western blot, Spark Scientific Pvt. Ltd"
    )
  }
}
