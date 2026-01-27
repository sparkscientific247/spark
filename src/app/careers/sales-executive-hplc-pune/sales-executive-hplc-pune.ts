import { Component, OnInit, AfterViewInit } from '@angular/core';
import Aos from 'aos';
import { Seo } from '../../services/seo';
@Component({
  selector: 'app-sales-executive-hplc-pune',
  standalone: false,
  templateUrl: './sales-executive-hplc-pune.html',
  styleUrl: './sales-executive-hplc-pune.scss'
})
export class SalesExecutiveHplcPune implements OnInit, AfterViewInit {
showShareIcons: boolean = false;
  selectedJobTitle: string = '';

  job = {
    title: 'Sales Executive – HPLC Columns & Chromatography Consumables',
    company: 'Spark Scientific Pvt. Ltd.',
    location: 'Pune',
  };
currentUrl: string = '';
constructor(private seo: Seo) {}
ngOnInit(): void {
  const href = window.location.href;
  this.currentUrl = href.includes('localhost')
    ? 'https://sparksci.in/careers/sales-executive-hplc-pune'
    : href;

  // Set canonical + OG meta tags only
  this.seo.setCareersOgTags(
    this.currentUrl,
    'Sales Executive – HPLC Columns & Chromatography Consumables | Spark Scientific',
    'Join Spark Scientific as a Sales Executive in Pune for HPLC columns and chromatography consumables. Grow your career in lab instruments and scientific equipment.',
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
      Aos.refresh();
    }, 100);
  }

  apply() {
    alert('Apply action');
  }

  toggleShare() {
    this.showShareIcons = !this.showShareIcons;
  }

  share() {
    this.toggleShare();
  }
  //  currentUrl = encodeURIComponent(window.location.href);

  onApplicationSubmit(formData: any) {
    console.log('Application Submitted:', formData);
  }

  copyLink() {
    navigator.clipboard.writeText(window.location.href);
    // alert('Job link copied!');
  }
}
