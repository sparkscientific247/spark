import { Component, OnInit, AfterViewInit } from '@angular/core';
import Aos from 'aos';
import { Router } from '@angular/router';
import { DataService } from '../services/data-service';

@Component({
  selector: 'app-search',
  standalone: false,
  templateUrl: './search.html',
  styleUrl: './search.scss',
})
export class Search implements OnInit, AfterViewInit {
  query: string = '';
  isSearching: boolean = false;
  hasSearched: boolean = false;

  results: { id: string; name: string; sub_category_id?: string; img_path?: string, description: string }[] = [];
  products: any;

  constructor(private router: Router,
    private dataService: DataService
  ) { }


  ngOnInit(): void {
    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic',
    });

    this.getProducts();
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      Aos.refresh(); //  Refresh AOS animations after DOM is ready
    }, 100);
  }

  getProducts() {
    this.dataService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
      }
    });
  }

  onSearch(): void {
    if (!this.query.trim()) return;
    this.isSearching = true;
    this.hasSearched = true;
    this.results = [];
    const searchTerm = this.query.trim().toLowerCase();
    this.results = this.products.filter((product: any) =>
      product.id.toLowerCase().includes(searchTerm) ||
      product.keywords.toLowerCase().includes(searchTerm)
    );
    this.isSearching = false;
  }

  // goToResult(result: any) {
  //   // Navigate to the category page with query params
  //   this.router.navigate(['/general-laboratory-instruments'], {
  //     queryParams: {
  //       category: result.category,
  //       subcategory: result.subcategory || '',
  //     },
  //   });
  // }

  // highlightText(text: string): string {
  //   if (!text || !this.query) return text;

  //   const pattern = this.query.replace(/[\-\[\]\/{}()*+?.\\^$|]/g, '\\$&'); // escape regex
  //   const regex = new RegExp(pattern, 'gi');

  //   return text.replace(regex, (match: string) => `<mark>${match}</mark>`);
  // }
}
