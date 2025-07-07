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

        // About Us Page - white background
        if (event.url === '/about-us') {
          this.renderer.setStyle(document.body, 'background-color', '#fff');
          this.renderer.setStyle(document.body, 'background-image', 'none');

        // General Laboratory Instruments OR Magnetic Hotplate Stirrer - background image
        } else if (
          event.url === '/verticals/general-laboratory-instruments' ||
          event.url === '/verticals/magnetic-hotplate-stirrer'
        ) {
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

        // All Other Pages - black background
        } else {
          this.renderer.setStyle(document.body, 'background-color', 'black');
          this.renderer.setStyle(document.body, 'background-image', 'none');
        }
      }
    });
  }
}
