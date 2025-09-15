import { AfterViewInit, Component, Input } from '@angular/core';
import { Router } from '@angular/router';

declare var $: any;
@Component({
  selector: 'app-product-related-categories',
  standalone: false,
  templateUrl: './product-related-categories.html',
  styleUrl: './product-related-categories.scss'
})
export class ProductRelatedCategories implements AfterViewInit {
  @Input() categories: any[] = [];

  constructor(private router: Router) { }


  ngAfterViewInit(): void {
    // Our Products section slider
    $('.product-slider').slick({
      slidesToShow: 4,
      slidesToScroll: 3,
      autoplay: true,
      autoplaySpeed: 3000, // wait 3 seconds before sliding
      speed: 1000, // animation takes 1 second
      arrows: true,
      // dots: true,
      prevArrow: '<button class="slick-prev slick-arrow"><</button>',
      nextArrow: '<button class="slick-next slick-arrow">></button>',
      responsive: [
        { breakpoint: 992, settings: { slidesToShow: 3 } },
        { breakpoint: 768, settings: { slidesToShow: 2 } },
        { breakpoint: 576, settings: { slidesToShow: 1 } },
      ],
    });
  }
  navigateToCategory(category: any) {
    this.router.navigate([category.type_id], {
      state: { category: category },
      skipLocationChange: false
    });
  }

}
