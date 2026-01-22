import { Component, OnInit, AfterViewInit } from '@angular/core';
import Aos from 'aos';

@Component({
  selector: 'app-sales-executive-life-science-kolkata',
  standalone: false,
  templateUrl: './sales-executive-life-science-kolkata.html',
  styleUrl: './sales-executive-life-science-kolkata.scss',
})
export class SalesExecutiveLifeScienceKolkata implements OnInit, AfterViewInit {
  showShareIcons: boolean = false;
  selectedJobTitle: string = '';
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
  //  currentUrl = '';
    ngOnInit(): void {
      Aos.init({
        duration: 1000,
        once: true,
        mirror: true,
        easing: 'ease-out-cubic',
      });
      //  this.currentUrl = window.location.href;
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
    alert('Job link copied!');
  }
}
