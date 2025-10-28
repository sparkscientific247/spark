import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-product-applications',
  standalone: false,
  templateUrl: './product-applications.html',
  styleUrl: './product-applications.scss',
})
export class ProductApplications implements OnInit {
  @Input() product: any; // pass the whole product JSON here
  applicationsFeature: any = null;

  ngOnInit(): void {
    if (this.product) {
      // Check for features OR misspelled "aplications"
      const features = this.product.features || this.product.aplications || [];

      this.applicationsFeature =
        features.find((f: any) => f.name?.toLowerCase() === 'applications') ||
        null;
    }
  }
}
