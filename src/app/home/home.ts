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
    img: '/images/home-Product-images/ms-h-proa.jpeg',
    title: 'Product 1',
    id: 'ms-h-proa',
    sub_category_id: 'magnetic-hotplate-stirrer'
  },
  {
    img: '/images/home-Product-images/ms-h-prot.jpeg',
    title: 'Product 2',
    id: 'ms-h-prot',
    sub_category_id: 'magnetic-hotplate-stirrer'
  },
  {
    img: '/images/home-Product-images/ms-h280-s6.jpeg',
    title: 'Product 3',
    id: 'ms-h280-s6',
    sub_category_id: 'magnetic-hotplate-stirrer'
  },
  {
    img: '/images/home-Product-images/ms-m-s10.jpeg',
    title: 'Product 4',
    id: 'ms-m-s10',
    sub_category_id: 'magnetic-hotplate-stirrer'
  },
  {
    img: '/images/home-Product-images/ms10-h500-pro.jpeg',
    title: 'Product 5',
    id: 'ms10-h500-pro',
    sub_category_id: 'magnetic-hotplate-stirrer'
  },
  {
    img: '/images/home-Product-images/mx-m.jpeg',
    title: 'Product 6',
    id: 'mx-m',
    sub_category_id: 'magnetic-hotplate-stirrer'
  },
  {
    img: '/images/home-Product-images/mx-t6-pro.jpeg',
    title: 'Product 7',
    id: 'mx-t6-pro',
    sub_category_id: 'magnetic-hotplate-stirrer'
  },
  {
    img: '/images/home-Product-images/tc2000-g3.jpeg',
    title: 'Product 8',
    id: 'tc2000-g3',
    sub_category_id: 'magnetic-hotplate-stirrer'
  },
  {
    img: '/images/home-Product-images/vc100.jpeg',
    title: 'Product 9',
    id: 'vc100',
    sub_category_id: 'magnetic-hotplate-stirrer'
  }
];

breakpointsConfig = {
  0: { slidesPerView: 1, spaceBetween: 10 },
  576: { slidesPerView: 2, spaceBetween: 15 },
  768: { slidesPerView: 5, spaceBetween: 20 },
  992: { slidesPerView: 6, spaceBetween: 30 },
};

  private hasStartedCounting = false;

  ngOnInit(): void {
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
