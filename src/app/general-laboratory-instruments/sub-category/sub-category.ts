import { Component, ElementRef, QueryList, ViewChildren, OnInit, Inject } from '@angular/core';
import { Router } from '@angular/router';
import Aos from 'aos';
import { DataService } from '../../services/data-service';

@Component({
  selector: 'app-sub-category',
  standalone: false,
  templateUrl: './sub-category.html',
  styleUrl: './sub-category.scss'
})
export class SubCategory implements OnInit {
  @ViewChildren('productCard') productCards!: QueryList<ElementRef>;

  activeProductId: string = '';
  activeProductName: string = 'All Products';
  products: any;
  breadCumbs: any = [];
  subCategoryName: any;
  description: any;
  sub_title: any;

  constructor(
    private router: Router,
    private dataService: DataService,
    @Inject('subCategory') public slug: string
  ) {
    // console.log('SubCategory initialized with slug:', slug);
  }


  ngOnInit(): void {
    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic',
    });

    if (this.slug) {
      this.getBreadCumbs();
      this.getSubCategoryProducts();
      this.getSubCategoryDetails();
    }
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      // Scroll to top of page
      window.scrollTo({ top: 0, behavior: 'auto' });

      Aos.refresh();
    }, 100);
  }


  getBreadCumbs() {
    this.dataService.getBreadCumbs(this.slug).subscribe({
      next: (breadcumbs) => {
        this.breadCumbs = breadcumbs;
      }
    })
  }

  getSubCategoryProducts() {
    this.dataService.getSubCategoryProducts(this.slug).subscribe({
      next: (res) => {
        this.products = res;
      },
      error: (error) => { },
      complete: () => { }
    });
  }

  getSubCategoryDetails() {
    this.dataService.getSubCategoryDetails(this.slug).subscribe({
      next: (res) => {
        this.sub_title = res.sub_title;
        this.subCategoryName = res.name;
        this.description = res.description;
        this.dataService.updatemeta(
          res.meta?.title || "",
          res.meta?.description || '',
          res.meta?.keywords || ''
        );
      },
      error: (error) => { },
      complete: () => { }
    });
  }

  setActiveProduct() {
    if (!this.activeProductId) {
      this.activeProductName = 'All Products';
    }
    const product = this.products.find((p: any) => p.id === this.activeProductId);
    this.activeProductName = product ? product.name : 'All Products';
  }

  goToProductHighlight(productId: string) {
    this.activeProductId = productId;
    this.setActiveProduct();
    // Scroll to product card
    setTimeout(() => {
      const productCard = this.productCards.find((card, index) => this.products[index].id === productId);
      let offset = 100;
      if (window.innerWidth > 1200) {
        offset = 180;
      }
      const top = productCard?.nativeElement.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }, 100);
  }
}
