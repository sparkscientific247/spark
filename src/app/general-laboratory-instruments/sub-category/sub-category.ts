import { Component, ElementRef, QueryList, ViewChildren, AfterViewInit, OnInit, Inject, Input } from '@angular/core';
import { Router } from '@angular/router';
import Aos from 'aos';

@Component({
  selector: 'app-sub-category',
  standalone: false,
  templateUrl: './sub-category.html',
  styleUrl: './sub-category.scss'
})
export class SubCategory {
  constructor(private router: Router,
    @Inject('slug') public slug: string) {
    console.log('SubCategory initialized with slug:', slug);
  }

  searchText = '';
  searchedText = '';
  activeProductPath: string = '';

  @ViewChildren('productCard') productCards!: QueryList<ElementRef>;

  products = [
    { image: '/images/products/ms-h-proa/MS-H-ProA-4 (1).png', name: 'MS-H-ProA', path: 'ms-h-proa' },
    { image: '/images/magnetic-hotplate-stirrer/ms-h280-pro.png', name: 'MS-H280-Pro', path: 'ms-h280-pro' },
    { image: '/images/magnetic-hotplate-stirrer/MS-H-ProA-1.png', name: 'MS-H-Pro+', path: 'ms-h-pro-plus' },
    { image: '/images/magnetic-hotplate-stirrer/MS-H-Prot.png', name: 'MS-H-ProT', path: 'ms-h-prot' },
    { image: '/images/magnetic-hotplate-stirrer/ms-h-ss.png', name: 'MS-H-S', path: 'ms-h-s' },
    { image: '/images/magnetic-hotplate-stirrer/ms-h380.png', name: 'MS-H380 Pro', path: 'ms-h380-pro' },
    { image: '/images/magnetic-hotplate-stirrer/ms-h550.png', name: 'MS7-H550 Pro', path: 'ms7-h550-pro' },
    { image: '/images/magnetic-hotplate-stirrer/ms7-h550-p.png', name: 'MS7-H550-S', path: 'ms7-h550-s' }
  ];

  get filteredProducts() {
    if (!this.searchedText.trim()) {
      return this.products;
    }
    return this.products.filter(product =>
      product.name.toLowerCase().includes(this.searchedText.toLowerCase())
    );
  }

  searchProduct() {
    this.searchedText = this.searchText.trim();
  }

  get activeProductName(): string {
    if (!this.activeProductPath) {
      return 'All Products';
    }
    const product = this.products.find(p => p.path === this.activeProductPath);
    return product ? product.name : 'All Products';
  }

  goToProductHighlight(path: string) {
    this.activeProductPath = path;

    // Scroll to product card
    setTimeout(() => {
      const productCard = this.productCards.find((card, index) => this.filteredProducts[index].path === path);
      if (productCard) {
        productCard.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  }

  goToProduct(path: string, event?: MouseEvent) {
    const url = `/verticals/magnetic-hotplate-stirrer/${path}`;

    if (event?.ctrlKey || event?.metaKey) {
      // Ctrl (Windows/Linux) or Cmd (Mac) pressed – open in new tab
      window.open(url, '_blank');
    } else {
      // Navigate and scroll to top
      if (this.router.url === url) {
        this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
          this.router.navigateByUrl(url);
        });
      } else {
        this.router.navigateByUrl(url);
      }

      setTimeout(() => {
        const productCard = this.productCards.find((card, index) => this.filteredProducts[index].path === path);
        if (productCard) {
          productCard.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    }
  }

  ngOnInit(): void {
    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic',
    });
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      // Scroll to top of page
      window.scrollTo({ top: 0, behavior: 'auto' });

      Aos.refresh();
    }, 100);
  }
}
