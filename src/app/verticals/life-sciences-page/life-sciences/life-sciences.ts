import { Component, HostListener, OnInit, AfterViewInit } from '@angular/core';
import Aos from 'aos';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
@Component({
  selector: 'app-life-sciences',
  standalone: false,
  templateUrl: './life-sciences.html',
  styleUrl: './life-sciences.scss',
})
export class LifeSciences implements OnInit, AfterViewInit {
  products = [
    {
      brand: 'LI-COR',

      items: [
        {
          id: 'OdysseyXF',
          name: 'Odyssey XF',
          image:
            'images/Life-Sciences-PRECISION/Life Sciences Licor/Odyssey-xf-2.png',
          description: 'Advanced imaging system for western blots.',
           link:'odyssey-xf',
        },
        {
          id: 'OdysseyDLx',
          name: 'Odyssey DLx',
          image:
            'images/Life-Sciences-PRECISION/Life Sciences Licor/Odyssey-dlx-imaging-system.png',
          description: 'Enhanced performance in protein analysis.',
        },
        {
          id: 'CDiGitBlotScanner',
          name: 'C-DiGit Blot Scanner',
          image:
            'images/Life-Sciences-PRECISION/Life Sciences Licor/c-digit.png',
          description: 'Compact digital imaging system.',
        },
        {
          id: 'DDiGitGelScanner',
          name: 'D-DiGit® Gel Scanner',
          image:
            'images/Life-Sciences-PRECISION/Life Sciences Licor/d-digit.png',
          description: 'High-resolution digital blot imaging.',
        },
        {
          id: 'OdysseyM',
          name: 'Odyssey M Imaging System',
          image:
            'images/Life-Sciences-PRECISION/Life Sciences Licor/odyssey-m.png',
          description: 'Versatile and fast imaging system.',
        },
        {
          id: 'PearlTrilogy',
          name: 'Pearl Trilogy',
          image:
            'images/Life-Sciences-PRECISION/Life Sciences Licor/pearl-trilogy.png',
          description: 'Near-infrared optical imaging platform.',
        },
        {
          id: 'Reagents',
          name: 'Reagents',
          image:
            'images/Life-Sciences-PRECISION/Life Sciences Licor/Reagents.png',
          description: 'High-quality reagents for consistent results.',
        },
        {
          id: 'Accessories',
          name: 'Accessories',
          image: '/images/Life-Sciences-PRECISION/multirad-225.png',
          description: 'Essential accessories for lab use.',
        },
      ],
    },
    {
      brand: 'PRECISION',
      items: [
        {
          id: 'XRad320',
          name: 'X-Rad320',
          image: 'images/Life-Sciences-PRECISION/x-rad-225xl.png',
          description: 'High-dose X-ray irradiation system.',
          link: 'x-rad320',
        },
        {
          id: 'MultiRad',
          name: 'MultiRad',
          image: 'images/Life-Sciences-PRECISION/picture-13.png',
          description: 'Compact radiation delivery platform.',
        },
        {
          id: 'SmartPlus',
          name: 'SmART+',
          image: 'images/Life-Sciences-PRECISION/smart.png',
          description: 'Precision small animal radiation research.',
        },
        {
          id: 'Applications',
          name: 'Applications',
          image: 'images/Life-Sciences-PRECISION/applications.JPG',
          description: 'Explore key applications of our products.',
        },
        {
          id: 'CellRad',
          name: 'CellRad',
          image: 'images/Life-Sciences-PRECISION/cellrad.png',
          description: 'Cell irradiation system with built-in safety.',
        },
      ],
    },
  ];

  activeProduct: string | null = null;
  // expandedBrand: string | null = null;
  expandedBrand: string | null = 'LI-COR';

  constructor(private router: Router, private location: Location) {}

  ngOnInit(): void {
    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic',
    });
    const nav = this.location.getState() as { expandedBrand?: string };

    if (nav.expandedBrand) {
      this.expandedBrand = nav.expandedBrand;
    }
  }
    ngAfterViewInit(): void {
    setTimeout(() => {
      if (this.expandedBrand) {
        const rowId = this.expandedBrand + '-row';
        const rowEl = document.getElementById(rowId);
        if (rowEl) {
          const yOffset = -80; // offset for header
          const y = rowEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
      Aos.refresh();
    }, 200); // delay to allow DOM render
  }
  // ngAfterViewInit(): void {
  //   setTimeout(() => {
  //     window.scrollTo({ top: 0, behavior: 'smooth' }); //  Scrolls to top
  //     Aos.refresh();
  //   }, 100); // slight delay to allow DOM to render
  // }

 scrollToProduct(id: string): void {
  const el = document.getElementById(id);
  if (el) {
    const yOffset = -80; // same offset as General Lab
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
    this.activeProduct = id;
  }
}


toggleBrand(brand: string): void {
  if (this.expandedBrand === brand) {
    // collapse → reset URL
    this.expandedBrand = null;
    this.router.navigate(['/verticals/life-sciences-page/life-sciences']);
  } else {
    // expand → update URL with brand
    this.expandedBrand = brand;
    this.router.navigate(
      ['/verticals/life-sciences-page/life-sciences', brand.toLowerCase()],
      { state: { expandedBrand: brand } }
    );
  }
}

  @HostListener('window:scroll', [])
  onWindowScroll(): void {}
  get activeProductName(): string {
    if (!this.activeProduct) return 'Life Sciences';

    for (const brand of this.products) {
      const product = brand.items.find(
        (item) => item.id === this.activeProduct
      );
      if (product) {
        return product.name;
      }
    }

    return 'Life Sciences';
  }
}
