import { Component, AfterViewInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import Aos from 'aos';
declare var $: any;
@Component({
  selector: 'app-ms-h-proa',
  standalone: false,
  templateUrl: './ms-h-proa.html',
  styleUrl: './ms-h-proa.scss',
})
export class MsHProa implements AfterViewInit {
  activeTab: string = 'overview';
  activeBtn: string = 'demo';

  productImages: string[] = [
    '/images/products/ms-h-proa/MS-H-ProA-1.png',
    '/images/products/ms-h-proa/MS-H-ProA-2.png',
    '/images/products/ms-h-proa/MS-H-ProA-3.png',
    '/images/products/ms-h-proa/MS-H-ProA-4 (1).png',
    '/images/products/ms-h-proa/MS-H-ProA-7.png',
    // '/images/products/ms-h-proa/MS-H-ProA-5.png',
  ];

  productList = [
    {
      icon: 'Hotplate-Magnetic-Stirrers.svg',
      title: 'Hotplate & Magnetic Stirrers',
      link: '/hotplate-magnetic-stirrers',
    },
    {
      icon: 'Centrifuge.svg',
      title: 'Centrifuges',
      link: '/centrifuges',
    },
    {
      icon: 'Mixers-Rotators.svg',
      title: 'Mixers & Rotators',
      link: '/mixers-rotators',
    },
    {
      icon: 'Liquid-Handling.svg',
      title: 'Liquid Handling',
      link: '/liquid-handling',
    },
    {
      icon: 'Overhead-Stirrers.svg',
      title: 'Overhead Stirrers',
      link: '/overhead-stirrers',
    },
    {
      icon: 'Thermal Control.svg',
      title: 'Thermal Control',
      link: '/thermal-control',
    },
    {
      icon: 'Thermal-Cyclers-RT-PCR.svg',
      title: 'Thermal Cyclers & RT-PCR',
      link: '/thermal-cyclers',
    },
    {
      icon: 'Rotary-Evaporators.svg',
      title: 'Rotary Evaporators',
      link: '/rotary-evaporators',
    },
    {
      icon: 'Shakers.svg',
      title: 'Shakers',
      link: '/shakers',
    },
    {
      icon: 'Spectrophotometer-GelSmart.svg',
      title: 'Spectrophotometer & GelSmart',
      link: '/spectrophotometer-gelsmart',
    },
  ];

  ngOnInit(): void {
    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic',
    });
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      Aos.refresh(); // Recalculate AOS after view init
    }, 100);

    // Initialize Slick sliders
    $('.main-slider').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      fade: true,
      asNavFor: '.thumb-slider',
    });

    $('.thumb-slider').slick({
      slidesToShow: 4,
      slidesToScroll: 1,
      asNavFor: '.main-slider',
      dots: false,
      centerMode: false,
      focusOnSelect: true,
      arrows: true,
      prevArrow: '<button class="slick-prev slick-arrow"><</button>',
      nextArrow: '<button class="slick-next slick-arrow">></button>',
    });
    // Our Products section slider
    $('.product-slider').slick({
      slidesToShow: 4,
      slidesToScroll: 3,
      autoplay: true,
      autoplaySpeed: 3000, // wait 3 seconds before sliding
      speed: 1000, // animation takes 1 second
      arrows: true,
      dots: true,
      prevArrow: '<button class="slick-prev slick-arrow"><</button>',
      nextArrow: '<button class="slick-next slick-arrow">></button>',
      responsive: [
        { breakpoint: 992, settings: { slidesToShow: 3 } },
        { breakpoint: 768, settings: { slidesToShow: 2 } },
        { breakpoint: 576, settings: { slidesToShow: 1 } },
      ],
    });
  }

  scrollTo(section: string): void {
    this.activeTab = section;
    const element = document.getElementById(section);
    if (element) {
      const yOffset = -80; // <-- 90px margin from top
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }

  setActiveBtn(button: string): void {
    this.activeBtn = button;
  }
}
