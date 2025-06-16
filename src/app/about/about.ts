import { AfterViewInit, Component, OnInit } from '@angular/core';
import Aos from 'aos';

@Component({
  selector: 'app-about',
  standalone: false,
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About implements OnInit, AfterViewInit {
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
