import { Component, Input, OnInit } from '@angular/core';
import Aos from 'aos';

@Component({
  selector: 'app-product-features',
  standalone: false,
  templateUrl: './product-features.html',
  styleUrl: './product-features.scss'
})
export class ProductFeatures implements OnInit {
 @Input() features: { name?: string, value: string[] }[] = [];
 // New input to know if we need to show Taiji table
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
