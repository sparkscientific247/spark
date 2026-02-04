import { Component } from '@angular/core';
import Aos from 'aos';
import { Seo } from '../../services/seo';


@Component({
  selector: 'app-sales-senior-sales-executive-mumbai',
  standalone: false,
  templateUrl: './sales-senior-sales-executive-mumbai.html',
  styleUrl: './sales-senior-sales-executive-mumbai.scss'
})
export class SalesSeniorSalesExecutiveMumbai {
    showShareIcons: boolean = false; // controls visibility of icons

 job = {
    title: 'Sales Executive / Senior Sales Executive – General Lab Instruments',
    company: 'Spark Scientific Pvt. Ltd.',
    location: 'Mumbai',
    Industry: 'Scientific Equipment / Laboratory Instruments',
  Experience: '1–3 Years',
  Reports: 'Sales Manager / Regional Head',
    type: 'Full-Time | On-Site'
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
    ? 'https://sparksci.in/careers/sales-senior-sales-executive-mumbai'
    : href;

  // Set canonical + OG meta tags for Senior Sales Executive Mumbai page
  this.seo.setCareersOgTags(
    this.currentUrl,
    'Senior Sales Executive – Mumbai | Spark Scientific',
    'Join Spark Scientific as a Senior Sales Executive in Mumbai. Drive sales of lab instruments and scientific equipment while growing your career.',
    'https://sparksci.in/assets/images/career-banner.jpg'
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
  // currentUrl = encodeURIComponent(window.location.href);

  copyLink() {
    navigator.clipboard.writeText(window.location.href);
 alert('link copied');
  }
}
