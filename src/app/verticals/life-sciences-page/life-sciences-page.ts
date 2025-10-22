import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import Aos from 'aos';

@Component({
  selector: 'app-life-sciences-page',
  standalone: false,
  templateUrl: './life-sciences-page.html',
  styleUrl: './life-sciences-page.scss',
})
export class LifeSciencesPage {
  constructor(public router: Router) {}

 brands = [
  {
    title: 'LI-COR Bio',
    image: '/images/vertical/brand-logos/multirad-225.png',
    description: 'Innovators in life science imaging and biosciences, known for precise protein and nucleic acid analysis systems.'
  },
  {
    title: 'Precision X-Ray',
    image: '/images/vertical/brand-logos/Precision-Logo-Dark.svg',
    description: 'Leaders in preclinical X-ray and irradiation systems for advanced research and radiation studies.'
  },
  {
    title: 'MI Labs',
    image: '/images/vertical/brand-logos/MI-LABS.png',
    description: 'Pioneers in multi-modality imaging solutions for molecular imaging and preclinical research.'
  },
  {
    title: 'Lambert Instruments',
    image: '/images/vertical/brand-logos/LAMBERT.png',
    description: 'Specialists in fluorescence lifetime imaging and high-speed imaging technologies.'
  },
  {
    title: 'RWD Life Science',
    image: '/images/vertical/brand-logos/RWD.png',
    description: 'Comprehensive provider of laboratory and animal research equipment with global recognition.'
  },
  {
    title: 'Huayon Biotech',
    image: '/images/vertical/brand-logos/HUAYON-BIOTECH.png',
    description: 'Dedicated to developing advanced biomedical instruments for molecular diagnostics and life science research.'
  },
  {
    title: 'ServiceBio',
    image: '/images/vertical/brand-logos/SERVICE BIO.png',
    description: 'Trusted manufacturer of laboratory instruments and consumables for histology, molecular biology, and imaging.'
  },
  {
    title: 'Zybio',
    image: '/images/vertical/brand-logos/ZYBIO.png',
    description: 'Developer of cutting-edge in-vitro diagnostic solutions for clinical and molecular testing.'
  },
  {
    title: 'Rayto',
    image: '/images/vertical/brand-logos/RAY-TO.png',
    description: 'Provider of reliable clinical diagnostic analyzers and laboratory automation systems.'
  },
  {
    title: 'Boditech Med',
    image: '/images/vertical/brand-logos/BODITECH.png',
    description: 'Global leader in point-of-care diagnostic devices for rapid and accurate clinical testing.'
  }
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
              window.scrollTo({ top: 0, behavior: 'smooth' }); //  Scrolls to top

        Aos.refresh(); // Ensure AOS recalculates positions after view loads
      }, 100);
    }
  navigateWithReload() {
    window.location.href = '/#/verticals/life-sciences-page/life-sciences';
  }
}
