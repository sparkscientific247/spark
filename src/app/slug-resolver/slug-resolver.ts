import { Component, OnInit, Renderer2 } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DataService } from '../services/data-service';
import { HttpClient } from '@angular/common/http';
import { filter, map } from 'rxjs';
import { SubCategory } from '../general-laboratory-instruments/sub-category/sub-category';
import { NotFound } from '../not-found/not-found';
import { Product } from '../general-laboratory-instruments/product/product';

@Component({
  selector: 'app-slug-resolver',
  standalone: false,
  templateUrl: './slug-resolver.html',
  styleUrl: './slug-resolver.scss'
})
export class SlugResolver implements OnInit {
  componentToRender: any;
  customInjector: any;

  constructor(
    private activatedRoute: ActivatedRoute,
    private dataService: DataService,
    private http: HttpClient,
    private renderer: Renderer2
  ) {
    // Initialization logic can go here
  }

  ngOnInit() {
    this.loadComponent();
  }


  /**
   * Load the component based on the slug from the route parameters.
   * It checks if the slug corresponds to a subcategory or product,
   * @param {string} slug - The slug from the route parameters.
   * @returns {void}
   */
  loadComponent() {
    this.activatedRoute.params.subscribe(params => {
      const subcategory = params['subcategory'];
      const product = params['product'];

      if (!product) {
        this.dataService.isSubCategory(subcategory).subscribe({
          next: (data) => {
            if (data) {
              this.componentToRender = SubCategory;
              this.customInjector = this.dataService.createInjector(subcategory);
            } else {
              this.componentToRender = NotFound;
            }
          },
          error: (error) => { },
          complete: () => { }
        });

        // set styles for bg for non product page
        this.renderer.setStyle(document.body, 'background-image', 'url("/images/vertical/vertical-bg-1.jpeg")');
        this.renderer.setStyle(document.body, 'background-size', 'cover');
        this.renderer.setStyle(document.body, 'background-repeat', 'no-repeat');
        this.renderer.setStyle(document.body, 'background-position', 'center');
        this.renderer.setStyle(document.body, 'background-attachment', 'fixed');
        this.renderer.setStyle(document.body, 'background-color', 'transparent');
      }

      if (subcategory && product) {
        this.dataService.isProduct(product).subscribe({
          next: (data) => {
            if (data) {
              this.componentToRender = Product;
              this.customInjector = this.dataService.createInjector(subcategory, product);
            } else {
              this.componentToRender = NotFound;
            }
          },
          error: (error) => { },
          complete: () => { }
        });

          // ✅ Special background rule
  const currentUrl = `/${subcategory}/${product}`;

  if (currentUrl === '/magnetic-hotplate-stirrer/ms-h-proa') {
    // White background only for this specific page
    this.renderer.setStyle(document.body, 'background-image', 'none');
    this.renderer.setStyle(document.body, 'background-color', '#fff');
    this.renderer.removeStyle(document.body, 'background-size');
    this.renderer.removeStyle(document.body, 'background-repeat');
    this.renderer.removeStyle(document.body, 'background-position');
    this.renderer.removeStyle(document.body, 'background-attachment');
  } else {
        // set styles for bg for product page
        this.renderer.setStyle(document.body, 'background-image', 'url("/images/vertical/product-page-bg.jpeg")');
        this.renderer.setStyle(document.body, 'background-size', 'cover');
        this.renderer.setStyle(document.body, 'background-repeat', 'no-repeat');
        this.renderer.setStyle(document.body, 'background-position', 'center');
        this.renderer.setStyle(document.body, 'background-attachment', 'fixed');
        this.renderer.setStyle(document.body, 'background-color', 'transparent');
      }
    }
    });
  }
}
