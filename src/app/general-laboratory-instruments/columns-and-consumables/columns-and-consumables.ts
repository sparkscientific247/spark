import { Component, AfterViewInit } from '@angular/core';
import Aos from 'aos';

@Component({
  selector: 'app-columns-and-consumables',
  standalone: false,
  templateUrl: './columns-and-consumables.html',
  styleUrl: './columns-and-consumables.scss'
})
export class ColumnsAndConsumables implements AfterViewInit{
companies = [
  {
    logo: '/images/columns-consumables/C&C/shodex.jpg',
    name: 'Shodex',
    slug: 'shodex',
    desc: 'Manufacturer of high-quality HPLC columns and chromatography products.',
    categories: ['hplc', 'ion-chromatography', 'sec-gpc']
  },
  {
    logo: '/images/columns-consumables/C&C/macherey-nagel.jpg',
    name: 'macharey-nagel',
    slug: 'macherey-nagel',
    desc: 'Global supplier of chromatography, filtration, and laboratory consumables.',
    categories: ['hplc', 'spe', 'tlc', 'gc-columns', 'flash', 'hplc-accessories', 'gc-accessories']
  },
  {
    logo: '/images/columns-consumables/C&C/lgc.png',
    name: 'LGC',
    slug: 'lgc',
    desc: 'Leading international provider of measurement and analytical science solutions.',
    categories: []
  },
  {
    logo: '/images/columns-consumables/C&C/vds-optilab-logo.png',
    name: 'VDS Optilab',
    slug: 'vds-optilab',
    desc: 'Specializes in chromatography technology and separation science.',
    categories: ['hplc']
  },
    {
    logo: '/images/columns-consumables/C&C/advion-interchim.png',
    name: 'Advion Interchim',
    slug: 'advion-interchim',
    desc: 'Flash chromatography solutions',
    categories: ['hplc', 'flash']
  },
  {
    logo: '/images/columns-consumables/C&C/sepax.jpg',
    name: 'Sepax Technologies',
    slug: '',
    desc: 'Expert in developing advanced chromatography columns and resins.',
    categories: ['hplc', 'sec-gpc']
  },
  {
    logo: '/images/columns-consumables/C&C/uct-logo.png',
    name: 'UCT',
    slug: 'uct',
    desc: 'Provides innovative sample preparation and solid-phase extraction products.',
    categories: ['hplc', 'spe', 'gc-accessories']
  },
  {
    logo: '/images/columns-consumables/C&C/thermofisher.png',
    name: 'Thermo Fisher Scientific',
    slug: 'thermofisher',
    desc: 'World leader in serving science with instruments, reagents, and services.',
    categories: ['hplc-accessories', 'gc-accessories']
  },
  {
    logo: '/images/columns-consumables/C&C/polyscience-logo.png',
    name: 'Polysciences',
    slug: 'polysciences',
    desc: 'Supplier of specialty chemicals for research, diagnostics, and industry.',
    categories: ['hplc', 'ion-chromatography', 'sec-gpc']
  },
  {
    logo: '/images/columns-consumables/C&C/polylc-logo.png',
    name: 'PolyLC',
    slug: 'polyLC',
    desc: 'HPLC supplies and columns for life sciences research applications.',
    categories: ['hplc', 'spe', 'sec-gpc']
  },
  {
    logo: '/images/columns-consumables/C&C/scas-logo.png',
    name: 'SCAS',
    slug: 'scas',
    desc: 'Provider of chromatography and analytical laboratory solutions.',
    categories: ['hplc']
  },
  {
    logo: '/images/columns-consumables/C&C/biocomma.png',
    name: 'Biocomma',
    slug: 'biocomma',
    desc: 'Chromatography and SPE solutions',
    categories: ['hplc', 'spe', 'gc-columns']
  },
  {
    logo: '/images/columns-consumables/C&C/Nanochrom.webp',
    name: 'Nano Chrom',
    slug: 'nano-chrom',
    desc: 'Advanced chromatography solutions',
    categories: ['hplc', 'spe', 'gc-columns', 'sec-gpc']
  },
  {
    logo: '/images/columns-consumables/C&C/sielc.webp',
    name: 'Sielc Technologies',
    slug: 'sielc',
    desc: 'Innovative HPLC technologies',
    categories: ['hplc', 'hplc-accessories']
  },
  {
    logo: '/images/columns-consumables/C&C/shinva-chemical-Industries.webp',
    name: 'Shinwa Chemicals',
    slug: 'shinwa',
    desc: 'GC and HPLC technologies',
    categories: ['hplc', 'gc-columns']
  },

];


selectedCategory = 'all'; // default is "All Categories"

filterCompanies(category: string) {
  this.selectedCategory = category;
}

get filteredCompanies() {
  if (this.selectedCategory === 'all') {
    return this.companies; // show all companies
  }
  return this.companies.filter(c =>
    c.categories.includes(this.selectedCategory)
  );
}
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
  return '/columns-and-consumables/' + company.slug;
}

}
