import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-life-science-sidebar',
  standalone: false,
  templateUrl: './life-science-sidebar.html',
  styleUrl: './life-science-sidebar.scss'
})
export class LifeScienceSidebar {
  @Input() brands: any[] = [];
  @Input() products: any[] = [];
  @Input() activeProductId: string = '';
  @Input() activeBrand: string = '';

  @Output() productClick = new EventEmitter<string>();
  @Output() brandClick = new EventEmitter<string>();

  toggleBrand(brandTitle: string) {
    const newBrand = this.activeBrand === brandTitle ? '' : brandTitle;
    this.brandClick.emit(newBrand);
  }

  productsByBrand(brandTitle: string) {
    return this.products?.filter(p => p.brand === brandTitle) || [];
  }

  onProductClick(productId: string) {
    this.productClick.emit(productId);
  }
}
