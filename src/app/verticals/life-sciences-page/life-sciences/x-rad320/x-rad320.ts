import { Component, AfterViewInit } from '@angular/core';
import Aos from 'aos';
declare var $: any;
// import { Router, NavigationEnd } from '@angular/router';
@Component({
  selector: 'app-x-rad320',
  standalone: false,
  templateUrl: './x-rad320.html',
  styleUrl: './x-rad320.scss'
})
export class XRad320 implements AfterViewInit{
  activeTab: string = 'overview';
  activeBtn: string = 'demo';

 productList = [
    {
      icon: '/odyssey-dlx.svg',
      title: 'X-rad320 ',
      link: '',
    },
    {
      icon: '/Odyssey-XF.svg',
      title: ' X-rad225',
      link: '',
    },
    {
      icon: '/C-Digit.svg',
      title: ' X-rad160 ',
      link: '/ X-rad160',
    },
    {
      icon: '/C-Digit.svg',
      title: 'MultiRad350 ',
      link: '/MultiRad350',
    },
    {
      icon: '/Pearl-Trilogy.svg',
      title: 'MultiRad',
      link: '/MultiRad',
    },
    {
      icon: '/Odyssey-M.svg',
      title: ' 225 MultiRad 160',
      link: '/225 MultiRad 160',
    },
    {
      icon: '/Reagents.svg',
      title: 'SmART+',
      link: '/SmART+',
    },
    {
      icon: '/Accessories.svg',
      title: 'Applications ',
      link: '/Applications',
    },
    {
      icon: '/Accessories.svg',
      title: 'CellRad  ',
      link: '/CellRad ',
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

   modalTitle: string = '';

setActiveBtn(button: string): void {
  this.activeBtn = button;

  // update popup title
  if (button === 'demo') {
    this.modalTitle = 'Request Demo';
  } else if (button === 'pricing') {
    this.modalTitle = 'Get Pricing';
  } else if (button === 'download') {
    this.modalTitle = 'Download Brochure';
  } else {
    this.modalTitle = 'Enquire Now';
  }

  // open popup
  const modal: any = document.getElementById('enquiryModal');
  if (modal) {
    (window as any).bootstrap.Modal.getOrCreateInstance(modal).show();
  }
}

}
