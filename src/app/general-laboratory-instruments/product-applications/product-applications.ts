import { Component , Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-product-applications',
  standalone: false,
  templateUrl: './product-applications.html',
  styleUrl: './product-applications.scss'
})
export class ProductApplications {

 @Input() product: any; // pass the whole product JSON here

  applicationsFeature: any = null;

  ngOnInit(): void {
    if (this.product && this.product.features) {
      this.applicationsFeature = this.product.features.find((f: any) => f.name === 'Applications') || null;
    }
  }

}
