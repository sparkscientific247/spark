import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import Aos from 'aos';

@Component({
  selector: 'app-life-sciences-page',
  standalone: false,
  templateUrl: './life-sciences-page.html',
  styleUrl: './life-sciences-page.scss',
})
export class LifeSciencesPage {
  constructor(public router: Router) {}

  brands = [
    {
      title: 'LI-COR',
      image: '/images/Life-Sciences-PRECISION/multirad-225.png',
      description: 'Lorem ipsum Lorem ipsum Lorem ipsum',
    },
    {
      title: 'PRECISION',
      image: '/images/Life-Sciences-PRECISION/Precision-Logo-Dark.svg',
      description: 'Lorem ipsum Lorem ipsum Lorem ipsum',
    },
    {
      title: 'LI-COR',
      image: '/images/Life-Sciences-PRECISION/multirad-225.png',
      description: 'Lorem ipsum Lorem ipsum Lorem ipsum',
    },
    {
      title: 'PRECISION',
      image: '/images/Life-Sciences-PRECISION/Precision-Logo-Dark.svg',
      description: 'Lorem ipsum Lorem ipsum Lorem ipsum',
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
              window.scrollTo({ top: 0, behavior: 'smooth' }); //  Scrolls to top

        Aos.refresh(); // Ensure AOS recalculates positions after view loads
      }, 100);
    }
  navigateWithReload() {
    window.location.href = '/#/verticals/life-sciences-page/life-sciences';
  }
}
