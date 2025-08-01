import { Component, OnInit  } from '@angular/core';
import { Router } from '@angular/router';
import Aos from 'aos';

@Component({
  selector: 'app-life-sciences-page',
  standalone: false,
  templateUrl: './life-sciences-page.html',
  styleUrl: './life-sciences-page.scss'
})
export class LifeSciencesPage {

 brands = [
    {
      title: 'Licor',
      image: '/images/Life-Sciences-PRECISION/multirad-225.png',
      description: 'Lorem ipsum Lorem ipsum Lorem ipsum'
    },
    {
      title: 'Precision',
      image: '/images/Life-Sciences-PRECISION/Precision-Logo-Dark.svg',
      description: 'Lorem ipsum Lorem ipsum Lorem ipsum'
    },
    {
      title: 'Licor',
      image: '/images/Life-Sciences-PRECISION/multirad-225.png',
      description: 'Lorem ipsum Lorem ipsum Lorem ipsum'
    },
    {
      title: 'Precision',
      image: '/images/Life-Sciences-PRECISION/Precision-Logo-Dark.svg',
      description: 'Lorem ipsum Lorem ipsum Lorem ipsum'
    }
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
    //  Scroll to top after view is fully loaded
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 100);
  }
}
