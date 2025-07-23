import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import Aos from 'aos';

@Component({
  selector: 'app-ms-h-proa',
  standalone: false,
  templateUrl: './ms-h-proa.html',
  styleUrl: './ms-h-proa.scss'
})
export class MsHProa {
  activeTab: string = 'overview';
  items = [
    { image: '/images/products/ms-h-pro-a.png', name: 'MS-H-ProA', path: 'ms-h-proa' },
    { image: '/images/magnetic-hotplate-stirrer/ms-h280-pro.png', name: 'MS-H280-Pro', path: 'ms-h280-pro' },
    { image: '/images/magnetic-hotplate-stirrer/MS-H-ProA-1.png', name: 'MS-H-Pro+', path: 'ms-h-proplus' },
    { image: '/images/magnetic-hotplate-stirrer/MS-H-Prot.png', name: 'MS-H-ProT', path: 'ms-h-prot' },
    { image: '/images/magnetic-hotplate-stirrer/ms-h-ss.png', name: 'MS-H-S', path: 'ms-h-s' },
    { image: '/images/magnetic-hotplate-stirrer/ms-h380.png', name: 'MS-H380 Pro', path: 'ms-h380-pro' },
    { image: '/images/magnetic-hotplate-stirrer/ms-h550.png', name: 'MS7-H550 Pro', path: 'ms7-h550-pro' },
    { image: '/images/magnetic-hotplate-stirrer/ms7-h550-p.png', name: 'MS7-H550-S', path: 'ms7-h550-s' }
  ];

  slideConfig = {
    slidesToShow: 4,
    slidesToScroll: 1,
    dots: false,
    infinite: true,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 2000,
    speed: 600,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } }
    ]
  };

  isOverviewRoute: boolean = true;

  constructor(public router: Router) {}

  ngOnInit(): void {
    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic'
    });

    this.checkRoute();

    // Make sure to update on route change
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.checkRoute();
      }
    });
  }

  ngAfterViewInit(): void {
  setTimeout(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    Aos.refresh();
  }, 100);
  }


  checkRoute(): void {
    this.isOverviewRoute = this.router.url === '/verticals/magnetic-hotplate-stirrer/ms-h-proa';
  }
}
