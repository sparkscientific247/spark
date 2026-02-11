import { Component } from '@angular/core';
import Aos from 'aos';
import { DataService } from '../services/data-service';

@Component({
  selector: 'app-lyo-series',
  standalone: false,
  templateUrl: './lyo-series.html',
  styleUrl: './lyo-series.scss'
})
export class LyoSeries {
    constructor(private dataService: DataService) {}
 ngOnInit(): void {

    // ✅ SEO Meta Update
    this.dataService.updatemeta(
      'LYO Series Freeze Dryer Systems - Spark Scientific Pvt. Ltd',
      'Spark Scientific Pvt. Ltd presents LYO Series Freeze Dryer Systems — LYO 4055/4085, 6055/6085/6105, 8055/8085/8105 & 9055/9085/9105 — premium laboratory and industrial freeze dryers with advanced vacuum control systems.',
      'LYO 4055 Freeze Dryer, LYO 6055 Freeze Dryer, LYO 8055 Freeze Dryer, LYO 9055 Freeze Dryer, LYO 4085, LYO 6085, LYO 8085, LYO 9085, LYO 6105, LYO 8105, LYO 9105, LFD Series Freeze Dryer, Freeze Dryer, Laboratory Freeze Dryer, Lyophilizer, Freeze Drying Equipment, SPARK LYO Freeze Dryer, Pilot Freeze Dryer, Vacuum Control System, Pharmaceutical Freeze Dryer'
    );

    // ✅ Fixed Canonical
    this.dataService.setFixedCanonical('https://sparksci.in/lyo-series');
    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic',
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

scrollTo(id: string): void {
  const element = document.getElementById(id);
  if (element) {
    const yOffset = -100; // adjust if you have header
    const y =
      element.getBoundingClientRect().top +
      window.pageYOffset +
      yOffset;

    window.scrollTo({
      top: y,
      behavior: 'smooth'
    });
  }
}

}
