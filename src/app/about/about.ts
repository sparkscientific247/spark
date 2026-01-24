import { AfterViewInit, Component, OnInit } from '@angular/core';
import Aos from 'aos';
import { Router } from '@angular/router';
import { Seo } from '../services/seo';
@Component({
  selector: 'app-about',
  standalone: false,
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About implements OnInit, AfterViewInit {
  hoveredIndex: number | null = null;

  partners = [
 {
    img: '/images/about-us/brands/DLAB.webp',
    title: 'DLAB',
    description: 'Smart instruments powering modern laboratories',
    link: '/general-lab-instruments',
  },
  {
    img: '/images/about-us/brands/Licor bio.webp',
    title: 'LI-COR Biosciences',
    description: 'See biology with unmatched clarity',
    link: '/instruments',
  },
  {
    img: '/images/about-us/brands/Precision.webp',
    title: 'Precision X-Ray Irradiation',
    description: 'Precision irradiation for breakthrough research',
    link: '/instruments',
  },
  {
    img: '/images/about-us/L_milabs.webp',
    title: 'MILabs',
    description: 'Visualizing life at molecular scale',
    link: '/instruments',
  },
  {
    img: '/images/about-us/brands/Biotech.webp',
    title: 'Boditech',
    description: 'Fast diagnostics for confident decisions',
    link: '/instruments',
  },
  {
    img: '/images/about-us/brands/Lambert.webp',
    title: 'Lambert Instruments',
    description: 'Capture light where others can’t',
    link: '/instruments',
  },
  {
    img: '/images/about-us/brands/RWD.webp',
    title: 'RWD Life Science',
    description: 'Advancing neuroscience through innovative tools',
    link: '/instruments',
  },
  {
    img: '/images/about-us/brands/HUAYON.jpg',
    title: 'Huayon',
    description: 'Precision tools built for accuracy',
    link: '/instruments',
  },
  {
    img: '/images/about-us/brands/Service bio.webp',
    title: 'Servicebio',
    description: 'Research services accelerating scientific discovery',
    link: '/instruments',
  },
  {
    img: '/images/about-us/brands/Zybio.webp',
    title: 'Zybio',
    description: 'Automation redefining diagnostic laboratory workflows',
    link: '/instruments',
  },
  {
    img: '/images/about-us/brands/RAYto.png',
    title: 'Rayto',
    description: 'Reliable diagnostics for everyday laboratories',
    link: '/instruments',
  },
    {
      img: '/images/about-us/brands/shodex.webp',
      title: 'Shodex',
      description: 'Separation science you can trust',
      link: '/columns-and-consumables/shodex-standards',
    },
    {
      img: '/images/about-us/brands/MN.webp',
      title: 'Macherey-Nagel',
      description: 'Trusted consumables for analytical success',
      link: '/columns-and-consumables/macharey-nagel',
    },
    {
      img: '/images/about-us/brands/Advion Interchim Scientific.png',
      title: 'Advion Interchim Scientific',
      description: 'Smarter solutions for complex separations',
      link: '/columns-and-consumables/advin-interchim',
    },
    {
      img: '/images/about-us/brands/VDS logo.png',
      title: 'VDS Optilab',
      description: 'Precision optics for analytical excellence',
      link: '/columns-and-consumables/vds-optilab',
    },
    {
      img: '/images/about-us/brands/scas.webp',
      title: 'SCAS',
      description: 'Expertise delivering deep chemical insights',
      link: '/columns-and-consumables/sumi-chiral',
    },
    {
      img: '/images/about-us/brands/Nano micro.webp',
      title: 'NanoMicro',
      description: 'Precision media driving superior separations',
      link: '/columns-and-consumables/nano-micro',
    },
    {
      img: '/images/about-us/brands/biocomma.png',
      title: 'Biocomma',
      description: 'Clean samples start better science',
      link: '/columns-and-consumables/biocomma',
    },
    {
      img: '/images/about-us/brands/Sepax.webp',
      title: 'Sepax Technologies',
      description: 'Purification solutions for biopharma success',
      link: '/columns-and-consumables/sepex-technologies',
    },
    {
      img: '/images/about-us/brands/Polylc.webp',
      title: 'PolyLC Inc.',
      description: 'Solving the toughest separations',
      link: '/columns-and-consumables/poly-lc',
    },
    {
      img: '/images/about-us/Logos/polyscience-logo.png',
      title: 'Polysciences',
      description: 'Specialty materials enabling advanced research',
      link: '/columns-and-consumables/poly-sciences',
    },
    {
      img: '/images/about-us/brands/Nanochrom.webp',
      title: 'NanoChrom',
      description: 'Separation performance without compromise',
      link: '/columns-and-consumables/nanochrom',
    },
    {
      img: '/images/about-us/brands/Thermo Fisher.webp',
      title: 'Thermo Fisher Scientific',
      description: 'Enabling science, improving lives',
      link: '/columns-and-consumables/thermo-fisher-scientific',
    },
    {
      img: '/images/about-us/brands/shinva chemical Industries.webp',
      title: 'Shinwa Chemical Industries',
      description: 'Consistent columns for confident analysis',
      link: '/columns-and-consumables/shinwa-chemical-industries',
    },
    {
      img: '/images/about-us/brands/Sielc.webp',
      title: 'SIELC Technologies',
      description: 'Innovation for unconventional separations',
      link: '/columns-and-consumables/sielc-technologies',
    },
    {
      img: '/images/about-us/brands/UCT.webp',
      title: 'UCT',
      description: 'Precision consumables for accurate analysis',
      link: '/columns-and-consumables/uct',
    },
  ];
 constructor(
    private router: Router,
    private seoService: Seo
  ) {}

  onMouseEnter(index: number): void {
    this.hoveredIndex = index;
  }

  onMouseLeave(): void {
    this.hoveredIndex = null;
  }

  ngOnInit(): void {
        // SEO
    this.seoService.updateSeo(
      'Trusted Scientific Equipment Provider in India | Spark Scientific Pvt Ltd',
      'Learn about Spark Scientific, a Hyderabad-based supplier of laboratory equipment, chromatography consumables, life sciences tools, and diagnostic solutions backed by decades of industry expertise.',
      'Spark Scientific profile, scientific equipment company India, lab instruments supplier, chromatography consumables, diagnostics solutions',
      'https://sparksci.in/about-us'
    );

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
      Aos.refresh(); // Ensure AOS recalculates positions after view loads
    }, 100);
  }
}
