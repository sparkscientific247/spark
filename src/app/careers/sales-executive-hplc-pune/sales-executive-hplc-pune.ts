import { Component, OnInit, AfterViewInit } from '@angular/core';
import Aos from 'aos';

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

    ngOnInit(): void {
      Aos.init({
        duration: 1000,
        once: true,
        mirror: true,
        easing: 'ease-out-cubic',
      });
      //  this.currentUrl = window.location.href;

       const href = window.location.href;
    this.currentUrl = encodeURIComponent(
      href.includes('localhost')
        ? 'https://sparksci.in/careers/sales-executive-hplc-pune'
        : href
    );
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
   currentUrl = encodeURIComponent(window.location.href);

  onApplicationSubmit(formData: any) {
    console.log('Application Submitted:', formData);
  }

  copyLink() {
    navigator.clipboard.writeText(window.location.href);
    // alert('Job link copied!');
  }
}
