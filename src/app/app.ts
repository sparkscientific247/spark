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
        const url = event.urlAfterRedirects || event.url;
        console.log('Current route:', url);

        // Exact routes that should show background image
        const showImageRoutes = [
          '/home',
          '/about-us',
          '/verticals/general-laboratory-instruments',
          '/verticals/magnetic-hotplate-stirrer',
          '/verticals/hotplates',
          '/contact-us',
          '/verticals/life-sciences',
          '/verticals/life-sciences-page',
          '/verticals/magnetic-hotplate-stirrer/ms-h-proa',
          '/blog'
        ];

        const showImage = showImageRoutes.includes(url);

        if (showImage) {
          setTimeout(() => {
            this.renderer.setStyle(document.body, 'background-image', 'url("/images/vertical/vertical-bg-1.jpeg")');
            this.renderer.setStyle(document.body, 'background-size', 'cover');
            this.renderer.setStyle(document.body, 'background-repeat', 'no-repeat');
            this.renderer.setStyle(document.body, 'background-position', 'center');
            this.renderer.setStyle(document.body, 'background-attachment', 'fixed');
            this.renderer.setStyle(document.body, 'background-color', 'transparent');
          });
        } else {
          this.renderer.setStyle(document.body, 'background-image', 'none');
          this.renderer.setStyle(document.body, 'background-color', '#fff');
        }
      }
    });
  }
}
