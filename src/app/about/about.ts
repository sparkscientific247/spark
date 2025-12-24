import { AfterViewInit, Component, OnInit } from '@angular/core';
import Aos from 'aos';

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
  },
  {
   img: '/images/about-us/brands/Licor bio.webp',
    title: 'LI-COR Biosciences',
    description: 'See biology with unmatched clarity',
  },
  {
   img: '/images/about-us/brands/Precision.webp',
    title: 'Precision X-Ray Irradiation',
    description: 'Precision irradiation for breakthrough research',
  },
  {
   img: '/images/about-us/brands/Milabs.webp',
    title: 'MILabs',
    description: 'Visualizing life at molecular scale',
  },
  {
   img: '/images/about-us/brands/Biotech.webp',
    title: 'Boditech',
    description: 'Fast diagnostics for confident decisions',
  },
  {
   img: '/images/about-us/brands/Lambert.webp',
    title: 'Lambert Instruments',
    description: 'Capture light where others can’t',
  },
  {
   img: '/images/about-us/brands/RWD.webp',
    title: 'RWD Life Science',
    description: 'Advancing neuroscience through innovative tools',
  },
  {
   img: '/images/about-us/brands/HUAYON.jpg',
    title: 'Huayon',
    description: 'Precision tools built for accuracy',
  },
  {
   img: '/images/about-us/brands/Service bio.webp',
    title: 'Servicebio',
    description: 'Research services accelerating scientific discovery',
  },
  {
   img: '/images/about-us/brands/Zybio.webp',
    title: 'Zybio',
    description: 'Automation redefining diagnostic laboratory workflows',
  },
  {
   img: '/images/about-us/brands/RAYto.png',
    title: 'Rayto',
    description: 'Reliable diagnostics for everyday laboratories',
  },
  {
   img: '/images/about-us/brands/shodex.webp',
    title: 'Shodex',
    description: 'Separation science you can trust',
  },
  {
   img: '/images/about-us/brands/MN.webp',
    title: 'Macherey-Nagel',
    description: 'Trusted consumables for analytical success',
  },
  {
   img: '/images/about-us/brands/Advion Interchim Scientific.png',
    title: 'Advion Interchim Scientific',
    description: 'Smarter solutions for complex separations',
  },
  {
   img: '/images/about-us/brands/VDS logo.png',
    title: 'VDS Optilab',
    description: 'Precision optics for analytical excellence',
  },
  {
   img: '/images/about-us/brands/scas.webp',
    title: 'SCAS',
    description: 'Expertise delivering deep chemical insights',
  },
  {
   img: '/images/about-us/brands/Nano micro.webp',
    title: 'NanoMicro',
    description: 'Precision media driving superior separations',
  },
  {
   img: '/images/about-us/brands/biocomma.png',
    title: 'Biocomma',
    description: 'Clean samples start better science',
  },
  {
   img: '/images/about-us/brands/Sepax.webp',
    title: 'Sepax Technologies',
    description: 'Purification solutions for biopharma success',
  },
  {
   img: '/images/about-us/brands/Polylc.webp',
    title: 'PolyLC Inc.',
    description: 'Solving the toughest separations',
  },
  {
   img: '/images/about-us/Logos/polyscience-logo.png',
    title: 'Polysciences',
    description: 'Specialty materials enabling advanced research',
  },
  {
   img: '/images/about-us/brands/Nanochrom.webp',
    title: 'NanoChrom',
    description: 'Separation performance without compromise',
  },
  {
   img: '/images/about-us/brands/Thermo Fisher.webp',
    title: 'Thermo Fisher Scientific',
    description: 'Enabling science, improving lives',
  },
  {
   img: '/images/about-us/brands/shinva chemical Industries.webp',
    title: 'Shinwa Chemical Industries',
    description: 'Consistent columns for confident analysis',
  },
  {
   img: '/images/about-us/brands/Sielc.webp',
    title: 'SIELC Technologies',
    description: 'Innovation for unconventional separations',
  },
  {
   img: '/images/about-us/brands/UCT.webp',
    title: 'UCT',
    description: 'Precision consumables for accurate analysis',
  },
];


  onMouseEnter(index: number): void {
    this.hoveredIndex = index;
  }

  onMouseLeave(): void {
    this.hoveredIndex = null;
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
           Aos.refresh(); // Ensure AOS recalculates positions after view loads
         }, 100);
       }
}
