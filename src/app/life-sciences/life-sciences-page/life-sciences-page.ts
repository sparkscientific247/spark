import { Component,  HostListener, OnInit, AfterViewInit} from '@angular/core';
import Aos from 'aos';
import {ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { DataService } from '../../services/data-service';

interface ProductItem {
  id: string;
  name: string;
  image: string;
  description: string;
  link?: string;
}

interface Brand {
  brand: string;
  items: ProductItem[];
}

@Component({
  selector: 'app-life-sciences-page',
  standalone: false,
  templateUrl: './life-sciences-page.html',
  styleUrl: './life-sciences-page.scss'
})
export class LifeSciencesPage  implements OnInit, AfterViewInit {
     products: Brand[] = [];
  meta: { mt?: string; md?: string; keywords?: string } = {};
  activeProduct: string | null = null;
  expandedBrand: string | null = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private location: Location,
    private dataService: DataService
  ) {}

  ngOnInit(): void {
    Aos.init({ duration: 1000, once: true, mirror: true, easing: 'ease-out-cubic' });

    // Load life sciences data dynamically
    this.dataService.getLifeScience().subscribe(data => {
      this.products = data.products || [];
      this.meta = data.meta || {};

      // Update meta tags dynamically
      if (this.meta.mt && this.meta.md && this.meta.keywords) {
        this.dataService.updatemeta(this.meta.mt, this.meta.md, this.meta.keywords);
      }
    });

    // Read expandedBrand from URL param if present (case-insensitive match)
    this.route.paramMap.subscribe(params => {
      const brandFromUrl = params.get('brand');
      if (brandFromUrl) {
        // Normalize brand case, try to match product brand names ignoring case
        const matchedBrand = this.products.find(
          b => b.brand.toLowerCase() === brandFromUrl.toLowerCase()
        );
        if (matchedBrand) {
          this.expandedBrand = matchedBrand.brand;
        } else {
          this.expandedBrand = brandFromUrl.toUpperCase(); // fallback
        }
      }
    });

    // Also fallback to navigation state if any
    const nav = this.location.getState() as { expandedBrand?: string };
    if (nav && nav.expandedBrand) {
      this.expandedBrand = nav.expandedBrand;
    }
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      if (this.expandedBrand) {
        const rowId = this.expandedBrand + '-row';
        const rowEl = document.getElementById(rowId);
        if (rowEl) {
          const yOffset = -80;
          const y = rowEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
      Aos.refresh();
    }, 200);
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
    // Collapse if already expanded
    this.expandedBrand = null;
    this.router.navigate(['/life-sciences-page']);
  } else {
    // Expand new brand
    this.expandedBrand = brand;
    this.router.navigate(['/life-sciences-page'], {
      state: { expandedBrand: brand }
    });

    // Scroll after a short delay (to allow DOM update)
    setTimeout(() => {
      const rowId = brand + '-row';
      const rowEl = document.getElementById(rowId);
      if (rowEl) {
        const yOffset = -80; // adjust for fixed headers if any
        const y = rowEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 100);
  }
}


  get activeProductName(): string {
    if (!this.activeProduct) return 'Life Sciences';
    for (const brand of this.products) {
      const product = brand.items.find(item => item.id === this.activeProduct);
      if (product) return product.name;
    }
    return 'Life Sciences';
  }
}
