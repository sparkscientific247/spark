import { Component, Input, OnInit } from '@angular/core';
import Aos from 'aos';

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


  ngOnInit(): void {
    // Aos.init({
    //   duration: 1000,
    //   once: true,
    //   mirror: true,
    //   easing: 'ease-out-cubic',
    // });
  }
}
