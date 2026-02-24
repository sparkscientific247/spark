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
      // console.log('Current route:', url);


      /*  REMOVE OLD SCHEMA */
        const existingSchema = document.getElementById('page-schema');
        if (existingSchema) {
          existingSchema.remove();
        }

         /* ADD NEW SCHEMA */
        const schema = {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'Spark Scientific Pvt. Ltd',
          url: 'https://sparksci.in' + url,
          potentialAction: {
            '@type': 'SearchAction',
            target: 'https://sparksci.in/search?q={search_term_string}',
            'query-input': 'required name=search_term_string',
          },
        };

        const script = this.renderer.createElement('script');
        script.type = 'application/ld+json';
        script.id = 'page-schema';
        script.text = JSON.stringify(schema);
        this.renderer.appendChild(document.head, script);

        /*  BACKGROUND LOGIC (UNCHANGED)*/

      // Routes that should show the default background image
      const showImageRoutes = [
        '/home',
        '/about-us',
        '/general-lab-instruments',
        '/verticals/general-laboratory-instruments',
        '/verticals/magnetic-hotplate-stirrer',
        '/magnetic-hotplate-stirrer',
        '/verticals/hotplates',
        '/contact-us',
        '/verticals/life-sciences',
        '/verticals/life-sciences-page',
        '/blog',
        '/careers',
        '/careers/sales-senior-sales-executive-hyderabad',
        '/careers/sales-senior-sales-executive-mumbai',
        '/news-and-events'
      ];

      // Special case: product page background
  if (
  url.includes('/verticals/magnetic-hotplate-stirrer/ms-h-proa') || url.includes ('/columns-consumables') ||
  url.includes('/verticals/hotplates/hp550-s') || url.includes('/verticals/life-sciences-page/life-sciences/li-cor/odyssey-xf')
|| url.includes('/not-found') || url.includes('/search')  || url.includes('/verticals/life-sciences-page/life-sciences/precision/x-rad320') ){
        setTimeout(() => {
          this.renderer.setStyle(document.body, 'background-image', 'url("/images/vertical/product-page-bg.jpeg")');
          this.renderer.setStyle(document.body, 'background-size', 'cover');
          this.renderer.setStyle(document.body, 'background-repeat', 'no-repeat');
          this.renderer.setStyle(document.body, 'background-position', 'center');
          this.renderer.setStyle(document.body, 'background-attachment', 'fixed');
          this.renderer.setStyle(document.body, 'background-color', 'transparent');
        });
      }
      else if (showImageRoutes.includes(url)) {
        setTimeout(() => {
          this.renderer.setStyle(document.body, 'background-image', 'url("/images/vertical/general-lab-instruments-banner.png")');
          this.renderer.setStyle(document.body, 'background-size', 'cover');
          this.renderer.setStyle(document.body, 'background-repeat', 'no-repeat');
          this.renderer.setStyle(document.body, 'background-position', 'center');
          this.renderer.setStyle(document.body, 'background-attachment', 'fixed');
          this.renderer.setStyle(document.body, 'background-color', 'transparent');
        });
      }
      else if( url.includes('/company-detail/macherey-nagel')){
         setTimeout(() => {
          this.renderer.setStyle(document.body, 'background-image', 'url("/images/columns-consumables/macherey-nagel-bg.jpeg")');
          this.renderer.setStyle(document.body, 'background-size', 'cover');
          this.renderer.setStyle(document.body, 'background-repeat', 'no-repeat');
          this.renderer.setStyle(document.body, 'background-position', 'center');
          this.renderer.setStyle(document.body, 'background-attachment', 'fixed');
          this.renderer.setStyle(document.body, 'background-color', 'transparent');
        });
      }
      else {
                 this.renderer.setStyle(document.body, 'background-image', 'url("/images/vertical/general-lab-instruments-banner.png")');
        //  this.renderer.setStyle(document.body, 'background-image', 'url("/images/vertical/vertical-bg-1.jpeg")');
          this.renderer.setStyle(document.body, 'background-size', 'cover');
          this.renderer.setStyle(document.body, 'background-repeat', 'no-repeat');
          this.renderer.setStyle(document.body, 'background-position', 'center');
          this.renderer.setStyle(document.body, 'background-attachment', 'fixed');
          this.renderer.setStyle(document.body, 'background-color', 'transparent');
      }
    }
  });
}

}
