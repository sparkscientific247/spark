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
        if (event.url === '/about-us') {
          this.renderer.setStyle(document.body, 'background-color', '#fff');
          this.renderer.setStyle(document.body, 'background-image', 'none');
        } else if (event.url === '/verticals/general-laboratory-instruments') {
          // For General Laboratory Instruments page - show background image
          this.renderer.setStyle(
            document.body,
            'background-image',
            'url("/images/vertical/vertical-bg-1.jpeg")'
          );
          this.renderer.setStyle(document.body, 'background-size', 'cover');
          this.renderer.setStyle(
            document.body,
            'background-repeat',
            'no-repeat'
          );
          this.renderer.setStyle(
            document.body,
            'background-position',
            'center'
          );
          this.renderer.setStyle(
            document.body,
            'background-attachment',
            'fixed'
          ); // Optional: keeps image fixed while scrolling
          this.renderer.setStyle(
            document.body,
            'background-color',
            'transparent'
          ); // Corrected

        } else {
          this.renderer.setStyle(document.body, 'background-color', 'black');
          this.renderer.setStyle(document.body, 'background-image', 'none');
        }
      }
    });
  }
}
