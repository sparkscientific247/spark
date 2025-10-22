import { Component, Input} from '@angular/core';

@Component({
  selector: 'app-product-sliders',
  standalone: false,
  templateUrl: './product-sliders.html',
  styleUrl: './product-sliders.scss'
})
export class ProductSliders {
  @Input() productData: any;
  @Input() product_slug!: string;
}

