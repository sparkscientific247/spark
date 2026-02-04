import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Seo } from '../services/seo';
import Aos from 'aos';

declare var $: any; // jQuery

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  isMobile: boolean = window.innerWidth <= 768;

  // ================= HERO SLIDES =================
  heroSlides = [
    {
      desktop: {
        bg: 'images/home-page/banners/bulk-media.png',
        img: 'images/home-page/banners/bulk-media-inner.png',
        animation: 'blur-top',
        button: 'Know More',
        route: '/contact-us',
      },
      mobile: {
        bg: 'images/home-page/banners/mobile/bulku-media-bg.png',
        img: 'images/home-page/banners/mobile/bulku-media-text.png',
        animation: 'blur-top',
        button: 'Know More',
        route: '/contact-us',
      },
    },
    {
      desktop: {
        bg: 'images/home-page/banners/updated-dlab-bg.jpg',
        img: 'images/home-page/banners/Updated_GLI.png',
        animation: 'blur-left',
        button: 'Know More',
        route: '/contact-us',
      },
      mobile: {
        bg: 'images/home-page/banners/mobile/dlab-bg.png',
        img: 'images/home-page/banners/mobile/dlab-text.png',
        animation: 'blur-top',
        button: 'Know More',
        route: '/contact-us',
      },
    },
    {
      desktop: {
        bg: 'images/home-page/banners/updated-licor-bg.jpg',
        img: 'images/home-page/banners/updated_life-science-09.png',
        animation: 'blur-right',
        button: 'Know More',
        route: '/contact-us',
      },
      mobile: {
        bg: 'images/home-page/banners/mobile/ls-bg.png',
        img: 'images/home-page/banners/mobile/ls-text.png',
        animation: 'blur-top',
        button: 'Know More',
        route: '/contact-us',
      },
    },
    {
      desktop: {
        bg: 'images/home-page/banners/columns-and-consumables-bg.png',
        img: 'images/home-page/banners/columns-and-consumables-content.png',
        animation: 'blur-bottom',
        button: 'Know More',
        route: '/contact-us',
      },
      mobile: {
        bg: 'images/home-page/banners/candc-bg.png',
        img: 'images/home-page/banners/candc-content-m.png',
        animation: 'blur-top',
        button: 'Know More',
        route: '/contact-us',
      },
    },
    {
      desktop: {
        bg: 'images/home-page/banners/ly-bg.png',
        img: 'images/home-page/banners/ly-content.png',
        button: 'Know More',
        animation: 'blur-left',
        route: '/lyo-series',
      },
      mobile: {
        bg: 'images/home-page/banners/ly-bg-m.png',
        img: 'images/home-page/banners/ly-content-m.png',
        button: 'Know More',
        animation: 'blur-top',
        route: '/lyo-series',
      },
    },
  ];

  // ================= HERO SLICK CONFIG =================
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

  // ================= BRAND SLIDERS =================
  topBrands: string[] = [
    '/images/about-us/Updated/L_Dlab.webp',
    '/images/about-us/Updated/L_licor bio .webp',
    '/images/about-us/Updated/L_Precision.webp',
    '/images/about-us/Updated/L_milabs.webp',
    '/images/about-us/Updated/L_Boditech.webp',
    '/images/about-us/Updated/L_Lambert.webp',
    '/images/about-us/Updated/L_Rwd.webp',
    '/images/about-us/Updated/L_Huayon.webp',
    '/images/about-us/Updated/L_Service bio.webp',
    '/images/about-us/Updated/L_Zybio.webp',
    '/images/about-us/Updated/L_Rayto.webp',
    '/images/about-us/Updated/L_Shodex.webp',
  ];

  bottomBrands: string[] = [
    '/images/about-us/Updated/L_Mn.webp',
    '/images/about-us/Updated/L_Advion Interchim.webp',
    '/images/about-us/Updated/L_VDS optilab.webp',
    '/images/about-us/Updated/L_Scas.webp',
    '/images/about-us/Updated/L_Nanomicro.webp',
    '/images/about-us/Updated/L_Biocomma.webp',
    '/images/about-us/Updated/L_Sepax Technologies.webp',
    '/images/about-us/Updated/L_Polylc.webp',
    '/images/about-us/Updated/L_Polyscience .webp',
    '/images/about-us/Updated/L_Nanochrom.webp',
    '/images/about-us/Updated/L_Thermo Fisher.webp',
    '/images/about-us/Updated/Shinwa chemical.webp',
    '/images/about-us/Updated/L_Sielc.webp',
    '/images/about-us/Updated/L_Uct.webp',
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

  constructor(
    private router: Router,
    private seoService: Seo,
  ) {}

  // ================= INIT =================
  ngOnInit(): void {
    this.seoService.updateSeo(
      'Laboratory Instruments & Scientific Solutions in India | Spark Scientific Pvt Ltd',
      'Discover high-quality general lab instruments, HPLC consumables, life sciences solutions, and diagnostic products by Spark Scientific Pvt Ltd, serving research & clinical labs across India.',
      'lab instruments India, scientific instruments supplier, HPLC columns, life sciences solutions, general lab equipment, Spark Scientific',
      'https://sparksci.in/home',
    );

    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic',
    });

    window.addEventListener('resize', () => {
      this.isMobile = window.innerWidth <= 768;
    });
  }

  // ================= HERO SLICK EVENTS =================
  onSlickInit(): void {
    setTimeout(() => {
      this.animateCurrentSlide(0);
    }, 100);
  }

  onAfterChange(event: any): void {
    this.animateCurrentSlide(event.currentSlide);
  }

  // ================= HERO ANIMATION =================
  private animateCurrentSlide(index: number): void {
    const images =
      document.querySelectorAll<HTMLImageElement>('.hero-slider img');

    images.forEach((img, i) => {
      img.classList.remove(
        'animate',
        'blur-top',
        'blur-left',
        'blur-right',
        'blur-bottom',
      );

      if (i === index) {
        const animation = img.getAttribute('data-animation');
        if (animation) {
          img.classList.add('animate', animation);
        }
      }
    });
  }

  // ================= ROUTING =================
  goToNewsEvents(): void {
    this.router.navigate(['/news-and-events']);
  }
}
