import { Component } from '@angular/core';
import Aos from 'aos';

@Component({
  selector: 'app-sales-executive-hplc-columns-chromatography-consumables',
  standalone: false,
  templateUrl: './sales-executive-hplc-columns-chromatography-consumables.html',
  styleUrl: './sales-executive-hplc-columns-chromatography-consumables.scss'
})
export class SalesExecutiveHplcColumnsChromatographyConsumables {
  showShareIcons: boolean = false; // controls visibility of icons

 job = {
  title: 'Sales Executive – HPLC Columns & Chromatography Consumables',
      company: 'Spark Scientific Pvt. Ltd.',
      location: 'Delhi',
      department: 'Sales'
  };

apply() {
    alert('Apply action');
  }
  toggleShare() {
    this.showShareIcons = !this.showShareIcons;
  }

  share() {
    this.toggleShare(); // toggles visibility

  }
    ngOnInit(): void {
      Aos.init({
        duration: 1000,
        once: true,
        mirror: true,
        easing: 'ease-out-cubic',
      });
       const href = window.location.href;
    this.currentUrl = encodeURIComponent(
      href.includes('localhost')
        ? 'https://sparksci.in/careers/sales-executive-hplc-columns-chromatography-consumables'
        : href
    );
    }

    ngAfterViewInit(): void {
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        Aos.refresh(); // Ensure AOS recalculates positions after view loads
      }, 100);
    }
      selectedJobTitle: string = '';

onApplicationSubmit(formData: any) {
  console.log('Application Submitted:', formData);
  //
  }

   currentUrl = encodeURIComponent(window.location.href);
  copyLink() {
    navigator.clipboard.writeText(window.location.href);
    // alert('Job link copied!');
  }
}
