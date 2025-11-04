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
      img: '/images/about-us/Logos/apsc-logo.png',
      description:
        'Experts in polymer characterization and calibration standards.',
    },
    {
      img: '/images/about-us/Logos/boditech.jpg',
      description:
        'Pioneers in in-vitro diagnostic solutions with global reach.',
    },
    {
      img: '/images/about-us/Logos/cytek.png',
      description:
        'Revolutionizing flow cytometry with full-spectrum technology.',
    },
    {
      img: '/images/about-us/Logos/diatron.png',
      description:
        'Global manufacturer of hematology and clinical chemistry analyzers.',
    },
    {
      img: '/images/about-us/Logos/dlab.png',
      description:
        'Laboratory equipment designed for reliability and performance.',
    },
    {
      img: '/images/about-us/Logos/heraeus.jpg',
      description: 'Trusted name in in-vitro diagnostic and lab devices.',
    },
    {
      img: '/images/about-us/Logos/lgc.png',
      description:
        'Specialized products supporting assisted reproductive technologies.',
    },
    {
      img: '/images/about-us/Logos/licor.png',
      description: 'Leading provider of HPLC supplies for life sciences.',
    },
    {
      img: '/images/about-us/Logos/macherey-nagel.jpg',
      description:
        'Innovative chemical solutions for scientific and medical research.',
    },
    {
      img: '/images/about-us/Logos/medica.png',
      description: 'Specialists in advanced X-ray irradiation equipment.',
    },
    {
      img: '/images/about-us/Logos/origio.png',
      description:
        'High-end inspection product solutions for diverse industries.',
    },
    {
      img: '/images/about-us/Logos/polylc-logo.png',
      description: 'Delivering trusted scientific and analytical solutions.',
    },
    {
      img: '/images/about-us/Logos/polyscience-logo.png',
      description: 'Renowned chromatography column manufacturer from Japan.',
    },
    {
      img: '/images/about-us/Logos/precision.png',
      description: 'Renowned chromatography column manufacturer from Japan.',
    },
    {
      img: '/images/about-us/Logos/prokan.png',
      description: 'Renowned chromatography column manufacturer from Japan.',
    },
    {
      img: '/images/about-us/Logos/scas-logo.png',
      description: 'Renowned chromatography column manufacturer from Japan.',
    },
    {
      img: '/images/about-us/Logos/sepax.jpg',
      description: 'Renowned chromatography column manufacturer from Japan.',
    },
    {
      img: '/images/about-us/Logos/shodex.jpg',
      description: 'Renowned chromatography column manufacturer from Japan.',
    },
    {
      img: '/images/about-us/Logos/thermofisher.png',
      description: 'Renowned chromatography column manufacturer from Japan.',
    },
    {
      img: '/images/about-us/Logos/uct-logo.png',
      description: 'Renowned chromatography column manufacturer from Japan.',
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
