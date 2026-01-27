import { Component, OnInit, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import Aos from 'aos';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { DataService } from '../services/data-service';
import Fuse from 'fuse.js'

@Component({
  selector: 'app-search',
  standalone: false,
  templateUrl: './search.html',
  styleUrl: './search.scss',
})
export class Search implements OnInit, AfterViewInit {
  @ViewChild('searchSection') private searchSection!: ElementRef;
  query: string = '';
  isSearching: boolean = false;
  hasSearched: boolean = false;

  products: any;

  // Fuse.js configuration
  options = {
    includeScore: true,
    includeMatches: true,
    threshold: 0.0,
    ignoreLocation: true,
    useExtendedSearch: true,
    sortFn: (a: any, b: any) => (a.score === b.score ? 0 : a.score > b.score ? -1 : 1),
    keys: [
      "meta.title",
      "meta.description",
      "meta.keywords",
      "heading",
      "sub_heading",
      "overview",                       // array of strings
      "features.name",                  // feature section names
      "features.value",                 // arrays of strings inside features
      "specifications.name",            // specification categories
      "specifications.value.key",       // keys inside spec (like "Range")
      "specifications.value.value"      // values inside spec (like "380°C")
    ]
  };
  results: any[] = [];

  constructor(private router: Router,
    private dataService: DataService,
    private route: ActivatedRoute
  ) {
  }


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
    this.dataService.getAllProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.route.queryParamMap.subscribe((params: ParamMap) => {
          let searchText = params.get('q') || '';
          // You can use these values to fetch data or update component state
          if (!searchText.trim()) return;
          this.query = searchText;
          this.onSearch();
          setTimeout(() => {
            this.searchSection.nativeElement.scrollIntoView({
              behavior: 'smooth', // for a smooth animation
              block: 'start'      // aligns the top of the element to the top of the viewport
            });
          }, 100);
        })
      }
    });
  }

  onSearch(): void {
    if (!this.query.trim()) return;
    this.isSearching = true;
    this.hasSearched = true;
    this.results = [];
    const searchTerm = this.query.trim().toLowerCase();
    // this.results = this.products.filter((product: any) =>
    //   product.id.toLowerCase().includes(searchTerm) ||
    //   product.keywords.toLowerCase().includes(searchTerm)
    // );
    // this.results = this.products.filter((p: any) =>
    //   (p.meta?.title?.toLowerCase().includes(searchTerm)) ||
    //   (p.meta?.description?.toLowerCase().includes(searchTerm)) ||
    //   (p.meta?.keywords?.toLowerCase().includes(searchTerm)) ||
    //   (p.heading?.toLowerCase().includes(searchTerm)) ||
    //   (p.sub_heading?.toLowerCase().includes(searchTerm)) ||
    //   (Array.isArray(p.overview) && p.overview.some((o: string) => o.toLowerCase().includes(searchTerm)))
    // );
    const fuse = new Fuse(this.products, this.options);
    this.isSearching = false;
    this.results = fuse.search(searchTerm);
    // console.log(this.results);
  }

  highlightText(text: string, indices: number[][]): string {
    if (!indices || indices.length === 0) return text;

    let result = "";
    let lastIndex = 0;

    indices.forEach(([start, end]) => {
      result += text.substring(lastIndex, start);
      result += `<mark>` + text.substring(start, end + 1) + `</mark>`;
      lastIndex = end + 1;
    });

    result += text.substring(lastIndex);
    return result;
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
