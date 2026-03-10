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
hiddenSubCategories = [
  'hotplate-magnetic-stirrers-accessories',
  'liquid-handling-accessories',
  'thermal-control-accessories',
  'shakers-accessories',
  'mixers-rotators-accessories',
  'centrifuges-accessories',
  'rotary-evaporators-accessories'
];
  // goToProduct(product: any, event?: MouseEvent) {
  //   const url = `/${product.sub_category_id}/${product.id}`;
  //   if (event?.ctrlKey || event?.metaKey) {
  //     // Ctrl (Windows/Linux) or Cmd (Mac) pressed – open in new tab
  //     window.open(url, '_blank');
  //   } else {
  //     // Navigate and scroll to top
  //     if (this.router.url === url) {
  //       this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
  //         this.router.navigateByUrl(url);
  //       });
  //     } else {
  //       this.router.navigateByUrl(url);
  //     }
  //   }
  // }
  goToProduct(product: any, event?: MouseEvent) {
  // Build the URL
  let url = `/${product.sub_category_id}/${product.id}`;

  // If product is in "instruments" category, maybe navigate differently
  if (product.sub_category_id === 'instruments') {
    url = `/instruments/${product.id}`;
    // You could add any extra logic for instruments here
  }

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
 getImageStyle() {
    if (this.router.url.startsWith('/instruments')) {
      return {
     width: '180px',
    height: '200px',
    objectFit: 'contain'
      };
    }
    return {};
  }
  isPageLoaded = false;

ngAfterViewInit() {
  setTimeout(() => {
    this.isPageLoaded = true;
  });
}
}

