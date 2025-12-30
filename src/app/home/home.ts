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
  @ViewChild('counterSection') counterSection!: ElementRef;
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

  // New Brands array for slider
  brands: string[] = [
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
    '/images/about-us/brands/shodex.webp',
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
  // Brands slider config
  slideConfig = {
   slidesToShow: 6,
  slidesToScroll: 1,
  rows: 3,
  autoplay: true,
  autoplaySpeed: 0,      // 0 or very low for smooth effect
  speed: 5000,           // total speed for scroll
  cssEase: "linear",     // smooth continuous scroll
  infinite: true,
  arrows: false,
  dots: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3, rows: 3 }
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2, rows: 2 }
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1, rows: 1 }
      }
    ]
  };

  private hasStartedCounting = false;

 ngOnInit(): void {
    // Scroll to top when page opens
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth' // optional, remove if instant scroll is preferred
    });

    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic',
    });
  }

  ngAfterViewInit(): void {
    // Initialize AOS if used
    setTimeout(() => {
      if ((window as any).AOS) {
        (window as any).AOS.refresh();
      }
    }, 500);
  }


  goToNewsEvents() {
    this.router.navigate(['/news-and-events']);
  }
}
