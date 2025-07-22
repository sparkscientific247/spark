import { Component, Renderer2 } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss',
})
export class App {
  protected title = 'spark';
  isCollapsed = true;
  constructor(private router: Router, private renderer: Renderer2) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        const url = event.url;

        const showImageRoutes = [
          '/verticals/general-laboratory-instruments',
          '/verticals/magnetic-hotplate-stirrer',
          '/about-us',
          '/home',
        ];

        if (showImageRoutes.includes(url)) {
          this.renderer.setStyle(
            document.body,
            'background-image',
            'url("/images/vertical/vertical-bg-1.jpeg")'
          );
          this.renderer.setStyle(document.body, 'background-size', 'cover');
          this.renderer.setStyle(document.body, 'background-repeat', 'no-repeat');
          this.renderer.setStyle(document.body, 'background-position', 'center');
          this.renderer.setStyle(document.body, 'background-attachment', 'fixed');
          this.renderer.setStyle(document.body, 'background-color', 'transparent');
        } else {
          this.renderer.setStyle(document.body, 'background-image', 'none');
          // this.renderer.setStyle(document.body, 'background-color', 'black');
        }
      }
    });
  }
}
