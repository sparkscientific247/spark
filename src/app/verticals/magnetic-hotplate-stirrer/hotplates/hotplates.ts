import {
  Component,
  ElementRef,
  QueryList,
  ViewChildren,
  AfterViewInit,
  OnInit,
} from '@angular/core';
import { Router } from '@angular/router';
import Aos from 'aos';

@Component({
  selector: 'app-hotplates',
  standalone: false,
  templateUrl: './hotplates.html',
  styleUrl: './hotplates.scss',
})
export class Hotplates implements OnInit, AfterViewInit {
  constructor(private router: Router) {}

  searchText = '';
  searchedText = '';
  activeProductPath: string = '';

  @ViewChildren('productCard') productCards!: QueryList<ElementRef>;

  products = [
    {
      image: '/images/magnetic-hotplate-stirrer/hp550-s.png',
      name: 'HP550-S',
      path: 'hp550-s',
    },
    {
      image: '/images/magnetic-hotplate-stirrer/hp380-pro.png',
      name: 'HP380-Pro',
      path: 'hp380-Pro',
    },
  ];

  get filteredProducts() {
    if (!this.searchedText.trim()) {
      return this.products;
    }
    return this.products.filter((product) =>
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
    const product = this.products.find(
      (p) => p.path === this.activeProductPath
    );
    return product ? product.name : 'All Products';
  }

  goToProductHighlight(path: string) {
    // Toggle logic: if same item is clicked again, clear the active state
    if (this.activeProductPath === path) {
      this.activeProductPath = '';
    } else {
      this.activeProductPath = path;

      // Scroll to product card
      setTimeout(() => {
        const productCard = this.productCards.find(
          (card, index) => this.filteredProducts[index].path === path
        );
        if (productCard) {
          productCard.nativeElement.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          });
        }
      }, 100);
    }
  }

  goToProduct(path: string, event?: MouseEvent) {
    // Toggle logic
    if (this.activeProductPath === path) {
      this.activeProductPath = '';
      return;
    }

    this.activeProductPath = path;
    const url = `/verticals/hotplates/${path}`;

    if (event?.ctrlKey || event?.metaKey) {
      window.open(url, '_blank');
    } else {
      if (this.router.url === url) {
        this.router
          .navigateByUrl('/', { skipLocationChange: true })
          .then(() => {
            this.router.navigateByUrl(url);
          });
      } else {
        this.router.navigateByUrl(url);
      }

      setTimeout(() => {
        const productCard = this.productCards.find(
          (card, index) => this.filteredProducts[index].path === path
        );
        if (productCard) {
          productCard.nativeElement.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          });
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
