import { Component, OnInit, AfterViewInit } from '@angular/core';
import Aos from 'aos';
import { Router } from '@angular/router';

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

  results: { label: string; category: string; subcategory?: string;  para?: string }[] = [];

  constructor(private router: Router) {}

  onSearch(): void {
    if (!this.query.trim()) return;

    this.isSearching = true;
    this.hasSearched = true;
    this.results = [];

    // Simulated API/product data
    const products = [
      {
        label: 'Hotplates',
        category: 'hotplate-magnetic-stirrers',
        para: 'A hotplate or hotplate is a heated flat surface on a stove or electric cooker on which food may be cooked, either built into an electric cooker or kitchen',
        subcategory: 'Hotplates',
      },
      {
        label: 'Magnetic Hotplate Stirrer',
        category: 'hotplate-magnetic-stirrers',
        subcategory: 'Magnetic Hotplate Stirrer',
      },
      { label: 'Water Baths', category: 'water-baths' },
      { label: 'Centrifuges', category: 'centrifuges' },
    ];

    setTimeout(() => {
      const searchTerm = this.query.trim().toLowerCase();
      this.results = products.filter((p) =>
        p.label.toLowerCase().includes(searchTerm)
      );
      this.isSearching = false;
    }, 1000);
  }

  goToResult(result: any) {
    // Navigate to the category page with query params
    this.router.navigate(['/general-laboratory-instruments'], {
      queryParams: {
        category: result.category,
        subcategory: result.subcategory || '',
      },
    });
  }
  highlightText(text: string): string {
  if (!text || !this.query) return text;

  const pattern = this.query.replace(/[\-\[\]\/{}()*+?.\\^$|]/g, '\\$&'); // escape regex
  const regex = new RegExp(pattern, 'gi');

  return text.replace(regex, (match: string) => `<mark>${match}</mark>`);
}
  ngOnInit(): void {
    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic',
    });
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      Aos.refresh(); //  Refresh AOS animations after DOM is ready
    }, 100);
  }
}
