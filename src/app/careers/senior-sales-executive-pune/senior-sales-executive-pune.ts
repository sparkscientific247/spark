import { Component, OnInit, AfterViewInit } from '@angular/core';
import Aos from 'aos';
import { Seo } from '../../services/seo';

@Component({
  selector: 'app-senior-sales-executive-pune',
  standalone: false,
  templateUrl: './senior-sales-executive-pune.html',
  styleUrl: './senior-sales-executive-pune.scss',
})
export class SeniorSalesExecutivePune implements OnInit, AfterViewInit {
  showShareIcons: boolean = false;

  job = {
    title: 'Senior Sales Executive – HPLC Columns & Chromatography Consumables',
    company: 'Spark Scientific Pvt. Ltd.',
    location: 'Pune',
    Experience: '3–5 Years',
  };
currentUrl: string = '';
constructor(private seo: Seo) {}
ngOnInit(): void {
  const href = window.location.href;
  this.currentUrl = href.includes('localhost')
    ? 'https://sparksci.in/careers/senior-sales-executive-pune'
    : href;

  // Set canonical + OG meta tags for Senior Sales Executive Pune page
  this.seo.setCareersOgTags(
    this.currentUrl,
    'Senior Sales Executive – Pune | Spark Scientific',
    'Join Spark Scientific as a Senior Sales Executive in Pune. Lead sales of scientific and lab equipment while growing your career in life science and chromatography solutions.',
    'https://sparksci.in/assets/images/career-banner.jpg'
  );

  Aos.init({
    duration: 1000,
    once: true,
    mirror: true,
    easing: 'ease-out-cubic',
  });
}

  // ngOnInit(): void {
  //    this.seo.setCareersCanonicalOnly(
  //   'https://sparksci.in/careers/senior-sales-executive-pune'
  // );
  //   Aos.init({
  //     duration: 1000,
  //     once: true,
  //     mirror: true,
  //     easing: 'ease-out-cubic',
  //   });
  //   const href = window.location.href;
  //   this.currentUrl = encodeURIComponent(
  //     href.includes('localhost')
  //       ? 'https://sparksci.in/careers/senior-sales-executive-pune'
  //       : href,
  //   );
  // }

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
  selectedJobTitle: string = '';

  onApplicationSubmit(formData: any) {
    console.log('Application Submitted:', formData);
    // Here you can call your API to submit the form
  }

  // currentUrl = encodeURIComponent(window.location.href);

  copyLink() {
    navigator.clipboard.writeText(window.location.href);
     alert('link copied');
  }
}
