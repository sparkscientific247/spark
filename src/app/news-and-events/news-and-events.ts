import { Component, OnInit } from '@angular/core';
import Aos from 'aos';
import { Router } from '@angular/router';
import { Seo } from '../services/seo';
export interface NewsEvent {
  id: number;
  title: string;
  category: string;
  date: string;
  btn?: string;
  author?: string;
  image: string;
  description?: string; // optional
  location?: string; // optional, since your items have location
}

@Component({
  selector: 'app-news-and-events',
  standalone: false,
  templateUrl: './news-and-events.html',
  styleUrl: './news-and-events.scss',
})
export class NewsAndEvents implements OnInit {
  searchText: string = '';
  selectedCategory: string = 'all';
  currentPage: number = 1; // <-- add this
  itemsPerPage: number = 9;

  Math = Math;

  categories: { name: string; count: number }[] = [];

  items: NewsEvent[] = [
    {
      id: 1,
      title: 'PHARMALAB CHEM EXPO - INDORE',
      category: 'General Lab Instruments',
      date: ' Feb 5-7, 2026',
      image: '/images/news-and-events-expo/Pharma chem expo indore-58.jpeg',
      location: 'Indore',
    },
    {
      id: 2,
      title: 'PHARMALAB CHEM EXPO - INDORE',
      category: 'Columns & Consumables',
      date: 'Feb 5-7, 2026',
      image: '/images/news-and-events-expo/Pharma chem expo indore-59.jpeg',
      location: 'Indore',
    },
    {
      id: 3,
      title: 'PHARMALAB CHEM EXPO - INDORE',
      category: 'Lifesciences',
      date: 'Feb 5-7, 2026',
      image: '/images/news-and-events-expo/Pharma chem expo indore-60.jpeg',
      location: 'Indore',
    },
    {
      id: 4,
      title: 'PHARMALAB CHEM EXPO - VIZAG',
      category: 'General Lab Instruments',
      date: 'Jan 6-8, 2026',
      image: '/images/news-and-events-expo/Vizag Pharmalab Chem Expo - 1.jpg',
      location: 'Vizag',
    },
    {
      id: 5,
      title: 'PHARMALAB CHEM EXPO - VIZAG',
      category: 'Lifesciences',
      date: 'Jan 6–8, 2026',
      image: '/images/news-and-events-expo/Vizag Pharmalab Chem Expo - 1.jpg',
      location: 'Vizag',
    },
    {
      id: 6,
      title: 'PHARMALAB CHEM EXPO - VIZAG',
      category: 'Columns & Consumables',
      date: 'Jan 6–8, 2026',
      image: '/images/news-and-events-expo/Vizag Pharmalab Chem Expo - 2.jpg',
      location: 'Vizag',
    },
    {
      id: 7,
      title: 'SPSI MACRO 2025',
      category: 'General Lab Instruments',
      date: 'Dec 15–18, 2025',
      image: '/images/news-and-events-expo/SPSI Macro 2025.jpeg',
      location: 'Kolkata',
    },
    {
      id: 8,
      title: 'CELL BIOLOGY CONFERENCE & SYMPOSIUM',
      category: 'Lifesciences',
      date: 'Dec 7–9, 2025',
      image:
        '/images/news-and-events-expo/Cell Biology Conference & Symposium.jpeg',
      location: 'Uttar Pradesh',
    },
    {
      id: 9,
      title: 'PURIFY 25',
      category: 'Columns & Consumables',
      date: 'Dec 5, 2025',
      image: '/images/news-and-events-expo/Purify 25.jpeg',
      location: 'Hyderabad',
    },
    {
      id: 10,
      title: 'CPHI PMEC',
      category: 'General Lab Instruments',
      date: 'Nov 25–27, 2025',
      image: '/images/news-and-events-expo/CPHI PMEC 1.jpeg',
      location: 'Delhi',
    },
    {
      id: 11,
      title: 'CPHI PMEC',
      category: 'Lifesciences',
      date: 'Nov 25–27, 2025',
      image: '/images/news-and-events-expo/CPHI PMEC 2.jpeg',
      location: 'Delhi',
    },
    {
      id: 12,
      title: 'CPHI PMEC',
      category: 'Columns & Consumables',
      date: 'Nov 25–27, 2025',
      image: '/images/news-and-events-expo/CPHI PMEC 3.jpeg',
      location: 'Delhi',
    },
    {
      id: 13,
      title: 'IISc Table Show',
      category: 'General Lab Instruments',
      date: 'Nov 20, 2025',
      image: '/images/news-and-events-expo/Table show IISc.jpg',
      location: 'Bangalore',
    },
    {
      id: 14,
      title: 'PHARMALAB CHEM EXPO - VAPI',
      category: 'General Lab Instruments',
      date: 'Nov 6–8, 2025',
      image: '/images/news-and-events-expo/Gujarat Pharmalab Chem Expo 1.jpeg',
      location: 'Gujarat',
    },
    {
      id: 15,
      title: 'PHARMALAB CHEM EXPO - VAPI',
      category: 'Columns & Consumables',
      date: 'Nov 6–8, 2025',
      image: '/images/news-and-events-expo/Gujarat Pharmalab Chem Expo 2.jpeg',
      location: 'Gujarat',
    },
    {
      id: 16,
      title: 'PHARMALAB CHEM EXPO - VAPI',
      category: 'Lifesciences',
      date: 'Nov 6–8, 2025',
      image: '/images/news-and-events-expo/Gujarat Pharmalab Chem Expo 3.jpeg',
      location: 'Gujarat',
    },
    {
      id: 17,
      title: 'ANALYTICA LAB INDIA',
      category: 'Columns & Consumables',
      date: 'Sep 18–20, 2025',
      image: '/images/news-and-events-expo/Anaytica Lab India 1.jpg',
      location: 'Hyderabad',
    },
    {
      id: 18,
      title: 'ANALYTICA LAB INDIA',
      category: 'General Lab Instruments',
      date: 'Sep 18–20, 2025',
      image: '/images/news-and-events-expo/Analytica Lab India 3.jpeg',
      location: 'Hyderabad',
    },
    {
      id: 19,
      title: 'ANALYTICA LAB INDIA',
      category: 'Lifesciences',
      date: 'Sep 18–20, 2025',
      image: '/images/news-and-events-expo/Analytica Lab India - 2.jpeg',
      location: 'Hyderabad',
    },
  ];

