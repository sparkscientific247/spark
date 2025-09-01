import { AfterViewInit, Component, Input } from '@angular/core';
declare var $: any;
@Component({
  selector: 'app-product-slider',
  standalone: false,
  templateUrl: './product-slider.html',
  styleUrl: './product-slider.scss'
})
export class ProductSlider implements AfterViewInit {
  @Input() productData: any;
  @Input() product_slug!: string;

  ngAfterViewInit(): void {
    $('.main-slider').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      fade: true,
      asNavFor: '.thumb-slider',
    });

    $('.thumb-slider').slick({
      slidesToShow: 4,
      slidesToScroll: 1,
      asNavFor: '.main-slider',
      dots: false,
      centerMode: false,
      focusOnSelect: true,
      arrows: true,
      prevArrow: '<button class="slick-prev slick-arrow"><</button>',
      nextArrow: '<button class="slick-next slick-arrow">></button>',
    });
  }
}
