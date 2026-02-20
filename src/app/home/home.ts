import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Seo } from '../services/seo';
import Aos from 'aos';

declare var $: any; // jQuery

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrls: ['./home.scss'],
})
export class Home implements OnInit {
  isMobile: boolean = window.innerWidth <= 768;

  // ================= HERO SLIDES =================
  heroSlides = [
    {
      desktop: {
        bg: 'images/h-slider/spark_bg_01.png',
        img: 'images/h-slider/spark_info_01.png',
        animation: 'blur-top',
        button: 'Know More',
        route: '/general-lab-instruments',
      },
      mobile: {
        bg: 'images/h-slider/spark_bg-mobile_01.png',
        img: 'images/h-slider/spark_info_mobile_01.png',
        animation: 'blur-top',
        button: 'Know More',
        route: '/general-lab-instruments',
      },
    },
    {
      desktop: {
        bg: 'images/h-slider/spark_bg_02.png',
        img: 'images/h-slider/spark_info_02.png',
        animation: 'blur-left',
        button: 'Know More',
        route: '/columns-and-consumables',
      },
      mobile: {
        bg: 'images/h-slider/spark_bg-mobile_02.png',
        img: 'images/h-slider/spark_info_mobile_02.png',
        animation: 'blur-top',
        button: 'Know More',
        route: '/columns-and-consumables',
      },
    },
    {
      desktop: {
        bg: 'images/h-slider/spark_bg_03.png',
        img: 'images/h-slider/spark_info_03.png',
        animation: 'blur-right',
        button: 'Know More',
        route: '/life-sciences',
      },
      mobile: {
        bg: 'images/h-slider/spark_bg-mobile_03.png',
        img: 'images/h-slider/spark_info_mobile_03.png',
        animation: 'blur-top',
        button: 'Know More',
        route: '/life-sciences',
      },
    },
    {
      desktop: {
        bg: 'images/h-slider/spark_bg_04.png',
        img: 'images/h-slider/spark_info_04.png',
        animation: 'blur-bottom',
        button: 'Know More',
        route: '/bulk-media',
      },
      mobile: {
        bg: 'images/h-slider/spark_bg-mobile_04.png',
        img: 'images/h-slider/spark_info_mobile_04.png',
        animation: 'blur-top',
        button: 'Know More',
        route: '/bulk-media',
      },
    },
    {
      desktop: {
        bg: 'images/home-page/banners/ly-bg.png',
        img: 'images/home-page/banners/ly-content.png',
        animation: 'blur-left',
        button: 'Know More',
        route: '/lyo-series',
      },
      mobile: {
        bg: 'images/home-page/banners/ly-bg-m.png',
        img: 'images/home-page/banners/ly-content-m.png',
        animation: 'blur-top',
        button: 'Know More',
        route: '/lyo-series',
      },
    },
  ];

  // ================= HERO SLICK CONFIG =================
  slickConfig = {
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 9000,
    dots: false,
    arrows: true,
    infinite: true,
    fade: true,
    pauseOnHover: false,
    cssEase: 'ease-in-out',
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

  constructor(private router: Router, private seoService: Seo) {}

  // ================= INIT =================
  ngOnInit(): void {
    this.seoService.updateSeo(
      'Laboratory Instruments & Scientific Solutions in India | Spark Scientific Pvt Ltd',
      'Discover high-quality general lab instruments, HPLC consumables, life sciences solutions, and diagnostic products by Spark Scientific Pvt Ltd, serving research & clinical labs across India.',
      'lab instruments India, scientific instruments supplier, HPLC columns, life sciences solutions, general lab equipment, Spark Scientific',
      'https://sparksci.in/home'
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
    // Animate images
    const images = document.querySelectorAll<HTMLImageElement>('.hero-slider img');
    images.forEach((img, i) => {
      img.classList.remove('animate', 'blur-top', 'blur-left', 'blur-right', 'blur-bottom');
      if (i === index) {
        const animation = img.getAttribute('data-animation');
        if (animation) img.classList.add('animate', animation);
      }
    });

    // Animate buttons
    const buttons = document.querySelectorAll<HTMLButtonElement>('.hero-btn');
    buttons.forEach((btn, i) => {
      btn.classList.remove('animate'); // reset all buttons
      if (i === index) btn.classList.add('animate'); // animate current slide's button
    });
  }

  // ================= ROUTING =================
  goToNewsEvents(): void {
    this.router.navigate(['/news-and-events']);
  }
}
