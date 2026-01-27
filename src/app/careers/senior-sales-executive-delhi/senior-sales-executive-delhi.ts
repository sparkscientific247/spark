import { Component, OnInit, AfterViewInit } from '@angular/core';
import Aos from 'aos';
import { Seo } from '../../services/seo';

@Component({
  selector: 'app-senior-sales-executive-delhi',
  standalone: false,
  templateUrl: './senior-sales-executive-delhi.html',
  styleUrl: './senior-sales-executive-delhi.scss'
})
export class SeniorSalesExecutiveDelhi implements OnInit, AfterViewInit {
  showShareIcons: boolean = false;
  selectedJobTitle: string = '';
  job = {
    title: 'Senior Sales Executive – HPLC Columns & Chromatography Consumables',
    company: 'Spark Scientific Pvt. Ltd.',
    location: 'Delhi',
    Experience: '3–5 Years'
  };

  currentUrl: string = '';
constructor(private seo: Seo) {}
ngOnInit(): void {
  const href = window.location.href;
  this.currentUrl = href.includes('localhost')
    ? 'https://sparksci.in/careers/senior-sales-executive-delhi'
    : href;

  // Set canonical + OG meta tags for Senior Sales Executive Delhi page
  this.seo.setCareersOgTags(
    this.currentUrl,
    'Senior Sales Executive – Delhi | Spark Scientific',
    'Join Spark Scientific as a Senior Sales Executive in Delhi. Drive sales of lab instruments and scientific equipment while growing your career.',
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

  onApplicationSubmit(formData: any) {
    console.log('Application Submitted:', formData);
  }
  //  currentUrl = encodeURIComponent(window.location.href);

  copyLink() {
    navigator.clipboard.writeText(window.location.href);
    // alert('Job link copied!');
  }
}
