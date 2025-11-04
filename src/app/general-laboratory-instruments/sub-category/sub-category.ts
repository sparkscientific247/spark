import {
  Component,
  ElementRef,
  QueryList,
  ViewChildren,
  OnInit,
  Inject,
} from '@angular/core';
import { Router } from '@angular/router';
import Aos from 'aos';
import { DataService } from '../../services/data-service';

@Component({
  selector: 'app-sub-category',
  standalone: false,
  templateUrl: './sub-category.html',
  styleUrl: './sub-category.scss',
})
export class SubCategory implements OnInit {
  @ViewChildren('productCard') productCards!: QueryList<ElementRef>;
  expandedBrand: string = '';
  type_id: string = '';

  brandDescriptions: Record<string, { title: string; description: string }> = {
    LICORBIO: {
      title: 'LI-COR Bio',
      description:
        'LI-COR delivers cutting-edge solutions for environmental and biological research with unmatched accuracy.',
    },
    PRECISIONXRAY: {
      title: 'Precision X-Ray',
      description:
        'Precision offers high-performance scientific instruments designed for reliable and consistent results.',
    },
    IKA: {
      title: 'IKA',
      description:
        'IKA provides reliable lab equipment for mixing, heating, and measuring with German engineering quality.',
    },
    THERMOFISHERSCIENTIFIC: {
      title: 'Thermo Fisher Scientific',
      description:
        'Thermo Fisher delivers advanced instruments and consumables for every research and industrial need.',
    },
    EPPENDORF: {
      title: 'Eppendorf',
      description:
        'Eppendorf specializes in premium-quality lab equipment trusted by scientists worldwide.',
    },
    AGILENTTECHNOLOGIES: {
      title: 'Agilent Technologies',
      description:
        'Agilent provides analytical instruments and software trusted for precision and reliability.',
    },
    SHIMADZU: {
      title: 'Shimadzu',
      description:
        'Shimadzu designs innovative analytical and measuring instruments for scientific advancement.',
    },
  };

  activeProductId: string = '';
  activeProductName: string = 'All Products';
  products: any;
  breadCumbs: any = [];
  subCategoryName: any;
  description: any;
  sub_title: any;
  activeBrand: string = '';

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
  const navState = history.state;

  // Detect navigation from "Our Products"
  if (navState.selectedBrand) {
    this.activeBrand = navState.selectedBrand;
    this.expandedBrand = navState.selectedBrand;
  }

  if (navState.highlightProductId) {
    this.activeProductId = navState.highlightProductId;
  }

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
      },
    });
  }

  getSubCategoryProducts() {
    this.dataService.getProducts().subscribe({
      next: (allProducts: any[]) => {
        if (this.slug === 'instruments') {
          //  Load all subcategories (brands) under 'instruments'
          this.dataService
            .getSubCategories()
            .subscribe((subCategories: any[]) => {
              const instrumentBrands = subCategories
                .filter((s) => s.category_id === 'instruments')
                .map((s) => s.id.toLowerCase());

              //  Filter all products belonging to those brands
              this.products = allProducts.filter((p) =>
                instrumentBrands.includes(p.sub_category_id?.toLowerCase())
              );
               setTimeout(() => {
            if (this.activeProductId) {
              this.goToProductHighlight(this.activeProductId);
            }
          }, 500);
        });

        } else {
          //  Regular pages
          this.products = allProducts.filter(
            (p) => p.sub_category_id === this.slug
          );
        }
      },
      error: (error) => {},
      complete: () => {},
    });
  }

  getSubCategoryDetails() {
    this.dataService.getSubCategoryDetails(this.slug).subscribe({
      next: (res) => {
        this.sub_title = res.sub_title;
        this.subCategoryName = res.name;
        this.description = res.description;
        this.dataService.updatemeta(
          res.meta?.title || '',
          res.meta?.description || '',
          res.meta?.keywords || ''
        );
      },
      error: (error) => {},
      complete: () => {},
    });
  }

  setActiveProduct() {
    if (!this.activeProductId) {
      this.activeProductName = 'All Products';
    }
    const product = this.products.find(
      (p: any) => p.id === this.activeProductId
    );
    this.activeProductName = product ? product.name : 'All Products';
  }

  goToProductHighlight(productId: string) {
    this.activeProductId = productId;
    this.setActiveProduct();
    // Scroll to product card
    setTimeout(() => {
      const productCard = this.productCards.find(
        (card, index) => this.products[index].id === productId
      );
      let offset = 100;
      if (window.innerWidth > 1200) {
        offset = 180;
      }
      const top =
        productCard?.nativeElement.getBoundingClientRect().top +
        window.scrollY -
        offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }, 100);
  }
  // Helper: normalize brand keys
  get normalizedBrand(): string {
    return this.expandedBrand?.toUpperCase().replace(/[\s-]+/g, '') || '';
  }
}
