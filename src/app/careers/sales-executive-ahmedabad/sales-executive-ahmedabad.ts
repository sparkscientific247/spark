import { Component } from '@angular/core';
import Aos from 'aos';
import { Seo } from '../../services/seo';

@Component({
  selector: 'app-sales-executive-ahmedabad',
  standalone: false,
  templateUrl: './sales-executive-ahmedabad.html',
  styleUrl: './sales-executive-ahmedabad.scss',
})
export class SalesExecutiveAhmedabad {
  showShareIcons: boolean = false; // controls visibility of icons
  selectedJobTitle: string = '';

  job = {
    title: 'Sales Executive – General Lab Instruments',
    company: 'Spark Scientific Pvt. Ltd.',
    location: 'Ahmedabad',
    Industry: 'Scientific Equipment / Laboratory Instruments',
    Experience: '1–3 Years',
    Reports: 'Sales Manager / Regional Head',
  };

  currentUrl: string = '';

constructor(private seo: Seo) {}
ngOnInit(): void {
  const href = window.location.href;
  this.currentUrl = href.includes('localhost')
    ? 'https://sparksci.in/careers/sales-executive-ahmedabad'
    : href;

  // Make sure this image URL is accessible in a browser
 const shareImage = 'https://sparksci.in/images/career-page-banner.jpeg';


  this.seo.setCareersOgTags(
    this.currentUrl,
    'Sales Executive – Ahmedabad | Spark Scientific',
    'Join Spark Scientific as a Sales Executive in Ahmedabad. Grow your career in lab instruments and scientific equipment.',
    shareImage
  );

  Aos.init({
    duration: 1000,
    once: true,
    easing: 'ease-out-cubic',
  });
}

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      Aos.refresh(); // Ensure AOS recalculates positions after view loads
    }, 100);
  }
  apply() {
    alert('Apply action');
  }
  toggleShare() {
    this.showShareIcons = !this.showShareIcons;
  }

  share() {
    this.toggleShare(); // toggles visibility
  }


  onApplicationSubmit(formData: any) {
    console.log('Application Submitted:', formData);
    // Here you can call your API to submit the form
  }

  // currentUrl = encodeURIComponent(window.location.href);

   copyLink() {
    navigator.clipboard.writeText(
      'https://sparksci.in/careers/sales-executive-ahmedabad',
    );
  }
}
