import { Component, OnInit, AfterViewInit } from '@angular/core';
import Aos from 'aos';

@Component({
  selector: 'app-specifications',
  standalone: false,
  templateUrl: './specifications.html',
  styleUrl: './specifications.scss'
})
export class Specifications implements OnInit, AfterViewInit{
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
