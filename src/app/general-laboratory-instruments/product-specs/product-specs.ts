import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-product-specs',
  standalone: false,
  templateUrl: './product-specs.html',
  styleUrl: './product-specs.scss'
})
export class ProductSpecs {
  @Input() specifications: any;
}
