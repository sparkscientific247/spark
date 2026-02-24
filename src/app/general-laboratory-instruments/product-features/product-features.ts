import { Component, Input, OnInit } from '@angular/core';
import Aos from 'aos';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-features',
  standalone: false,
  templateUrl: './product-features.html',
  styleUrl: './product-features.scss'
})
export class ProductFeatures implements OnInit {
  //  @Input() features: { name?: string, value: string[] }[] = [];
  @Input() features: { name?: string, value: (string | { key: string, value: string })[] }[] = [];

  @Input() isTaijiProduct: boolean = false;

  isApplicationPage: boolean = false;
  showTable: boolean = false;
  constructor(private router: Router) { }

  ngOnInit(): void {
    // console.log('Features:', this.features, this.router.url);
    const slug = this.router.url;
    if (slug == '/rwd/c100-c100-se-automated-cell-counter') {
      this.showTable = true;
    }
    if (
      slug.includes('licorbio-reagents-antibodies-consumables') ||
      slug.includes('pearl-triology-invivo-small-animal-imager') ||
      slug.includes('c-digit-blot-scanner') ||
      slug.includes('d-digit-gel-scanner')
    ) {
      this.isApplicationPage = true;
    }
  }

}
