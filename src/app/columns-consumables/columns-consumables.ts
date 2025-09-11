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
      desc: 'Manufacturer of high-quality HPLC columns and chromatography products.',
    },
    {
      logo: '/images/columns-consumables/C&C/macherey-nagel.jpg',
      name: 'Macherey-Nagel',
      slug: 'macherey-nagel',
      desc: 'Global supplier of chromatography, filtration, and laboratory consumables.',
    },
    {
      logo: '/images/columns-consumables/C&C/lgc.png',
      name: 'LGC',
      slug: 'lgc',
      desc: 'Leading international provider of measurement and analytical science solutions.',
    },
    {
      logo: '/images/columns-consumables/C&C/vds-optilab-logo.png',
      name: 'VDS Optilab',
      slug: 'vds-optilab',
      desc: 'Specializes in chromatography technology and separation science.',
    },
    {
      logo: '/images/columns-consumables/C&C/sepax.jpg',
      name: 'Sepax Technologies',
      slug: '',
      desc: 'Expert in developing advanced chromatography columns and resins.',
    },
    {
      logo: '/images/columns-consumables/C&C/uct-logo.png',
      name: 'UCT',
      slug: 'uct',
      desc: 'Provides innovative sample preparation and solid-phase extraction products.',
    },
    {
      logo: '/images/columns-consumables/C&C/heraeus.jpg',
      name: 'Heraeus',
      slug: 'heraeus',
      desc: 'Technology group offering solutions in precious metals, materials, and technologies.',
    },
    {
      logo: '/images/columns-consumables/C&C/thermofisher.png',
      name: 'Thermo Fisher Scientific',
      slug: 'thermofisher',
      desc: 'World leader in serving science with instruments, reagents, and services.',
    },
    {
      logo: '/images/columns-consumables/C&C/polyscience-logo.png',
      name: 'Polysciences',
      slug: 'polysciences',
      desc: 'Supplier of specialty chemicals for research, diagnostics, and industry.',
    },
    {
      logo: '/images/columns-consumables/C&C/polylc-logo.png',
      name: 'PolyLC',
      slug: 'polyLC',
      desc: 'HPLC supplies and columns for life sciences research applications.',
    },
    {
      logo: '/images/columns-consumables/C&C/apsc-logo.png',
      name: 'American Polymer Standards',
      slug: 'american-polymer-standards',
      desc: 'Specializes in polymer characterization and calibration standards.',
    },
    {
      logo: '/images/columns-consumables/C&C/scas-logo.png',
      name: 'SCAS',
      slug: 'scas',
      desc: 'Provider of chromatography and analytical laboratory solutions.',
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
