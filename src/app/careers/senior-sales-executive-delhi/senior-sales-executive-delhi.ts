import { Component, OnInit, AfterViewInit } from '@angular/core';
import Aos from 'aos';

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

    // currentUrl = '';
     ngOnInit(): void {
       Aos.init({
         duration: 1000,
         once: true,
         mirror: true,
         easing: 'ease-out-cubic',
       });
        // this.currentUrl = window.location.href;
         const href = window.location.href;
    this.currentUrl = encodeURIComponent(
      href.includes('localhost')
        ? 'https://sparksci.in/careers/senior-sales-executive-delhi'
        : href,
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

  onApplicationSubmit(formData: any) {
    console.log('Application Submitted:', formData);
  }
   currentUrl = encodeURIComponent(window.location.href);

  copyLink() {
    navigator.clipboard.writeText(window.location.href);
    // alert('Job link copied!');
  }
}
