import { Component, AfterViewInit, OnInit, signal, computed } from '@angular/core';
import Aos from 'aos';
import { DataService } from '../../services/data-service';
import { filter, map, Observable } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bluk-media',
  standalone: false,
  templateUrl: './bluk-media.html',
  styleUrl: './bluk-media.scss'
})
export class BlukMedia  implements OnInit, AfterViewInit{
  columns_consumables_categories: any[] = [];
  selectedCategory = signal<string>('all-categories');

  // Computed signal for filtered products - automatically updates when dependencies change
  getCCProducts = computed(() => {
    const category = this.selectedCategory();
    const products = this.allProducts();

    return products.filter((product) => {
      // Only filter if sub_category_id is an array
      if (Array.isArray(product.sub_category_id)) {
        return product.sub_category_id.includes(category);
      }
      return false;
    });
  });

  private allProducts = signal<any[]>([]);

  constructor(
    private dataService: DataService,
    private router: Router
  ) { }

  ngOnInit(): void {
    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic',
    });

    this.getSubCateogories();
    this.loadAllProducts();
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      Aos.refresh(); // Recalculate AOS after view init
    }, 100);
  }

  getSubCateogories() {
    this.dataService.getSubCategories().pipe(
      map(subcategories => subcategories.filter((sc: any) => sc.category_id === 'bluk-media'))
    ).subscribe(filteredSubcategories => {
      this.columns_consumables_categories = filteredSubcategories;
      this.selectedCategory.set(filteredSubcategories[0]?.id || 'all categories');
    });
  }

  loadAllProducts() {
    this.dataService.getProducts().subscribe((products) => {
      this.allProducts.set(products);
    });
  }

  filterCategory(categoryId: string) {
    this.selectedCategory.set(categoryId);
  }

  redirectTo(product_id: any): void {
    // return '/columns-and-consumables/' + product_id;
    this.router.navigate(['/columns-and-consumables/' + product_id], { fragment: 'bulk-media' });
  }

}
