import { AfterViewInit, Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data-service';

@Component({
  selector: 'app-are-you-losing-data-due-to-detection-system-saturation-in-your-western-blots',
  standalone: false,
  templateUrl: './are-you-losing-data-due-to-detection-system-saturation-in-your-western-blots.html',
  styleUrl: './are-you-losing-data-due-to-detection-system-saturation-in-your-western-blots.scss'
})
export class AreYouLosingDataDueToDetectionSystemSaturationInYourWesternBlots implements OnInit, AfterViewInit {
  constructor(private dataService: DataService) { }

  ngOnInit() {
    this.dataService.updatemeta(
      "Are You Losing Data Due to Detection System Saturation in Your Western Blots",
      "Understand detection system saturation in Western blots and learn strategies to prevent signal overload and ensure reliable quantitative protein results.",
      "western blot saturation, signal detection, data loss, protein quantification, imaging sensitivity, blot optimization, Spark Scientific Pvt. Ltd"
    )
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  }
}
