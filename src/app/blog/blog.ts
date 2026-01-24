import { Component, OnInit } from '@angular/core';
import Aos from 'aos';
import { Router } from '@angular/router';
import { Seo } from '../services/seo';
@Component({
  selector: 'app-blog',
  standalone: false,
  templateUrl: './blog.html',
  styleUrl: './blog.scss',
})
export class Blog implements OnInit {
  blogPosts = [
    {
      id: 1,
      title: 'Magnetic Hotplate Stirrer',
      subtitle: ' A Complete Guide for Laboratory Use',
      date: 'July 10, 2025',
       slug: 'magnetic-hotplate-stirrer-a-complete-guide-for-laboratory-use'
    },
    {
      id: 2,
      title: 'Scientific Breakthroughs',
      subtitle: 'Pioneering Research Advancements',
      date: 'Aug 1, 2025',
    },
    {
      id: 3,
      title: 'Cutting-Edge Innovations',
      subtitle: 'Shaping the Future of Healthcare',
      date: 'Aug 5, 2025',
    },
    {
      id: 4,
      title: 'Medical Milestones',
      subtitle: 'Transforming Healthcare Landscape',
      date: 'Aug 10, 2025',
    },
    {
      id: 5,
      title: 'Medical Milestones',
      subtitle: 'Transforming Healthcare Landscape',
      date: 'Aug 10, 2025',
    },
    {
      id: 6,
      title: 'Medical Milestones',
      subtitle: 'Transforming Healthcare Landscape',
      date: 'Aug 10, 2025',
    },
    {
      id: 7,
      title: 'Medical Milestones',
      subtitle: 'Transforming Healthcare Landscape',
      date: 'Aug 10, 2025',
    },
    {
      id: 5,
      title: 'Exploring Genomic Frontiers',
      subtitle:
        'The latest advances in genetic research and what they mean for the future of medicine.',
      featured: true,
      imageUrl: 'https://images.unsplash.com/photo-1620288820409-9b4b4b8b8b0e', // Replace with your image URL
    },
  ];
  featuredPost: any | undefined;
  otherPosts: any[] = [];

  // Pagination variables
  currentPage = 1;
  itemsPerPage = 4;
  totalPages = 0;
  paginatedPosts: any[] = [];


 constructor(
    private router: Router,
    private seoService: Seo
  ) {}


  ngOnInit(): void {
    this.seoService.updateSeo(
  'Scientific Insights & Lab Technology Blog – Spark Scientific Pvt Ltd',
  'Read the latest articles on laboratory technologies, instrument best practices, research tips, industry trends and innovations impacting scientific work.',
  'lab blog, scientific articles, research insights, lab technology tips, Spark Scientific',
  'https://sparksci.in/blog'
);

    this.featuredPost = this.blogPosts.find((post) => post.featured);
    this.otherPosts = this.blogPosts.filter((post) => !post.featured);

    this.totalPages = Math.ceil(this.otherPosts.length / this.itemsPerPage);
    this.setPage(1); // Default page

    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic',
    });
  }

  setPage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    const start = (page - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    this.paginatedPosts = this.otherPosts.slice(start, end);
  }
     ngAfterViewInit(): void {
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          Aos.refresh(); // Ensure AOS recalculates positions after view loads
        }, 100);
      }
}
