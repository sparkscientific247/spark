import { Component, OnInit } from '@angular/core';
import Aos from 'aos';

export interface NewsEvent {
  id: number;
  title: string;
  category: string;
  date: string;
  btn: string;
  author?: string;
  image: string;
  description: string;
  type: 'news' | 'event';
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
  currentPageNews = 1;
  currentPageEvents = 1;
  itemsPerPage = 3;

  Math = Math;

  categories: { name: string; count: number }[] = [];

  items: NewsEvent[] = [
    {
      id: 1,
      title: 'Next-Gen Spectrophotometer Technology Unveiled',
      category: 'General Lab Instruments',
      date: 'Jan 12, 2024',
      author: 'Dr. Michael Chen',
      image: '/images/home-page/Clinical-Chemistry-2.webp',
      description: 'Explore cutting-edge features that are setting new standards...',
      type: 'news',
      btn: 'Read More',
    },
    {
      id: 2,
      title: 'Laboratory Safety in the Digital Age',
      category: 'Health Care',
      date: 'Feb 10, 2024',
      author: 'Dr. Lisa Rodriguez',
      image: '/images/home-page/about-us-q.webp',
      description: 'How modern technology is enhancing lab safety...',
      type: 'news',
      btn: 'Read More',
    },
    {
      id: 3,
      title: 'Decoding the Myths: Recycled Lab Consumables',
      category: 'Columns & Consumables',
      date: 'Aug 05, 2025',
      image: '/images/home-page/about-us.webp',
      description: ' Plot No-5A/10, Nacharam, Hyderabad',
      type: 'event',
      btn: 'Read More',
    },
    {
      id: 4,
      title: 'AI in Pathology Labs – Future of Diagnostics',
      category: 'General Lab Instruments',
      date: 'Mar 15, 2025',
      author: 'Dr. Rajesh Kumar',
      image: '/images/home-page/Screen-4.png',
      description: 'Artificial intelligence is transforming lab test accuracy...',
      btn: 'Read More',
      type: 'news',
    },
    {
      id: 5,
      title: 'Grand Opening of Second Innings Social Center',
      category: 'Community',
      date: 'Apr 20, 2025',
      image: '/images/home-page/Clinical-Chemistry-2.webp',
      description: ' Banjara Hills, Hyderabad',
      type: 'event',
      btn: 'Read More',
    },
    {
      id: 6,
      title: 'Sustainability in Modern Labs',
      category: 'Health Care',
      date: 'May 28, 2025',
      author: 'Dr. Aditi Sharma',
      image: '/images/home-page/Screen-4.png',
      description: 'Green practices every laboratory should adopt...',
      btn: 'Read More',
      type: 'news',
    },
    {
      id: 7,
      title: 'Workshop on Next-Gen Chromatography',
      category: 'Workshops',
      date: 'Jun 18, 2025',
      image: '/images/home-page/microscope.jpg',
      description: ' HITEC City, Hyderabad',
      type: 'event',
      btn: 'Read More',
    },
    {
      id: 8,
      title: 'Clinical Trials in the Age of Big Data',
      category: 'Research & Innovation',
      date: 'Jul 25, 2025',
      author: 'Dr. Emily Watson',
      image: '/images/home-page/about-us.webp',
      description: 'Big Data is reshaping the speed and accuracy of clinical trials...',
      type: 'news',
      btn: 'Read More',
    },
    {
      id: 9,
      title: 'International Lab Expo 2025',
      category: 'Expo',
      date: 'Sep 10, 2025',
      image: '/images/home-page/Clinical-Chemistry-2.webp',
      description: ' Pragati Maidan, New Delhi',
      type: 'event',
      btn: 'Read More',
    },
    {
      id: 10,
      title: 'Genomics Conference – Unlocking DNA Secrets',
      category: 'Conferences',
      date: 'Oct 15, 2025',
      image: '/images/home-page/about-us-q.webp',
      description: ' Chennai Trade Center, Chennai',
      type: 'event',
      btn: 'Read More',
    },
  ];

  constructor() {}

  ngOnInit(): void {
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
  updateCategoryCounts() {
    const categoryMap: { [key: string]: number } = {};

    this.items
      .filter((item) => item.type === 'news')
      .forEach((item) => {
        if (categoryMap[item.category]) {
          categoryMap[item.category]++;
        } else {
          categoryMap[item.category] = 1;
        }
      });

    this.categories = Object.keys(categoryMap).map((key) => ({
      name: key,
      count: categoryMap[key],
    }));
  }

  get filteredNews() {
    return this.items
      .filter((i) => i.type === 'news')
      .filter(
        (i) =>
          this.selectedCategory === 'all' || i.category === this.selectedCategory
      )
      .filter((i) => {
        const text = this.searchText.toLowerCase();
        return (
          i.title.toLowerCase().includes(text) ||
          i.category.toLowerCase().includes(text) ||
          i.type.toLowerCase().includes(text)
        );
      });
  }

  get filteredEvents() {
    return this.items
      .filter((i) => i.type === 'event')
      .filter((i) => {
        const text = this.searchText.toLowerCase();
        return (
          i.title.toLowerCase().includes(text) ||
          i.category.toLowerCase().includes(text) ||
          i.type.toLowerCase().includes(text)
        );
      });
  }
}
