import { Component, OnInit, AfterViewInit } from '@angular/core';
import Aos from 'aos';

@Component({
  selector: 'app-senior-sales-executive-life-science-mumbai',
  standalone: false,
  templateUrl: './senior-sales-executive-life-science-mumbai.html',
  styleUrl: './senior-sales-executive-life-science-mumbai.scss',
})
export class SeniorSalesExecutiveLifeScienceMumbai
  implements OnInit, AfterViewInit
{
  showShareIcons: boolean = false;
  // selectedJobTitle: string = '';

  job = {
    title: 'Senior Sales Executive – Life Science Products (3–5 Years)',
    company: 'Spark Scientific Pvt. Ltd.',
    location: ' Mumbai',
    experience: '3–5 Years',
    // Industry:'Industry: Life Science Instruments | Molecular Biology | Imaging Systems',
    Reporting: 'Regional Sales Manager / Business Head',
  };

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
        ? 'https://sparksci.in/careers/senior-sales-executive-life-science-mumbai'
        : href,
    );
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      Aos.refresh(); // Ensure AOS recalculates positions after view loads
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

  currentUrl = encodeURIComponent(window.location.href);

  copyLink() {
    navigator.clipboard.writeText(window.location.href);
    // alert('Job link copied!');
  }
}
