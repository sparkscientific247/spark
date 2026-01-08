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

  slides = [
    {
      img: '/assets/banner1.jpg',
      title: 'Innovative Solutions for Life Science',
      subtitle: 'Advanced lab instruments & technologies',
      link: '/products'
    },
    {
      img: '/assets/banner2.jpg',
      title: 'Precision Instruments for Research',
      subtitle: 'Empowering scientists worldwide',
      link: '/services'
    },
    {
      img: '/assets/banner3.jpg',
      title: 'Accelerate Your Discovery',
      subtitle: 'Cutting-edge tools & support',
      link: '/about-us'
    }
  ];

products = [
  {
    img: '/images/home-Product-images/spark product design-01.png',
    title: 'Product 1',
    id: 'ms-h-proa',
    sub_category_id: 'magnetic-hotplate-stirrer'
  },
  {
    img: '/images/home-Product-images/spark product design-02.png',
    title: 'Product 2',
    id: 'ms-h-prot',
    sub_category_id: 'magnetic-hotplate-stirrer'
  },
  {
    img: '/images/home-Product-images/spark product design-03.png',
    title: 'Product 3',
    id: 'ms-h280-s6',
    sub_category_id: 'magnetic-hotplate-stirrer'
  },
  {
    img: '/images/home-Product-images/spark product design-04.png',
    title: 'Product 4',
    id: 'ms-m-s10',
    sub_category_id: 'magnetic-hotplate-stirrer'
  },
  {
    img: '/images/home-Product-images/spark product design-05.png',
    title: 'Product 5',
    id: 'ms10-h500-pro',
    sub_category_id: 'magnetic-hotplate-stirrer'
  },
  {
    img: '/images/home-Product-images/spark product design-06.png',
    title: 'Product 6',
    id: 'mx-m',
    sub_category_id: 'magnetic-hotplate-stirrer'
  },
  {
    img: '/images/home-Product-images/spark product design-07.png',
    title: 'Product 7',
    id: 'mx-t6-pro',
    sub_category_id: 'magnetic-hotplate-stirrer'
  },
  {
    img: '/images/home-Product-images/spark product design-08.png',
    title: 'Product 8',
    id: 'tc2000-g3',
    sub_category_id: 'magnetic-hotplate-stirrer'
  },
  {
    img: '/images/home-Product-images/spark product design-09.png',
    title: 'Product 9',
    id: 'vc100',
    sub_category_id: 'magnetic-hotplate-stirrer'
  }
];

breakpointsConfig = {
  0: { slidesPerView: 1, spaceBetween: 10 },
  576: { slidesPerView: 2, spaceBetween: 15 },
  768: { slidesPerView: 3, spaceBetween: 20 },
  992: { slidesPerView: 3, spaceBetween: 30 },
};


  topBrands: string[] = [
    '/images/about-us/brands/DLAB.webp',
    '/images/about-us/brands/Licor bio.webp',
    '/images/about-us/brands/Precision.webp',
    '/images/about-us/brands/Milabs.webp',
    '/images/about-us/brands/Biotech.webp',
    '/images/about-us/brands/Lambert.webp',
    '/images/about-us/brands/RWD.webp',
    '/images/about-us/brands/HUAYON.jpg',
    '/images/about-us/brands/Service bio.webp',
    '/images/about-us/brands/Zybio.webp',
    '/images/about-us/brands/RAYto.png',
    '/images/about-us/brands/shodex.webp'
  ];

  // Bottom brands
  bottomBrands: string[] = [
    '/images/about-us/brands/MN.webp',
    '/images/about-us/brands/Advion Interchim Scientific.png',
    '/images/about-us/brands/VDS logo.png',
    '/images/about-us/brands/scas.webp',
    '/images/about-us/brands/Nano micro.webp',
    '/images/about-us/brands/biocomma.png',
    '/images/about-us/brands/Sepax.webp',
    '/images/about-us/brands/Polylc.webp',
    '/images/about-us/Logos/polyscience-logo.png',
    '/images/about-us/brands/Nanochrom.webp',
    '/images/about-us/brands/Thermo Fisher.webp',
    '/images/about-us/brands/shinva chemical Industries.webp',
    '/images/about-us/brands/Sielc.webp',
    '/images/about-us/brands/UCT.webp'
  ];

  // Top slider (scroll left → right)
topSliderConfig = {
  slidesToShow: 5,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 0,   // start immediately
  speed: 15000,       // total scroll duration for full loop
  cssEase: 'linear',  // smooth continuous scroll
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
    { breakpoint: 640, settings: { slidesToShow: 2 } }
  ]
};

// Bottom slider (scroll right → left)
bottomSliderConfig = {
  ...this.topSliderConfig,
  rtl: true,
};

  ngOnInit(): void {
    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic'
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
