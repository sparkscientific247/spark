import { Component } from '@angular/core';
import Aos from 'aos';

@Component({
  selector: 'app-sales-senior-sales-executive-hyderabad',
  standalone: false,
  templateUrl: './sales-senior-sales-executive-hyderabad.html',
  styleUrl: './sales-senior-sales-executive-hyderabad.scss'
})
export class SalesSeniorSalesExecutiveHyderabad {
  job = {
    title: 'Sales/Senior Sales Executive – General Laboratory Instruments',
    company: 'Spark Scientific Pvt. Ltd.',
    location: 'Hyderabad, TS',
    type: 'Full-Time | On-Site'
  };

  apply() {
    alert('Apply action');
  }

  share() {
    alert('Share action');
  }
    ngOnInit(): void {
      Aos.init({
        duration: 1000,
        once: true,
        mirror: true,
        easing: 'ease-out-cubic',
      });
    }

    ngAfterViewInit(): void {
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        Aos.refresh(); // Ensure AOS recalculates positions after view loads
      }, 100);
    }

}

