import { AfterViewInit, Component, OnInit } from '@angular/core';
import Aos from 'aos';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit, AfterViewInit {
   products = [
    {
      name: 'Magnetic Hotplate Stirrer',
      image: '/images/home-page/microscope.jpg',
      features: [
        'LED digital hotplate stirrers',
        'Analog stirrers',
        'Rotation speed of up to 1500 rpm'
      ]
    },
    {
      name: 'Overhead Stirrers',
      image: '/images/home-page/microscope.jpg',
      features: [
        'Powerful stirring for high-viscosity samples',
        'Digital and analog models',
        'Speed up to 2000 rpm'
      ]
    },
    {
      name: 'Rotary Evaporators',
      image: '/images/home-page/microscope.jpg',
      features: [
        'Efficient solvent removal',
        'Digital vacuum and rotation control',
        'Temperature range up to 180°C'
      ]
    },
      {
      name: 'Centrifuges',
      image: '/images/home-page/microscope.jpg',
      features: [
        'Efficient solvent removal',
        'Digital vacuum and rotation control',
        'Temperature range up to 180°C'
      ]
    },
       {
      name: 'Shakers',
      image: '/images/home-page/microscope.jpg',
      features: [
        'Efficient solvent removal',
        'Digital vacuum and rotation control',
        'Temperature range up to 180°C'
      ]
    },
  ];
   selectedProduct = this.products[0];

  selectProduct(product: any) {
    this.selectedProduct = product;
  }

  ngOnInit(): void {
    Aos.init({
      duration: 1000,
      once: false,
      mirror: true,
      easing: 'ease-out-cubic'
    });
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      Aos.refresh(); // Ensure AOS recalculates positions after view loads
    }, 100);
  }
}


