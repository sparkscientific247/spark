import { Component, AfterViewInit } from '@angular/core';
import Aos from 'aos';

@Component({
  selector: 'app-columns-consumables',
  standalone: false,
  templateUrl: './columns-consumables.html',
  styleUrl: './columns-consumables.scss',
})
export class ColumnsConsumables implements AfterViewInit {
  companies = [
    {
      logo: '/images/columns-consumables/C&C/shodex.jpg',
      name: 'Shodex',
      slug: 'shodex',
      desc: 'Polymer-based HPLC and SEC chromatography columns solutions',
    },
    {
      logo: '/images/columns-consumables/C&C/macherey-nagel.jpg',
      name: 'Macherey-Nagel',
      slug: 'macherey-nagel',
      desc: ' High-precision HPLC columns and sample preparation solutions ',
    },
    {
      logo: '/images/columns-consumables/C&C/lgc.png',
      name: 'LGC',
      slug: 'lgc',
     desc: ' ',
    },
    {
      logo: '/images/columns-consumables/C&C/vds-optilab-logo.png',
      name: 'VDS Optilab',
      slug: 'vds-optilab',
    desc: 'Advanced VDSpher HPLC and UHPLC columns solutions ',
    },
    {
      logo: '/images/columns-consumables/C&C/sepax.jpg',
      name: 'Sepax Technologies',
      slug: '',
       desc: ' ',
    },
    {
      logo: '/images/columns-consumables/C&C/uct-logo.png',
      name: 'UCT',
      slug: 'uct',
      desc: ' ',
    },
    {
      logo: '/images/columns-consumables/C&C/heraeus.jpg',
      name: 'Heraeus',
      slug: 'heraeus',
      desc: ' ',
    },
    {
      logo: '/images/columns-consumables/C&C/thermofisher.png',
      name: 'Thermo Fisher Scientific',
      slug: 'thermofisher',
       desc: ' ',
    },
    {
      logo: '/images/columns-consumables/C&C/polyscience-logo.png',
      name: 'Polysciences',
      slug: 'polysciences',
        desc: ' ',
    },
    {
      logo: '/images/columns-consumables/C&C/polylc-logo.png',
      name: 'PolyLC',
      slug: 'polyLC',
      desc: ' ',
    },
    {
      logo: '/images/columns-consumables/C&C/apsc-logo.png',
      name: 'American Polymer Standards',
      slug: 'american-polymer-standards',
        desc: ' ',
    },
    {
      logo: '/images/columns-consumables/C&C/scas-logo.png',
      name: 'SCAS',
      slug: 'scas',
      desc: ' ',
    },
  ];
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
      Aos.refresh(); // Recalculate AOS after view init
    }, 100);
  }
 getCompanyLink(company: any): string {
  return '/columns-consumables/' + company.slug;
}

}
