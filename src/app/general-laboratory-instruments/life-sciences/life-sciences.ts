import { Component, OnInit, AfterViewInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import Aos from 'aos';
import { Seo } from '../../services/seo';


@Component({
  selector: 'app-life-sciences',
  standalone: false,
  templateUrl: './life-sciences.html',
  styleUrl: './life-sciences.scss',
})
export class LifeSciences {
  brands = [
    {
      id: "li-cor-bio",
      title: 'LI-COR Bio',
      image: '/images/vertical/brand-logos/multirad-225.png',
      description: 'Advanced imaging solutions for life sciences'
    },
    {
      id: "precision-x-ray",
      title: 'Precision X-Ray',
      image: '/images/vertical/brand-logos/Precision-Logo-Dark.svg',
      description: 'Precision X-ray irradiation for research'
    },
    {
      id: "mi-labs",
      title: 'MI Labs',
      image: '/images/vertical/brand-logos/MI-LABS.png',
      description: 'High-resolution preclinical molecular imaging systems'
    },
    {
      id: "lambert",
      title: 'Lambert',
      image: '/images/vertical/brand-logos/LAMBERT.png',
      description: 'Ultra-sensitive bioluminescence imaging technologies'
    },
    {
      id: "rwd",
      title: 'RWD',
      image: '/images/vertical/brand-logos/RWD.png',
      description: 'Advanced tools for neuroscience research'
    },
    {
      id: "huayon-biotech",
      title: 'Huayon Biotech',
      image: '/images/vertical/brand-logos/HUAYON-BIOTECH.png',
      description: 'Reliable biotech instruments for laboratories'
    },
    {
      id: "service-bio",
      title: 'Servicebio',
      image: '/images/vertical/brand-logos/SERVICE BIO.png',
      description: 'Comprehensive histology and research services'
    },
    {
      id: "zybio",
      title: 'Zybio',
      image: '/images/vertical/brand-logos/ZYBIO.png',
      description: 'Intelligent automation for diagnostic laboratories'
    },
    {
      id: "rayto",
      title: 'Rayto',
      image: '/images/vertical/brand-logos/RAY-TO.png',
      description: 'Reliable instruments for clinical diagnostics'
    },
    {
      id: "boditech-med",
      title: 'Boditech Med',
      image: '/images/vertical/brand-logos/BODITECH.png',
      description: 'Rapid diagnostics for timely decisions'
    }
  ];

  activeBrand: string = '';
  selectedBrand: string = '';

  selectBrand(brandTitle: string) {
    this.selectedBrand = brandTitle;
  }
  // constructor(public router: Router, private route: ActivatedRoute) {}

  constructor(
    public router: Router,
    private route: ActivatedRoute,
    private seoService: Seo
  ) { }


  // ================= INIT =================

  ngOnInit(): void {
    this.seoService.updateSeo(
      'Life Sciences Research Tools & Imaging Systems – Spark Scientific Pvt Ltd',
      'Advanced life sciences solutions including imaging systems, blot scanners, x-ray irradiators and other research tools designed for protein research and pre-clinical labs.',
      'life sciences equipment, lab imaging systems, blot scanners, x-ray irradiators, research tools, Spark Scientific',
      'https://sparksci.in/life-sciences'
    );
    // Initialize AOS animations
    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic',
    });

    // Auto-open brand from query params
    // this.route.queryParams.subscribe((params) => {
    //   console.log('Query params:', params); // Debug log for query params
    //   if (params['brand']) {
    //     this.activeBrand = params['brand'];
    //   }
    // });
  }

  toggleBrand(brand: string) {
    this.activeBrand = this.activeBrand === brand ? '' : brand;
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      Aos.refresh();
    }, 100);
  }

  goToInstruments(brandId: string) {
    this.router.navigate(['/instruments'], {
      state: {
        selectedBrand: brandId
      },
    });
  }

}
