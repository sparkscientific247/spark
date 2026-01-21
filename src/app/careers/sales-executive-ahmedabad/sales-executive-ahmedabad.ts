import { Component } from '@angular/core';
import Aos from 'aos';
import { Router } from '@angular/router'
@Component({
  selector: 'app-sales-executive-ahmedabad',
  standalone: false,
  templateUrl: './sales-executive-ahmedabad.html',
  styleUrl: './sales-executive-ahmedabad.scss'
})
export class SalesExecutiveAhmedabad {
  showShareIcons: boolean = false; // controls visibility of icons
  currentUrl = '';

job = {
  title: 'Sales Executive – General Lab Instruments',
  company: 'Spark Scientific Pvt. Ltd.',
  location: 'Ahmedabad',
  Industry: 'Scientific Equipment / Laboratory Instruments',
  Experience: '1–3 Years',
  Reports: 'Sales Manager / Regional Head',
};
 constructor(private router: Router) {}
    ngOnInit(): void {
      Aos.init({
        duration: 1000,
        once: true,
        mirror: true,
        easing: 'ease-out-cubic',
      });
       this.currentUrl = window.location.origin + this.router.url;
    console.log('Sharing URL:', this.currentUrl);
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

  copyLink() {
    navigator.clipboard.writeText(window.location.href);
    alert('Job link copied!');
  }
}
