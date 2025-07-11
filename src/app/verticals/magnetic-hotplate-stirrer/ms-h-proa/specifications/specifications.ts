import { Component, OnInit, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-specifications',
  standalone: false,
  templateUrl: './specifications.html',
  styleUrl: './specifications.scss'
})
export class Specifications implements OnInit, AfterViewInit{
  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    //  Scroll to top after view is fully loaded
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 100);
  }
}
