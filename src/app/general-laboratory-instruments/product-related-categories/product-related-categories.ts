import { AfterViewInit, Component, Inject, Input, OnChanges, SimpleChanges } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DataService } from '../../services/data-service';


declare var $: any;
@Component({
  selector: 'app-product-related-categories',
  standalone: false,
  templateUrl: './product-related-categories.html',
  styleUrl: './product-related-categories.scss'
})
export class ProductRelatedCategories implements AfterViewInit {
  @Input() categories: any[] = [];
  @Input() isLifeSciencePage: boolean = false;
  lifeScienceProducts: any[] = [];
  filteredCategories: any[] = [];  // ✅ filtered list for General Lab

  constructor(private router: Router,
    private route: ActivatedRoute,
    private dataService: DataService,
    @Inject('subCategory') public subcategory_slug: string,
    @Inject('productId') public product_slug: string
  ) { }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['isLifeSciencePage'] && this.isLifeSciencePage) {
      // Load Life Science products
      this.loadLifeScienceProducts();
    }
    this.filterCategories();
  }

  private filterCategories() {
    // console.log('Filtering categories for General Lab. Original count:', this.categories);
    // Only for General Lab page, filter out unwanted categories
    if (!this.isLifeSciencePage) {
      this.filteredCategories = this.categories.filter(c =>
        c.type_id === 'general-lab-instruments'
      );
    }
  }


  loadLifeScienceProducts() {
    this.dataService.getSubCategoryProducts(this.subcategory_slug).subscribe((products: any[]) => {
      this.lifeScienceProducts = products.filter(p => p.id !== this.product_slug);
      setTimeout(() => this.initSlider(), 100);
    });
    // this.dataService.getSubCategories().subscribe((subCategories: any[]) => {
    //   // Step 1: Get all subcategories under 'instruments'
    //   const instrumentSubCategories = subCategories
    //     .filter(s => s.category_id === 'instruments')
    //     .map(s => s.id)

    //   // Step 2: Now get all products and filter by those subcategory IDs
    //   this.dataService.getProducts().subscribe((allProducts: any[]) => {
    //     this.lifeScienceProducts = allProducts.filter(p =>
    //       instrumentSubCategories.includes(
    //         p.sub_category_id
    //       )
    //     );
    //     setTimeout(() => this.initSlider(), 100);
    //   });
    // });
  }


  ngAfterViewInit(): void {
    if (!this.isLifeSciencePage) {
      this.initSlider();
    }
  }

  initSlider() {
    $('.product-slider').slick({
      slidesToShow: this.isLifeSciencePage ? Math.min(4, this.lifeScienceProducts.length) : Math.min(4, this.filteredCategories.length), // Show up to 4 slides or less if not enough products
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 3000,
      speed: 1000,
      arrows: true,
      prevArrow: '<button class="slick-prev slick-arrow"><</button>',
      nextArrow: '<button class="slick-next slick-arrow">></button>',
      responsive: [
        { breakpoint: 992, settings: { slidesToShow: this.isLifeSciencePage ? Math.min(3, this.lifeScienceProducts.length) : Math.min(3, this.filteredCategories.length) } },
        { breakpoint: 768, settings: { slidesToShow: this.isLifeSciencePage ? Math.min(2, this.lifeScienceProducts.length) : Math.min(2, this.filteredCategories.length) } },
        { breakpoint: 576, settings: { slidesToShow: 1 } },
      ],
    });
  }

  navigateToCategory(category: any) {
    this.router.navigate([category.type_id], { state: { category }, skipLocationChange: false });
  }

  navigateToProduct(product: any) {
    this.router.navigate(['/instruments', product.slug]);
  }

  navigateToLifeScienceProduct(product: any) {
    this.router.navigate(['/instruments'], {
      state: {
        selectedBrand: product.sub_category_id, // to open correct brand dropdown
        highlightProductId: product.id          // to highlight & scroll
      },
    });
  }
  formatIconName(name: string): string {
    return name
      .replace(/\//g, '-')   // / → -
      .replace(/\+/g, '-')   // + → -
      .replace(/'/g, '-')    // ' → -
      .replace(/:/g, '-');   // : → -
  }


}