  constructor(
    private router: Router,
    private seoService: Seo,
  ) {}

  ngOnInit(): void {
    // seo
    this.seoService.updateSeo(
      'News & Events | Spark Scientific Updates & Exhibitions',
      'Stay updated on the latest news, product launches, trade shows, and industry events featuring Spark Scientific and its scientific equipment solutions.',
      'scientific events, lab industry news, Spark Scientific updates, exhibitions India, Spark Scientific',
      'https://sparksci.in/news-and-events',
    );

    // Initialize AOS

    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic',
    });

    // Scroll to top on load
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      Aos.refresh();
    }, 100);

    // Update category counts
    this.updateCategoryCounts();
  }
  // Update category counts
  updateCategoryCounts() {
    const categoryMap: { [key: string]: number } = {};
    this.items.forEach((item) => {
      categoryMap[item.category] = (categoryMap[item.category] || 0) + 1;
    });

    this.categories = Object.keys(categoryMap).map((key) => ({
      name: key,
      count: categoryMap[key],
    }));
  }

  // Filtered items based on category and search
  get filteredItems(): NewsEvent[] {
    const text = this.searchText.toLowerCase();
    return this.items
      .filter(
        (i) =>
          this.selectedCategory === 'all' ||
          i.category === this.selectedCategory,
      )
      .filter(
        (i) =>
          i.title.toLowerCase().includes(text) ||
          i.category.toLowerCase().includes(text),
      );
  }

  // Pagination
  get paginatedItems(): NewsEvent[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.filteredItems.slice(start, end);
  }

  totalPages(): number {
    return Math.ceil(this.filteredItems.length / this.itemsPerPage);
  }

  goToPage(page: number) {
    if (page < 1 || page > this.totalPages()) return;
    this.currentPage = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
