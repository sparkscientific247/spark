import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-blog',
  standalone: false,
  templateUrl: './blog.html',
  styleUrl: './blog.scss'
})
export class Blog implements OnInit{
  blogPosts = [
    {
      id: 1,
      title: 'Breakthrough Discoveries',
      subtitle: 'Unveiling Revolutionary Biotechnologies',
    },
    {
      id: 2,
      title: 'Scientific Breakthroughs',
      subtitle: 'Pioneering Research Advancements',
    },
    {
      id: 3,
      title: 'Cutting-Edge Innovations',
      subtitle: 'Shaping the Future of Healthcare',
    },
    {
      id: 4,
      title: 'Medical Milestones',
      subtitle: 'Transforming Healthcare Landscape',
    },
    {
      id: 5,
      title: 'Exploring Genomic Frontiers',
      subtitle: 'The latest advances in genetic research and what they mean for the future of medicine.',
      featured: true,
      imageUrl: 'https://images.unsplash.com/photo-1620288820409-9b4b4b8b8b0e' // Replace with your image URL
    },
  ];

  featuredPost: any | undefined;
  otherPosts: any[] = [];

  constructor() { }

  ngOnInit(): void {
    this.featuredPost = this.blogPosts.find(post => post.featured);
    this.otherPosts = this.blogPosts.filter(post => !post.featured);
  }
}

