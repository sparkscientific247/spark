import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  isScrolled = false;
  searchText: string = '';
  searchValue: string = '';

  constructor(private router: Router) { }

  onSearch() {
    const value = this.searchValue.trim().toLowerCase();

    // Define simple routing logic
    if (value === 'home') {
      this.router.navigate(['/home']);
    } else if (value === 'about us' || value === 'about') {
      this.router.navigate(['/about-us']);
    } else if (value === 'contact') {
      this.router.navigate(['/contact-us']);
    } else if (value === 'careers') {
      this.router.navigate(['/careers']);
    } else if (value === 'blog') {
      this.router.navigate(['/blog']);
    }
    // Add product keywords
    else if (value === 'general lab instruments') {
      this.router.navigate(['/verticals/general-laboratory-instruments']);
    } else if (value === 'life sciences') {
      this.router.navigate(['/verticals/life-science']);
    } else if (value === 'columns and consumables' || value === 'columns & consumables') {
      this.router.navigate(['/verticals/columns-consumables']);
    } else {
      // Optional: Show "not found" or redirect to a search page
      alert('No matching page found.');
    }

    this.searchValue = ''; // Clear search
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;

    if (scrollPosition > 50) {
      this.isScrolled = true;
    } else {
      this.isScrolled = false;
    }
  }
  goToSearch() {
    if (this.searchText.trim().length > 0) {
      this.router.navigate(['/search'], { queryParams: { q: this.searchText.trim() } });
      this.searchText = '';
    } else {
      this.router.navigate(['/search']);
    }
  }
}
