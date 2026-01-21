import {
  AfterViewInit,
  Component,
  ElementRef,
  OnInit,
  ViewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import Aos from 'aos';

declare var $: any; // jQuery

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit, AfterViewInit {
  constructor(private router: Router) {}

  // Swiper references
  @ViewChild('topSwiper', { static: false }) topSwiperEl!: any;
  @ViewChild('bottomSwiper', { static: false }) bottomSwiperEl!: any;
  @ViewChild('counterSection') counterSection!: ElementRef;
  heroSlides = [
    // Slide 1
    {
      desktop: {
        bg: 'images/home-page/banners/bulk-media.png',
        img: 'images/home-page/banners/bulk-media-inner.png',
        animation: 'blur-top',
      },
      mobile: {
        bg: 'images/home-page/banners/mobile/bulku-media-bg.png',
        img: 'images/home-page/banners/mobile/bulku-media-text.png',
        animation: 'blur-top',
      },
    },

    // Slide 2
    {
      desktop: {
        bg: 'images/home-page/banners/updated-dlab-bg.jpg',
        img: 'images/home-page/banners/Updated_GLI.png',
        animation: 'blur-left',
      },
      mobile: {
        bg: 'images/home-page/banners/mobile/dlab-bg.png',
        img: 'images/home-page/banners/mobile/dlab-text.png',
        animation: 'blur-top',
      },
    },

    // Slide 3
    {
      desktop: {
        bg: 'images/home-page/banners/updated-licor-bg.jpg',
        img: 'images/home-page/banners/updated_life-science-09.png',
        animation: 'blur-right',
      },
      mobile: {
        bg: 'images/home-page/banners/mobile/ls-bg.png',
        img: 'images/home-page/banners/mobile/ls-text.png',
        animation: 'blur-top',
      },
    },
    // Slide 4
    {
      desktop: {
        bg: 'images/home-page/banners/columns-and-consumables-bg.png',
        img: 'images/home-page/banners/columns-and-consumables-content.png',
        animation: 'blur-top',
      },
      mobile: {
        bg: 'images/home-page/banners/candc-bg.png',
        img: 'images/home-page/banners/candc-content-m.png',
        animation: 'blur-top',
      },
    },
     // Slide 5
    {
      desktop: {
        bg: 'images/home-page/banners/ly-bg.png',
        img: 'images/home-page/banners/ly-content.png',
        animation: 'blur-left',
      },
      mobile: {
        bg: 'images/home-page/banners/ly-bg-m.png',
        img: 'images/home-page/banners/ly-content-m.png',
        animation: 'blur-top',
      },
    },
  ];

  slides = [
    {
      img: '/assets/banner1.jpg',
      title: 'Innovative Solutions for Life Science',
      subtitle: 'Advanced lab instruments & technologies',
      link: '/products',
    },
    {
      img: '/assets/banner2.jpg',
      title: 'Precision Instruments for Research',
      subtitle: 'Empowering scientists worldwide',
      link: '/services',
    },
    {
      img: '/assets/banner3.jpg',
      title: 'Accelerate Your Discovery',
      subtitle: 'Cutting-edge tools & support',
      link: '/about-us',
    },
  ];

  products = [
    {
      img: '/images/home-Product-images/spark product design-01.png',
      title: 'Product 1',
      id: 'ms-h-proa',
      sub_category_id: 'magnetic-hotplate-stirrer',
    },
    {
      img: '/images/home-Product-images/spark product design-02.png',
      title: 'Product 2',
      id: 'ms-h-prot',
      sub_category_id: 'magnetic-hotplate-stirrer',
    },
    {
      img: '/images/home-Product-images/spark product design-03.png',
      title: 'Product 3',
      id: 'ms-h280-s6',
      sub_category_id: 'magnetic-hotplate-stirrer',
    },
    {
      img: '/images/home-Product-images/spark product design-04.png',
      title: 'Product 4',
      id: 'ms-m-s10',
      sub_category_id: 'magnetic-hotplate-stirrer',
    },
    {
      img: '/images/home-Product-images/spark product design-05.png',
      title: 'Product 5',
      id: 'ms10-h500-pro',
      sub_category_id: 'magnetic-hotplate-stirrer',
    },
    {
      img: '/images/home-Product-images/spark product design-06.png',
      title: 'Product 6',
      id: 'mx-m',
      sub_category_id: 'magnetic-hotplate-stirrer',
    },
    {
      img: '/images/home-Product-images/spark product design-07.png',
      title: 'Product 7',
      id: 'mx-t6-pro',
      sub_category_id: 'magnetic-hotplate-stirrer',
    },
    {
      img: '/images/home-Product-images/spark product design-08.png',
      title: 'Product 8',
      id: 'tc2000-g3',
      sub_category_id: 'magnetic-hotplate-stirrer',
    },
    {
      img: '/images/home-Product-images/spark product design-09.png',
      title: 'Product 9',
      id: 'vc100',
      sub_category_id: 'magnetic-hotplate-stirrer',
    },
  ];

  breakpointsConfig = {
    0: { slidesPerView: 1, spaceBetween: 10 },
    576: { slidesPerView: 2, spaceBetween: 15 },
    768: { slidesPerView: 3, spaceBetween: 20 },
    992: { slidesPerView: 3, spaceBetween: 30 },
  };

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


  // Bottom brands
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


  // Top slider (scroll left → right)
  topSliderConfig = {
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0, // start immediately
    speed: 15000, // total scroll duration for full loop
    cssEase: 'linear', // smooth continuous scroll
    infinite: true,
    arrows: false,
    dots: false,
    pauseOnHover: true, // key: do NOT stop when hovering
    swipe: false,
    draggable: false,
    rtl: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 5 } },
      { breakpoint: 768, settings: { slidesToShow: 4 } },
      { breakpoint: 640, settings: { slidesToShow: 2 } },
    ],
  };

  // Bottom slider (scroll right → left)
  bottomSliderConfig = {
    ...this.topSliderConfig,
    rtl: true,
  };
  // slider mobile
  isMobile: boolean = false;

  ngOnInit(): void {
    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic',
    });
    this.isMobile = window.innerWidth <= 768; // mobile breakpoint
    window.addEventListener('resize', () => {
      this.isMobile = window.innerWidth <= 768;
    });
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      if ((window as any).AOS) (window as any).AOS.refresh();
      if (this.bottomSwiperEl) this.bottomSwiperEl.unslick(); // reset
      if ((window as any).AOS) (window as any).AOS.refresh();
    }, 500);
  }

  goToNewsEvents() {
    this.router.navigate(['/news-and-events']);
  }
}
