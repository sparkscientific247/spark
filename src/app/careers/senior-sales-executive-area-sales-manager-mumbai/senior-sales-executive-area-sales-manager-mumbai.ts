import { Component, OnInit, AfterViewInit } from '@angular/core';
import * as Aos from 'aos';
import { Seo } from '../../services/seo';

@Component({
  selector: 'app-senior-sales-executive-area-sales-manager-mumbai',
  standalone: false,
  templateUrl: './senior-sales-executive-area-sales-manager-mumbai.html',
  styleUrl: './senior-sales-executive-area-sales-manager-mumbai.scss',
})
export class SeniorSalesExecutiveAreaSalesManagerMumbai
  implements OnInit, AfterViewInit
{
  showShareIcons: boolean = false; // controls visibility of icons

  job = {
    title:
      'Senior Sales Executive / Area Sales Manager – General Lab Instruments',
    company: 'Spark Scientific Pvt. Ltd.',
    location: 'Mumbai',
    Industry: 'Scientific Equipment / Laboratory Instruments',
    Experience: '3–5 Years',
    Reports: 'Regional Head',
  };

currentUrl: string = '';
constructor(private seo: Seo) {}
ngOnInit(): void {
  const href = window.location.href;
  this.currentUrl = href.includes('localhost')
    ? 'https://sparksci.in/careers/senior-sales-executive-area-sales-manager-mumbai'
    : href;

  // Set canonical + OG meta tags for Senior Sales Executive / Area Sales Manager Mumbai page
  this.seo.setCareersOgTags(
    this.currentUrl,
    'Senior Sales Executive / Area Sales Manager – Mumbai | Spark Scientific',
    'Join Spark Scientific as a Senior Sales Executive / Area Sales Manager in Mumbai. Lead sales of lab instruments and scientific equipment while growing your career.',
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
    // alert('Job link copied!');
  }
}
