import { Component, Renderer2 } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App{
  protected title = 'spark';
  isCollapsed = true;
    constructor(private router: Router, private renderer: Renderer2) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        if (event.url === '/careers') {
          this.renderer.setStyle(document.body, 'background-color', '#fff');
        } else {
          this.renderer.setStyle(document.body, 'background-color', 'black');
        }
      }
    });
  }
}
