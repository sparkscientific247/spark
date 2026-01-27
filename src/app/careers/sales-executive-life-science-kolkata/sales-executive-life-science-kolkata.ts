import { Component, OnInit, AfterViewInit } from '@angular/core';
import Aos from 'aos';
import { Seo } from '../../services/seo';

@Component({
  selector: 'app-sales-executive-life-science-kolkata',
  standalone: false,
  templateUrl: './sales-executive-life-science-kolkata.html',
  styleUrl: './sales-executive-life-science-kolkata.scss',
})
export class SalesExecutiveLifeScienceKolkata implements OnInit, AfterViewInit {
  showShareIcons: boolean = false;

  job = {
    title: 'Sales Executive – Life Science Products (1–3 Years)',
    company: 'Spark Scientific Pvt. Ltd.',
    location: 'Kolkata',
    department: 'Life Science Products',
    Experience: '1–3 Years',
    type: 'Full-Time',
    Industry: 'Life Science Instruments / Molecular Biology Equipment',
    description:
      'Spark Scientific Pvt. Ltd. is a fast-growing supplier of life science instruments across India.',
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
      ? 'https://sparksci.in/careers/sales-executive-life-science-kolkata'
      : href;

    // Set canonical + OG meta tags only
    this.seo.setCareersOgTags(
      this.currentUrl,
      'Sales Executive – Life Science | Spark Scientific',
      'Join Spark Scientific as a Sales Executive in Kolkata for Life Science instruments. Grow your career in lab instruments and scientific equipment.',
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

  // currentUrl = encodeURIComponent(window.location.href);
  copyLink() {
    navigator.clipboard.writeText(window.location.href);
    // alert('Job link copied!');
  }
}
