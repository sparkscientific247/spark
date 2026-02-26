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

heroSlides = [
  {
      desktop: {
        img: 'images/home-banners 24-02/Spark Banner -0000.png',
        button: 'Know More',
        route: '/lyo-series',
      },
      mobile: {
        img: 'images/home-banners 24-02/Spark banner Mobile -0000 (2).png',
        button: 'Know More',
        route: '/lyo-series',
      },
    },
    {
      desktop: {
        img: 'images/home-banners 24-02/Spark_Banners_0002.png',
        button: 'Know More',
        route: '/general-lab-instruments',
      },
      mobile: {
        img: 'images/home-banners 24-02/Spark_Banners_Mobile_011.png',
        button: 'Know More',
        route: '/general-lab-instruments',
      },
    },
    {
      desktop: {
        img: 'images/home-banners 24-02/Spark_Banner_0003.png',
        button: 'Know More',
         route: '/columns-and-consumables',
      },
      mobile: {
        img: 'images/home-banners 24-02/Spark_Banners_Mobile_012.png',
        button: 'Know More',
         route: '/columns-and-consumables',
      },
    },
    {
      desktop: {
        img: 'images/home-banners 24-02/Spark Banner_0001.png',
        button: 'Know More',
      route: '/life-sciences',
      },
      mobile: {
        img: 'images/home-banners 24-02/Spark_Banners_Mobile_0001.png',
        button: 'Know More',
        route: '/life-sciences',

      },
    },
    {
      desktop: {
        img: 'images/home-banners 24-02/Spark_Banner_0004.png',
        button: 'Know More',
        route: '/bulk-media',
      },
      mobile: {
        img: 'images/home-banners 24-02/Spark_Banners_Mobile_0014.png',
        button: 'Know More',
        route: '/bulk-media',
      },
    }
  ];

 slickConfig = {
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 9000,
  infinite: true,
  fade: true,
  pauseOnHover: false,
  cssEase: 'ease-in-out',

  // Default (Desktop)
  dots: true,
  arrows: false,

  // responsive: [
  //   {
  //     breakpoint: 768, // Mobile
  //     settings: {
  //       dots: false,
  //       arrows: true
  //     }
  //   }
  // ]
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
    }, 100);
  }



  // ================= ROUTING =================
  goToNewsEvents(): void {
    this.router.navigate(['/news-and-events']);
  }
}
