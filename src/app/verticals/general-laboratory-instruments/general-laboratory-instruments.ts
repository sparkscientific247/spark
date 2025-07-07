import { Component, ElementRef, ViewChild, ViewChildren, QueryList } from '@angular/core';
import Aos from 'aos';
import { Router } from '@angular/router'; // already imported if you have navigation

@Component({
  selector: 'app-general-laboratory-instruments',
  standalone: false,
  templateUrl: './general-laboratory-instruments.html',
  styleUrl: './general-laboratory-instruments.scss'
})
export class GeneralLaboratoryInstruments {

    constructor(private router: Router) {}

  @ViewChild('ourShopSection') ourShopSection!: ElementRef;
  @ViewChildren('categoryCard') categoryCards!: QueryList<ElementRef>;

  activeCategory = 'all-categories';

  verticals = [
    {
      name: 'hotplate-magnetic-stirrers',
      display: 'Hotplate & Magnetic Stirrers',
      icon: 'Hotplate-Magnetic-Stirrers.svg',
      subcategories: [
        'Magnetic Hotplate Stirrer',
        'Hotplates',
        'Multi-Channel Stirrers',
        'Magnetic Stirrers (Non-Heating)',
      ],
    },
    {
      name: 'overhead-stirrers',
      display: 'Overhead Stirrers',
      icon: 'Overhead-Stirrers.svg',
      subcategories: ['Overhead Stirrers (20L, 40L, 70L)', 'Homogenizers'],
    },
    {
      name: 'rotary-evaporators',
      display: 'Rotary Evaporators',
      icon: 'Rotary-Evaporators.svg',
      subcategories: [
        'Industrial Rotary Evaporator',
        'Standard Lab Models',
        'Chillers',
      ],
    },
    {
      name: 'centrifuges',
      display: 'Centrifuges',
      icon: 'Centrifuge.svg',
      subcategories: ['High-Speed Centrifuges', 'Clinical Centrifuges'],
    },
    {
      name: 'thermal-control',
      display: 'Thermal Control',
      icon: 'Thermal Control.svg',
      subcategories: ['Digital Dry Baths'],
    },
    {
      name: 'shakers',
      display: 'Shakers',
      icon: 'Shakers.svg',
      subcategories: [
        '3D-Shakers',
        'Linear Shakers',
        'Orbital Shakers',
        'Rocking Shakers',
        'Deck Rocking Shakers',
      ],
    },
    {
      name: 'mixers-rotators',
      display: 'Mixers & Rotators',
      icon: 'Mixers-Rotators.svg',
      subcategories: [
        'Microplate Mixer',
        'Vortex Mixers',
        'Tube Rotators',
        'Tube Rollers',
      ],
    },
    {
      name: 'thermal-cyclers-rt-pcr',
      display: 'Thermal Cyclers & RT-PCR',
      icon: 'Thermal-Cyclers-RT-PCR.svg',
      subcategories: ['Thermal Cyclers'],
    },
    {
      name: 'spectrophotometer-gelsmart',
      display: 'Spectrophotometer & GelSmart',
      icon: 'Spectrophotometer-GelSmart.svg',
      subcategories: ['Spectrophotometer', 'GelSmart'],
    },
    {
      name: 'liquid-handling',
      display: 'Liquid Handling',
      icon: 'Liquid-Handling.svg',
      subcategories: [
        'Mechanical Pipettes',
        'Electronic Pipettes',
        'Pipette Fillers',
        'Pipette Controller',
        'Stepper',
        'Bottle Top Dispensers',
        'Vacuum Aspiration System',
      ],
    },
  ];

  setActiveCategory(name: string) {
    this.activeCategory = name;

    setTimeout(() => {
      if (name === 'all-categories') {
        this.ourShopSection?.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        const index = this.verticals.findIndex(v => v.name === name);
        if (index !== -1 && this.categoryCards) {
          const cardElement = this.categoryCards.get(index);
          cardElement?.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }, 100);
  }

  isActive(name: string): boolean {
    return this.activeCategory === name;
  }

  getActiveCategoryDisplay(): string {
    if (this.activeCategory === 'all-categories') {
      return 'General Laboratory Instruments';
    }

    const selected = this.verticals.find((v) => v.name === this.activeCategory);
    return selected ? selected.display : 'General Laboratory Instruments';
  }

 goToSubcategory(subcategory: string) {
    // Convert the subcategory name to a URL-friendly path
    const path = subcategory.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '').replace('+', 'plus');
    this.router.navigate(['/verticals/' + path]);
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
      Aos.refresh();
    }, 100);
  }
}

