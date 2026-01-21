import { Component, OnInit, AfterViewInit, Inject } from '@angular/core';
import { Router } from '@angular/router';
import { DOCUMENT } from '@angular/common';
import Aos from 'aos';
import { Meta } from '@angular/platform-browser';
@Component({
  selector: 'app-sales-executive-ahmedabad',
  standalone: false,
  templateUrl: './sales-executive-ahmedabad.html',
  styleUrl: './sales-executive-ahmedabad.scss'
})
export class SalesExecutiveAhmedabad
   implements OnInit, AfterViewInit {

  showShareIcons = false;
  currentUrl = '';

  job = {
    title: 'Sales Executive – General Lab Instruments',
    company: 'Spark Scientific Pvt. Ltd.',
    location: 'Ahmedabad',
    Industry: 'Scientific Equipment / Laboratory Instruments',
    Experience: '1–3 Years',
    Reports: 'Sales Manager / Regional Head',
  };

  constructor(
    private router: Router,
    @Inject(DOCUMENT) private document: Document,
    private meta: Meta
  ) {}

  ngOnInit(): void {

    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic',
    });

    //  Current page URL
    this.currentUrl = window.location.href;

    //  Canonical URL
    this.setCanonical(this.currentUrl);

    // ✅ Open Graph (Facebook & LinkedIn)
    this.meta.updateTag({ property: 'og:url', content: this.currentUrl });
    this.meta.updateTag({ property: 'og:title', content: this.job.title });
    this.meta.updateTag({ property: 'og:type', content: 'website' });

    console.log('Sharing URL:', this.currentUrl);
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

  apply() {
    alert('Apply action');
  }

  selectedJobTitle = '';

  onApplicationSubmit(formData: any) {
    console.log('Application Submitted:', formData);
  }

  copyLink() {
    navigator.clipboard.writeText(this.currentUrl);
    alert('Job link copied!');
  }

  // ✅ Canonical URL setter
  private setCanonical(url: string) {
    let link =
      this.document.querySelector("link[rel='canonical']") ||
      this.document.createElement('link');

    link.setAttribute('rel', 'canonical');
    link.setAttribute('href', url);

    if (!link.parentNode) {
      this.document.head.appendChild(link);
    }
  }
}
