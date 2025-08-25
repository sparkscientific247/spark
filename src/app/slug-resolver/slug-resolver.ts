import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DataService } from '../services/data-service';
import { HttpClient } from '@angular/common/http';
import { filter, map } from 'rxjs';
import { SubCategory } from '../general-laboratory-instruments/sub-category/sub-category';
import { NotFound } from '../not-found/not-found';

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
    private http: HttpClient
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
      }

      if (subcategory && product) {
        this.dataService.isProduct(product).subscribe({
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
      }
    });
  }
}
