import { Component } from '@angular/core';
import Aos from 'aos';
@Component({
  selector: 'app-lyo-series',
  standalone: false,
  templateUrl: './lyo-series.html',
  styleUrl: './lyo-series.scss'
})
export class LyoSeries {
 ngOnInit(): void {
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
