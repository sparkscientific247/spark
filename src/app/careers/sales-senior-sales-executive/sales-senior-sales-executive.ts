import { Component, OnInit, AfterViewInit } from '@angular/core';
import * as Aos from 'aos';
import { Title, Meta } from '@angular/platform-browser';
@Component({
  selector: 'app-sales-senior-sales-executive',
  standalone: false,
  templateUrl: './sales-senior-sales-executive.html',
  styleUrl: './sales-senior-sales-executive.scss',
})
export class SalesSeniorSalesExecutive implements OnInit, AfterViewInit {
 showShareIcons: boolean = false;
  selectedJobTitle: string = '';
  currentUrl: string = '';

  job = {
    title: 'Sales / Senior Sales Executive – General Lab Instruments (DLAB)',
    company: 'Spark Scientific Private Limited',
    location: 'Hyderabad',
    department: 'Sales & Business Development',
    reports: 'Sales Manager / Regional Head',
    type: 'Full-Time | On-Site',
    about: `Spark Scientific Pvt. Ltd. is a leading distributor of laboratory and scientific equipment in India,
            serving pharma, biotech, research, diagnostics, and industrial laboratories. As an authorized DLAB partner,
            we deliver advanced liquid handling solutions nationwide.`,
    roleOverview: `This role is responsible for driving Pan-India sales of DLAB liquid handling products such as pipettes, dispensers, and controllers.
                  The position requires strong technical understanding, distributor management, and the ability to grow key accounts.`,
  };

   constructor(private titleService: Title, private metaService: Meta) {}

  ngOnInit(): void {
    // Initialize AOS animations
    Aos.init({ duration: 1000, once: true, mirror: true, easing: 'ease-out-cubic' });

    // Dynamic URL for sharing
    const href = window.location.href;
    this.currentUrl = encodeURIComponent(
      href.includes('localhost')
        ? 'https://sparksci.in/careers/sales-senior-sales-executive'
        : href
    );

    // Set page title
    this.titleService.setTitle(this.job.title);

    // Meta Description
    this.metaService.updateTag({
      name: 'description',
      content: `Apply for ${this.job.title}. Join a growing team and build your career in scientific sales.`,
    });

    // Open Graph for Facebook / LinkedIn
    this.metaService.updateTag({ property: 'og:title', content: this.job.title });
    this.metaService.updateTag({
      property: 'og:description',
      content: `Apply for ${this.job.title}. Join a growing team and build your career in scientific sales.`,
    });
    this.metaService.updateTag({
      property: 'og:image',
      content: 'https://sparksci.in/images/career-page-banner.jpeg',
    });
    this.metaService.updateTag({
      property: 'og:url',
      content: 'https://sparksci.in/careers/sales-senior-sales-executive',
    });
    this.metaService.updateTag({ property: 'og:type', content: 'website' });

    // Twitter Card
    this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.metaService.updateTag({ name: 'twitter:title', content: this.job.title });
    this.metaService.updateTag({
      name: 'twitter:description',
      content: `Apply for ${this.job.title}. Join a growing team and build your career in scientific sales.`,
    });
    this.metaService.updateTag({
      name: 'twitter:image',
      content: 'https://sparksci.in/images/career-page-banner.jpeg',
    });
  }
  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      Aos.refresh();
    }, 100);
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

  copyLink() {
    navigator.clipboard.writeText(
      'https://sparksci.in/careers/sales-senior-sales-executive',
    );
  }
}
