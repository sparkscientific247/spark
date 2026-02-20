import { AfterViewInit, Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data-service';

@Component({
  selector: 'app-magnetic-stir-bar-selection-guide',
  standalone: false,
  templateUrl: './magnetic-stir-bar-selection-guide.html',
  styleUrl: './magnetic-stir-bar-selection-guide.scss'
})
export class MagneticStirBarSelectionGuide implements OnInit, AfterViewInit {
  constructor(private dataService: DataService) { }

  ngOnInit() {
    this.dataService.updatemeta(
      "Magnetic Stir Bar Selection Guide: Pick the Perfect One to Transform Your Lab Mixing",
      "Choose the right magnetic stir bar for your lab needs with this complete selection guide to improve mixing efficiency and experiment reliability.",
      "magnetic stir bar, lab mixing tools, stirrer selection guide, laboratory accessories, mixing efficiency, Spark Scientific Pvt. Ltd"
    )
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  }
}
