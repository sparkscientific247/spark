import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-card',
  standalone: false,
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss'
})
export class ProductCard {
  @Input() product: any;
  @Input() activeProductId: any;

  constructor(private router: Router) {

  }

  goToProduct(product: any, event?: MouseEvent) {
    const url = `/${product.sub_category_id}/${product.id}`;
    if (event?.ctrlKey || event?.metaKey) {
      // Ctrl (Windows/Linux) or Cmd (Mac) pressed – open in new tab
      window.open(url, '_blank');
    } else {
      // Navigate and scroll to top
      if (this.router.url === url) {
        this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
          this.router.navigateByUrl(url);
        });
      } else {
        this.router.navigateByUrl(url);
      }
    }
  }
}
