import { AfterViewInit, Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data-service';

@Component({
  selector: 'app-organoids-spheroids',
  standalone: false,
  templateUrl: './organoids-spheroids.html',
  styleUrl: './organoids-spheroids.scss'
})
export class OrganoidsSpheroids implements OnInit, AfterViewInit {
  constructor(private dataService: DataService) { }

  ngOnInit() {
    this.dataService.updatemeta(
      "Organoids and Spheroids: Powerful 3D Cell Culture Models Revolutionizing Modern Biology",
      "Explore how organoids and spheroids are transforming biological research with advanced 3D cell culture models for drug discovery, disease modeling, and precision medicine.",
      "organoids, spheroids, 3D cell culture models, modern biology, cell culture research, drug discovery, disease modeling, biotechnology, Spark Scientific Pvt. Ltd"
    )
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  }
}
