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
    // {
    //   id: 1,
    //   title: 'Organoids and Spheroids',
    //   subtitle: 'Powerful 3D Cell Culture Models Revolutionizing Modern Biology',
    //   date: 'Feb 21, 2026',
    //   slug: 'organoids-and-spheroids-powerful-3D-cell-culture-models-revolutionizing-modern-biology'
    // },
    {
      id: 2,
      title: 'Western Blot Reproducibility Issues',
      subtitle: '2. Why Results Vary and How to Address Them',
      date: 'Feb 21, 2026',
      slug: 'western-blot-reproducibility-issues-why-results-vary-and-how-to-address-them'
    },
    {
      id: 3,
      title: 'Unlocking Sharper Western Blots',
      subtitle: 'How Digital Imaging Delivers Superior Results',
      date: 'Feb 21, 2026',
      slug: 'unlocking-sharper-western-blots-how-digital-imaging-delivers-superior-results'
    },
    {
      id: 4,
      title: 'Are You Losing Data',
      subtitle: 'Due to Detection System Saturation in Your Western Blots',
      date: 'Feb 21, 2026',
      slug: 'are-you-losing-data-due-to-detection-system-saturation-in-your-western-blots'
    },
    {
      id: 5,
      title: '10 Practical Tips',
      subtitle: 'for Reproducible Western Blots Every Researcher Needs',
      date: 'Feb 21, 2026',
      slug: '10-practical-tips-for-reproducible-western-blots-every-researcher-needs'
    },
    {
      id: 6,
      title: 'Essential Lab Equipment',
      subtitle: 'for Food Safety & Quality Control Testing',
      date: 'Feb 21, 2026',
      slug: 'essential-lab-equipment-for-food-safety-quality-control-testing'
    },
    {
      id: 7,
      title: 'Ignite Curiosity in the Classroom',
      subtitle: 'Hands-On Science with Reliable Lab Equipment',
      date: 'Feb 21, 2026',
      slug: 'ignite-curiosity-in-the-classroom-hands-on-science-with-reliable-lab-equipment'
    },
    {
      id: 8,
      title: 'The Solution for Your Daily Hospital Routine',
      subtitle: 'Reliable Lab Equipment That Saves Time & Improves Accuracy',
      date: 'Feb 21, 2026',
      slug: 'the-solution-for-your-daily-hospital-routine-reliable-lab-equipment-that-saves-time-improves-accuracy'
    },
    {
      id: 9,
      title: 'Magnetic Stir Bar Selection Guide',
      subtitle: 'Pick the Perfect One to Transform Your Lab Mixing',
      date: 'Feb 21, 2026',
      slug: 'magnetic-stir-bar-selection-guide-pick-the-perfect-one-to-transform-your-lab-mixing'
    },
    {
      id: 10,
      title: 'Artemisinin Extraction',
      subtitle: 'Complete Lab Process Guide for Indian Researchers & Pharma Teams',
      date: 'Feb 21, 2026',
      slug: 'artemisinin-extraction-complete-lab-process-guide-for-indian-researchers-pharma-teams'
    },
    {
      id: 11,
      title: 'High Quality PCR Solutions',
      subtitle: 'A Complete Workflow Guide for Reliable DNA Analysis',
      date: 'Feb 21, 2026',
      slug: 'high-quality-pcr-solutions-a-complete-workflow-guide-for-reliable-dna-analysis'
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
  ) { }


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
