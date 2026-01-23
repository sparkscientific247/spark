import {
  AfterViewInit,
  Component,
  ElementRef,
  OnInit,
  ViewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import Aos from 'aos';
import { ChangeDetectorRef } from '@angular/core';
import { Seo } from '../services/seo';

declare var $: any; // jQuery

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit, AfterViewInit {
 @ViewChild('topSwiper', { static: false }) topSwiperEl!: any;
  @ViewChild('bottomSwiper', { static: false }) bottomSwiperEl!: any;

  isMobile: boolean = window.innerWidth <= 768;

  // Hero slider slides
  heroSlides = [
    {
      desktop: { bg: 'images/home-page/banners/bulk-media.png', img: 'images/home-page/banners/bulk-media-inner.png', animation: 'blur-top' },
      mobile: { bg: 'images/home-page/banners/mobile/bulku-media-bg.png', img: 'images/home-page/banners/mobile/bulku-media-text.png', animation: 'blur-top' }
    },
    {
      desktop: { bg: 'images/home-page/banners/updated-dlab-bg.jpg', img: 'images/home-page/banners/Updated_GLI.png', animation: 'blur-left' },
      mobile: { bg: 'images/home-page/banners/mobile/dlab-bg.png', img: 'images/home-page/banners/mobile/dlab-text.png', animation: 'blur-top' }
    },
    {
      desktop: { bg: 'images/home-page/banners/updated-licor-bg.jpg', img: 'images/home-page/banners/updated_life-science-09.png', animation: 'blur-right' },
      mobile: { bg: 'images/home-page/banners/mobile/ls-bg.png', img: 'images/home-page/banners/mobile/ls-text.png', animation: 'blur-top' }
    }
  ];

  slickConfig = {
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    dots: false,
    arrows: true,
    infinite: true,
    fade: true,
    pauseOnHover: false,
  };

  // Products
  products = [
    { img: '/images/home-Product-images/spark product design-01.png', title: 'Product 1', id: 'ms-h-proa', sub_category_id: 'magnetic-hotplate-stirrer' },
    { img: '/images/home-Product-images/spark product design-02.png', title: 'Product 2', id: 'ms-h-prot', sub_category_id: 'magnetic-hotplate-stirrer' },
    { img: '/images/home-Product-images/spark product design-03.png', title: 'Product 3', id: 'ms-h280-s6', sub_category_id: 'magnetic-hotplate-stirrer' },
    { img: '/images/home-Product-images/spark product design-04.png', title: 'Product 4', id: 'ms-m-s10', sub_category_id: 'magnetic-hotplate-stirrer' },
    { img: '/images/home-Product-images/spark product design-05.png', title: 'Product 5', id: 'ms10-h500-pro', sub_category_id: 'magnetic-hotplate-stirrer' },
    { img: '/images/home-Product-images/spark product design-06.png', title: 'Product 6', id: 'mx-m', sub_category_id: 'magnetic-hotplate-stirrer' },
    { img: '/images/home-Product-images/spark product design-07.png', title: 'Product 7', id: 'mx-t6-pro', sub_category_id: 'magnetic-hotplate-stirrer' },
    { img: '/images/home-Product-images/spark product design-08.png', title: 'Product 8', id: 'tc2000-g3', sub_category_id: 'magnetic-hotplate-stirrer' },
    { img: '/images/home-Product-images/spark product design-09.png', title: 'Product 9', id: 'vc100', sub_category_id: 'magnetic-hotplate-stirrer' },
  ];

  // Top/Bottom brand sliders
  topBrands: string[] = [
    '/images/about-us/Updated/L_Dlab.webp', '/images/about-us/Updated/L_licor bio .webp', '/images/about-us/Updated/L_Precision.webp',
    '/images/about-us/Updated/L_milabs.webp', '/images/about-us/Updated/L_Boditech.webp', '/images/about-us/Updated/L_Lambert.webp',
    '/images/about-us/Updated/L_Rwd.webp', '/images/about-us/Updated/L_Huayon.webp', '/images/about-us/Updated/L_Service bio.webp',
    '/images/about-us/Updated/L_Zybio.webp', '/images/about-us/Updated/L_Rayto.webp', '/images/about-us/Updated/L_Shodex.webp',
  ];

  bottomBrands: string[] = [
    '/images/about-us/Updated/L_Mn.webp', '/images/about-us/Updated/L_Advion Interchim.webp', '/images/about-us/Updated/L_VDS optilab.webp',
    '/images/about-us/Updated/L_Scas.webp', '/images/about-us/Updated/L_Nanomicro.webp', '/images/about-us/Updated/L_Biocomma.webp',
    '/images/about-us/Updated/L_Sepax Technologies.webp', '/images/about-us/Updated/L_Polylc.webp', '/images/about-us/Updated/L_Polyscience .webp',
    '/images/about-us/Updated/L_Nanochrom.webp', '/images/about-us/Updated/L_Thermo Fisher.webp', '/images/about-us/Updated/Shinwa chemical.webp',
    '/images/about-us/Updated/L_Sielc.webp', '/images/about-us/Updated/L_Uct.webp',
  ];

  topSliderConfig = {
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    speed: 15000,
    cssEase: 'linear',
    infinite: true,
    arrows: false,
    dots: false,
    pauseOnHover: true,
    swipe: false,
    draggable: false,
    rtl: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 5 } },
      { breakpoint: 768, settings: { slidesToShow: 4 } },
      { breakpoint: 640, settings: { slidesToShow: 2 } },
    ],
  };

  bottomSliderConfig = { ...this.topSliderConfig, rtl: true };

  constructor(private router: Router, private cd: ChangeDetectorRef, private seoService: Seo) {}

  ngOnInit(): void {
    // SEO & AOS
    this.seoService.updateSeo(
      'Home - My Company',
      'Welcome to My Company, providing top-quality products and services.',
      'home, company, products, services',
      'https://www.mycompany.com/home',
    );

    Aos.init({ duration: 1000, once: true, mirror: true, easing: 'ease-out-cubic' });

    // Update mobile flag on resize
    window.addEventListener('resize', () => { this.isMobile = window.innerWidth <= 768; });
  }

  ngAfterViewInit(): void {
    // Trigger first hero slide animation
    setTimeout(() => this.triggerAnimationForCurrentSlide(), 100);
    if ((window as any).AOS) (window as any).AOS.refresh();
  }

  // Hero slider afterChange
  onAfterChange(event: any) {
    this.triggerAnimationForCurrentSlide(event.currentSlide);
  }

  triggerAnimationForCurrentSlide(currentSlideIndex?: number) {
    // Remove animations from all slides
    document.querySelectorAll('.hero-slider img').forEach(img =>
      img.classList.remove('animate', 'blur-top', 'blur-left', 'blur-right', 'blur-bottom')
    );

    // Select current slide
    let currentSlide: HTMLElement | null;
    if (currentSlideIndex !== undefined) {
      currentSlide = document.querySelectorAll('.slick-slide')[currentSlideIndex] as HTMLElement;
    } else {
      currentSlide = document.querySelector('.slick-slide.slick-current') as HTMLElement;
    }

    if (currentSlide) {
      const img = currentSlide.querySelector('img');
      if (img) {
        const animation = img.getAttribute('data-animation');
        img.classList.add('animate', animation!);
      }
    }
  }

  goToNewsEvents() {
    this.router.navigate(['/news-and-events']);
  }
}
