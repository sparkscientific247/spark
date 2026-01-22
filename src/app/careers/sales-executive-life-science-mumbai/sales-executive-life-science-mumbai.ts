import { Component } from '@angular/core';
import Aos from 'aos';

@Component({
  selector: 'app-sales-executive-life-science-mumbai',
  standalone: false,
  templateUrl: './sales-executive-life-science-mumbai.html',
  styleUrl: './sales-executive-life-science-mumbai.scss',
})
export class SalesExecutiveLifeScienceMumbai {
  showShareIcons: boolean = false; // controls visibility of icons
  job = {
    title: 'Sales Executive – Life Science Products (1–3 Years)',
    company: 'Spark Scientific Pvt. Ltd.',
    location: 'Mumbai',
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
  //  currentUrl = '';
  ngOnInit(): void {
    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic',
    });
    const href = window.location.href;
    this.currentUrl = encodeURIComponent(
      href.includes('localhost')
        ? 'https://sparksci.in/careers/sales-executive-life-science-mumbai'
        : href,
    );
    //  this.currentUrl = window.location.href;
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
  currentUrl = encodeURIComponent(window.location.href);

  copyLink() {
    navigator.clipboard.writeText(window.location.href);
    // alert('Job link copied!');
  }
}
