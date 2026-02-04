import { Component, OnInit, AfterViewInit } from '@angular/core';
import * as Aos from 'aos';
import { Title, Meta } from '@angular/platform-browser';
import { Seo } from '../../services/seo';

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

   constructor(private titleService: Title, private metaService: Meta, private seo: Seo) {}


ngOnInit(): void {
  const href = window.location.href;
  this.currentUrl = href.includes('localhost')
    ? 'https://sparksci.in/careers/sales-senior-sales-executive'
    : href;

  // Set canonical + OG meta tags for Senior Sales Executive page
  this.seo.setCareersOgTags(
    this.currentUrl,
    'Senior Sales Executive | Spark Scientific',
    'Join Spark Scientific as a Senior Sales Executive. Drive sales of lab instruments and scientific equipment while growing your career.',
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
     alert('link copied');
  }
}
