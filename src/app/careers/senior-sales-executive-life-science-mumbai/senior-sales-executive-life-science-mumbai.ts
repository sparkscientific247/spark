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
  selectedJobTitle: string = '';

  job = {
    title: 'Senior Sales Executive – Life Science Products (3–5 Years)',
    company: 'Spark Scientific Pvt. Ltd.',
    location: ' Mumbai',
    experience: '3–5 Years',
    // Industry:'Industry: Life Science Instruments | Molecular Biology | Imaging Systems',
    Reporting: 'Regional Sales Manager / Business Head'
  };

    currentUrl = '';
     ngOnInit(): void {
       Aos.init({
         duration: 1000,
         once: true,
         mirror: true,
         easing: 'ease-out-cubic',
       });
        this.currentUrl = window.location.href;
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
    alert('Job link copied!');
  }
}
