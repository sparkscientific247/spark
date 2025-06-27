import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import Aos from 'aos';
declare var Elfsight: any; // Declare Elfsight globally

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit, AfterViewInit {

    @ViewChild('counterSection') counterSection!: ElementRef;

  products = [
    {
      name: 'Magnetic Hotplate Stirrer',
      image: '/images/home-page/microscope.jpg',
      features: [
        'LED digital hotplate stirrers',
        'Analog stirrers',
        'Rotation speed of up to 1500 rpm',
      ],
    },
    {
      name: 'Overhead Stirrers',
      image: '/images/home-page/microscope.jpg',
      features: [
        'Powerful stirring for high-viscosity samples',
        'Digital and analog models',
        'Speed up to 2000 rpm',
      ],
    },
    {
      name: 'Rotary Evaporators',
      image: '/images/home-page/microscope.jpg',
      features: [
        'Efficient solvent removal',
        'Digital vacuum and rotation control',
        'Temperature range up to 180°C',
      ],
    },
    {
      name: 'Centrifuges',
      image: '/images/home-page/microscope.jpg',
      features: [
        'Efficient solvent removal',
        'Digital vacuum and rotation control',
        'Temperature range up to 180°C',
      ],
    },
    {
      name: 'Shakers',
      image: '/images/home-page/microscope.jpg',
      features: [
        'Efficient solvent removal',
        'Digital vacuum and rotation control',
        'Temperature range up to 180°C',
      ],
    },
  ];

   selectedProduct = this.products[0];

  selectProduct(product: any) {
    this.selectedProduct = product;
  }

  counters = [
    { value: 10, currentValue: 0, suffix: '+', label: 'Principals', delay: 300 },
    { value: 20000, currentValue: 0, suffix: '+', label: 'Customers', delay: 300 },
    { value: 3, currentValue: 0, suffix: '', label: 'Branches', delay: 300 },
    { value: 5, currentValue: 0, suffix: '', label: 'Awards', delay: 300 }
  ];

  private hasStartedCounting = false;

  ngOnInit(): void {
    // Initialize AOS animations
    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic'
    });

    // Load Elfsight widget
    setTimeout(() => {
      if (typeof Elfsight !== 'undefined') {
        Elfsight.load();
      }
    }, 1000);
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      Aos.refresh(); // Ensure AOS recalculates positions after view loads
    }, 100);

    // Set up Intersection Observer to trigger counter
    if (this.counterSection) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !this.hasStartedCounting) {
            this.startCount();
            this.hasStartedCounting = true;
          }
        });
      }, { threshold: 0.3 }); // 30% visibility to trigger

      observer.observe(this.counterSection.nativeElement);
    }
  }

  startCount() {
    this.counters.forEach((counter) => {
      const duration = 2000; // 2 seconds animation
      const steps = 100; // number of steps
      const increment = counter.value / steps;

      let currentStep = 0;
      const interval = setInterval(() => {
        currentStep++;
        counter.currentValue = Math.ceil(increment * currentStep);

        if (currentStep >= steps) {
          counter.currentValue = counter.value; // ensure final value
          clearInterval(interval);
        }
      }, duration / steps);
    });
  }

}
