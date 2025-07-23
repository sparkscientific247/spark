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
      image: '/images/magnetic-hotplate-stirrer/ms-h-pro-a.png',
      title: 'Magnetic Hotplate Stirrer',
    },
    {
      image: '/images/magnetic-hotplate-stirrer/MS-H-ProA-1.png',
      title: 'Magnetic Hotplate Stirrer',
    },
    {
      image: '/images/magnetic-hotplate-stirrer/ms7-h550-p.png',
      title: 'Magnetic Hotplate Stirrer',
    },
    {
      image: '/images/magnetic-hotplate-stirrer/ms-h280-pro.png',
      title: 'Magnetic Hotplate Stirrer',
    },
  ];

  counters = [
    {
      value: 35,
      currentValue: 0,
      suffix: '+',
      label: 'Years of Excellence',
      description: 'Trusted experience',
      delay: 500,
    },
    {
      value: 10,
      currentValue: 0,
      suffix: '+',
      label: 'Product Categories',
      description: 'Diverse portfolio',
      delay: 500,
    },
    {
      value: 20000,
      currentValue: 0,
      suffix: '+',
      label: 'Happy Customers',
      description: 'Worldwide reach',
      delay: 500,
    },
    {
      value: 5,
      currentValue: 0,
      suffix: '',
      label: 'Industry Awards',
      description: 'Recognition earned',
      delay: 500,
    },
  ];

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

    // Initialize Slick Slider
    $('.product-slider').slick({
      slidesToShow: 2,
      slidesToScroll: 1,
      infinite: true,
      centerMode: true,
      centerPadding: '30px',
      prevArrow: $('.prev'),
      nextArrow: $('.next'),
      responsive: [
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 1,
          },
        },
      ],
    });

    $('.logos').slick({
      slidesToShow: 5,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 2000,
      speed: 600,
      cssEase: 'ease-in-out', // smooth easing
      arrows: false,
      dots: false,
      infinite: true,
      responsive: [
        {
          breakpoint: 992, // Tablet
          settings: {
            slidesToShow: 4,
          },
        },
        {
          breakpoint: 768, // Mobile
          settings: {
            slidesToShow: 1,
          },
        },
      ],
    });

    // Counter section intersection observer
    if (this.counterSection) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !this.hasStartedCounting) {
              this.startCount();
              this.hasStartedCounting = true;
            }
          });
        },
        { threshold: 0.3 }
      );

      observer.observe(this.counterSection.nativeElement);
    }
  }

  startCount() {
    this.counters.forEach((counter) => {
      const duration = 2000;
      const steps = 100;
      const increment = counter.value / steps;

      let currentStep = 0;
      const interval = setInterval(() => {
        currentStep++;
        counter.currentValue = Math.ceil(increment * currentStep);

        if (currentStep >= steps) {
          counter.currentValue = counter.value;
          clearInterval(interval);
        }
      }, duration / steps);
    });
  }
  goToNewsEvents() {
    this.router.navigate(['/news-and-events']);
  }
}
