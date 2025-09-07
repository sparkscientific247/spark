import { Component, Input } from '@angular/core';
@Component({
  selector: 'app-product-slider',
  standalone: false,
  templateUrl: './product-slider.html',
  styleUrl: './product-slider.scss'
})
export class ProductSlider {
  @Input() productData: any;
  @Input() product_slug!: string;
}
