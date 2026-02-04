import { Component } from '@angular/core';
import Aos from 'aos';
import { Seo } from '../../services/seo';

@Component({
  selector: 'app-sales-executive-hplc-columns-chromatography-consumables',
  standalone: false,
  templateUrl: './sales-executive-hplc-columns-chromatography-consumables.html',
  styleUrl: './sales-executive-hplc-columns-chromatography-consumables.scss',
})
export class SalesExecutiveHplcColumnsChromatographyConsumables {
  showShareIcons: boolean = false; // controls visibility of icons

  job = {
    title: 'Sales Executive – HPLC Columns & Chromatography Consumables',
    company: 'Spark Scientific Pvt. Ltd.',
    location: 'Delhi',
    department: 'Sales',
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

  currentUrl: string = '';
  constructor(private seo: Seo) {}
  ngOnInit(): void {
    const href = window.location.href;
    this.currentUrl = href.includes('localhost')
      ? 'https://sparksci.in/careers/sales-executive-hplc-columns-chromatography-consumables'
      : href;

    // Set canonical + OG meta tags only
    this.seo.setCareersOgTags(
      this.currentUrl,
      'Sales Executive – HPLC Columns & Chromatography Consumables | Spark Scientific',
      'Join Spark Scientific as a Sales Executive for HPLC columns and chromatography consumables. Grow your career in lab instruments and scientific equipment.',
      'https://sparksci.in/assets/images/career-banner.jpg',
    );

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
  selectedJobTitle: string = '';

  onApplicationSubmit(formData: any) {
    console.log('Application Submitted:', formData);
    //
  }

  //  currentUrl = encodeURIComponent(window.location.href);
  copyLink() {
    navigator.clipboard.writeText(window.location.href);
    alert('link copied');
  }
}
