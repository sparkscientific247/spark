import { AfterViewInit, Component, OnInit } from '@angular/core';
import Aos from 'aos';

@Component({
  selector: 'app-about',
  standalone: false,
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About implements OnInit, AfterViewInit {

    hoveredIndex: number | null = null;

  partners = [
    {
      img: '/images/home-page/brand-logos/apsc-logo.png',
      description: 'Experts in polymer characterization and calibration standards.'
    },
    {
      img: '/images/home-page/brand-logos/boditech.jpg',
      description: 'Pioneers in in-vitro diagnostic solutions with global reach.'
    },
    {
      img: '/images/home-page/brand-logos/cytek.png',
      description: 'Revolutionizing flow cytometry with full-spectrum technology.'
    },
    {
      img: '/images/home-page/brand-logos/diatron.png',
      description: 'Global manufacturer of hematology and clinical chemistry analyzers.'
    },
    {
      img: '/images/home-page/brand-logos/dlab.png',
      description: 'Laboratory equipment designed for reliability and performance.'
    },
    {
      img: '/images/home-page/brand-logos/medica.png',
      description: 'Trusted name in in-vitro diagnostic and lab devices.'
    },
    {
      img: '/images/home-page/brand-logos/origio.png',
      description: 'Specialized products supporting assisted reproductive technologies.'
    },
    {
      img: '/images/home-page/brand-logos/polylc-logo.png',
      description: 'Leading provider of HPLC supplies for life sciences.'
    },
    {
      img: '/images/home-page/brand-logos/polyscience-logo.png',
      description: 'Innovative chemical solutions for scientific and medical research.'
    },
    {
      img: '/images/home-page/brand-logos/precision.png',
      description: 'Specialists in advanced X-ray irradiation equipment.'
    },
    {
      img: '/images/home-page/brand-logos/prokan.png',
      description: 'High-end inspection product solutions for diverse industries.'
    },
    {
      img: '/images/home-page/brand-logos/scas-logo.png',
      description: 'Delivering trusted scientific and analytical solutions.'
    },
    {
      img: '/images/home-page/brand-logos/shodex.jpg',
      description: 'Renowned chromatography column manufacturer from Japan.'
    }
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
      easing: 'ease-out-cubic'
    });
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      Aos.refresh(); // Ensure AOS recalculates positions after view loads
    }, 100);
  }
}
