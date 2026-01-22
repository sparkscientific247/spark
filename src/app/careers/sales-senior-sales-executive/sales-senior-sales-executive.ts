import { Component, OnInit, AfterViewInit } from '@angular/core';
import * as Aos from 'aos';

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

  constructor() {}

  // currentUrl = '';
  ngOnInit(): void {
    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic',
    });
    // Use window location only if it's not localhost
    const href = window.location.href;
    this.currentUrl = encodeURIComponent(
      href.includes('localhost')
        ? 'https://sparksci.in/careers/sales-senior-sales-executive'
        : href,
    );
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
  //  currentUrl = encodeURIComponent(window.location.href);
  share() {
    this.toggleShare();
  }

  onApplicationSubmit(formData: any) {
    console.log('Application Submitted:', formData);
  }

  copyLink() {
    navigator.clipboard.writeText(window.location.href);
    alert('Job link copied!');
  }
}
