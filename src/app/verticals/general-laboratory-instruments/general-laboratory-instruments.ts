import { Component, ElementRef, ViewChild } from '@angular/core';
import Aos from 'aos';

@Component({
  selector: 'app-general-laboratory-instruments',
  standalone: false,
  templateUrl: './general-laboratory-instruments.html',
  styleUrl: './general-laboratory-instruments.scss'
})
export class GeneralLaboratoryInstruments {

    @ViewChild('ourShopSection') ourShopSection!: ElementRef;


 activeCategory = 'all-categories';
  verticals = [
    {
      name: 'hotplate-magnetic-stirrers',
      display: 'Hotplate & Magnetic Stirrers',
      icon: 'hotplate-magnetic-stirrers.svg',
      subcategories: [
        'Magnetic Hotplate Stirrer',
        'Hotplates',
        'Multi-Channel Stirrers',
        'Magnetic Stirrers (Non-Heating)',
      ],
      info: {
        instruments: '500+',
        categories: '50+',
        support: '24/7',
      },
    },
    {
      name: 'overhead-stirrers',
      display: 'Overhead Stirrers',
      icon: 'overhead-stirrers.svg',
      subcategories: ['Overhead Stirrers (20L, 40L, 70L)', 'Homogenizers'],
      info: {
        instruments: '700+',
        categories: '50+',
        support: '24',
      },
    },
    {
      name: 'rotary-evaporators',
      display: 'Rotary Evaporators',
      icon: 'rotary-evaporators.svg',
      subcategories: [
        'Industrial Rotary Evaporator',
        'Standard Lab Models',
        'Chillers',
      ],
      info: {
        instruments: '500+',
        categories: '50+',
        support: '24/7',
      },
    },
    {
      name: 'centrifuges',
      display: 'Centrifuges',
      icon: 'centrifuges.svg',
      subcategories: ['High-Speed Centrifuges', 'Clinical Centrifuges'],
      info: {
        instruments: '500+',
        categories: '50+',
        support: '24/7',
      },
    },
    {
      name: 'thermal-control',
      display: 'Thermal Control',
      icon: 'thermal-control.svg',
      subcategories: ['Digital Dry Baths'],
      info: {
        instruments: '500+',
        categories: '50+',
        support: '24/7',
      },
    },
    {
      name: 'shakers',
      display: 'Shakers',
      icon: 'shakers.svg',
      subcategories: [
        '3D-Shakers',
        'Linear Shakers',
        'Orbital Shakers',
        'Rocking Shakers',
        'Deck Rocking Shakers',
      ],
        info: {
        instruments: '500+',
        categories: '50+',
        support: '24/7',
      },
    },
    {
      name: 'mixers-rotators',
      display: 'Mixers & Rotators',
      icon: 'mixers-rotators.svg',
      subcategories: [
        'Microplate Mixer',
        'Vortex Mixers',
        'Tube Rotators',
        'Tube Rollers',
      ],
        info: {
        instruments: '500+',
        categories: '50+',
        support: '24/7',
      },
    },
    {
      name: 'thermal-cyclers-rt-pcr',
      display: 'Thermal Cyclers & RT-PCR',
      icon: 'thermal-cyclers-rt-pcr.svg',
      subcategories: ['Thermal Cyclers'],
        info: {
        instruments: '500+',
        categories: '50+',
        support: '24/7',
      },
    },
    {
      name: 'spectrophotometer-gelsmart',
      display: 'Spectrophotometer & GelSmart',
      icon: 'spectrophotometer-gelsmart.svg',
      subcategories: ['Spectrophotometer', 'GelSmart'],
        info: {
        instruments: '500+',
        categories: '50+',
        support: '24/7',
      },
    },
    {
      name: 'liquid-handling',
      display: 'Liquid Handling',
      icon: 'liquid-handling.svg',
      subcategories: [
        'Mechanical Pipettes',
        'Electronic Pipettes',
        'Pipette Fillers',
        'Pipette Controller',
        'Stepper',
        'Bottle Top Dispensers',
        'Vacuum Aspiration System',
      ],
        info: {
        instruments: '500+',
        categories: '50+',
        support: '24/7',
      },
    },
  ];

  setActiveCategory(name: string) {
    this.activeCategory = name;
    // Scroll to the our-shop section
    setTimeout(() => {
      this.ourShopSection?.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }
  isActive(name: string): boolean {
    return this.activeCategory === name;
  }
  // heading
  getActiveCategoryDisplay(): string {
    if (this.activeCategory === 'all-categories') {
      return 'General Laboratory Instruments';
    }

    const selected = this.verticals.find((v) => v.name === this.activeCategory);
    return selected ? selected.display : 'General Laboratory Instruments';
  }

  getActiveCategoryInfo() {
    return this.verticals.find((v) => v.name === this.activeCategory)?.info;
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
      Aos.refresh(); // Ensure AOS recalculates positions after view loads
    }, 100);
  }
}

