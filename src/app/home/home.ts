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
    // Refresh AOS after DOM is ready
    setTimeout(() => Aos.refresh(), 900);



  }


  goToNewsEvents() {
    this.router.navigate(['/news-and-events']);
  }
}
