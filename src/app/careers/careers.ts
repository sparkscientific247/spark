import { AfterViewInit, Component, OnInit } from '@angular/core';
import Aos from 'aos';

@Component({
  selector: 'app-careers',
  standalone: false,
  templateUrl: './careers.html',
  styleUrl: './careers.scss'
})
export class Careers implements OnInit, AfterViewInit{
  ngOnInit(): void {
    Aos.init({
      duration: 1000,
      once: true,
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
