import { AfterViewInit, Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data-service';

@Component({
  selector: 'app-essential-lab-equipment-for-food-safety-quality-control-testing',
  standalone: false,
  templateUrl: './essential-lab-equipment-for-food-safety-quality-control-testing.html',
  styleUrl: './essential-lab-equipment-for-food-safety-quality-control-testing.scss'
})
export class EssentialLabEquipmentForFoodSafetyQualityControlTesting implements OnInit, AfterViewInit {
  constructor(private dataService: DataService) { }

  ngOnInit() {
    this.dataService.updatemeta(
      "Essential Lab Equipment for Food Safety & Quality Control Testing",
      "Learn about the essential laboratory instruments required for food safety and quality control testing to ensure compliance and accurate results.",
      "food safety lab equipment, quality control testing, laboratory instruments, food analysis, testing equipment, compliance labs,Spark Scientific Pvt. Ltd"
    )
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  }
}
