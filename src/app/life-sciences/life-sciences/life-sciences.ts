import { Component, OnInit, AfterViewInit  } from '@angular/core';
import { Router } from '@angular/router';
import Aos from 'aos';
import { DataService } from '../../services/data-service';

@Component({
  selector: 'app-life-sciences',
  standalone: false,
  templateUrl: './life-sciences.html',
  styleUrl: './life-sciences.scss'
})
export class LifeSciences implements OnInit, AfterViewInit {
  brands: any[] = [];
  sectionContent: any;

  constructor(private dataService: DataService, private router: Router) {}

  ngOnInit(): void {
    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic',
    });

    this.dataService.getBrands().subscribe((data) => {
      if (data.meta) {
        this.dataService.updatemeta(data.meta.mt, data.meta.md, data.meta.keywords);
      }
      this.brands = data.brands || [];
      this.sectionContent = data.sectionContent || null;
    });
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      Aos.refresh();
    }, 100);
  }

  navigateToBrand(brand: any) {
const brandSlug = (brand.title || brand.brand).toLowerCase().replace(/ /g, '-');

    // CORRECTION: Navigate to the parameterized route and pass the brand title in state
    // The path should be '/life-sciences-page' for example.
    this.router.navigate(['/life-sciences-page'], {
      state: { expandedBrand: brand.title || brand.brand }
    });
  }
}
