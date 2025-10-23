import { Component, HostListener, OnInit, AfterViewInit } from '@angular/core';
import Aos from 'aos';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { DataService } from '../../services/data-service'; // Import service


@Component({
  selector: 'app-life-science',
  standalone: false,
  templateUrl: './life-science.html',
  styleUrl: './life-science.scss'
})
export class LifeScience  implements OnInit, AfterViewInit {
   products: any[] = [];
  activeProduct: string | null = null;
  expandedBrand: string | null = null;

  constructor(
    private router: Router,
    private location: Location,
    private dataService: DataService
  ) {}

  ngOnInit(): void {
    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic',
    });

    const navState = this.location.getState() as { expandedBrand?: string };
    if (navState.expandedBrand) {
      this.expandedBrand = navState.expandedBrand;
    }

    this.dataService.getLifeScience().subscribe(
      (data) => {
        this.products = data.products;
      },
      (error) => {
        console.error('Failed to load life sciences products:', error);
      }
    );
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      if (this.expandedBrand) {
        const safeId = this.expandedBrand.replace(/\s+/g, '-') + '-row';
        const rowEl = document.getElementById(safeId);
        if (rowEl) {
          const yOffset = -80;
          const y = rowEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
      Aos.refresh();
    }, 300);
  }

  scrollToProduct(id: string): void {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      this.activeProduct = id;
    }
  }

  toggleBrand(brand: string): void {
    if (this.expandedBrand === brand) {
      this.expandedBrand = null;
      this.router.navigate(['/life-science']);
    } else {
      this.expandedBrand = brand;
      this.router.navigate(['/life-science'], {
        state: { expandedBrand: brand }
      });
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    // Optional: Implement scroll-based active product logic if needed
  }

  get activeProductName(): string {
    if (!this.activeProduct) return 'Life Sciences';
    for (const brand of this.products) {
      const product = brand.items.find((item: any) => item.id === this.activeProduct);
      if (product) {
        return product.name;
      }
    }
    return 'Life Sciences';
  }
}
