import { Component, OnInit, AfterViewInit } from '@angular/core';
import Aos from 'aos';

@Component({
  selector: 'app-not-found',
  standalone: false,
  templateUrl: './not-found.html',
  styleUrl: './not-found.scss'
})
export class NotFound implements OnInit, AfterViewInit {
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
      Aos.refresh(); //  Refresh AOS animations after DOM is ready
    }, 100);
  }
}
