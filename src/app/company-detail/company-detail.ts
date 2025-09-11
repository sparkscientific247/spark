import { Component, OnInit, AfterViewInit } from '@angular/core';
import { DataService } from '../services/data-service';
import { ActivatedRoute } from '@angular/router';
import Aos from 'aos';

@Component({
  selector: 'app-company-detail',
  standalone: false,
  templateUrl: './company-detail.html',
  styleUrl: './company-detail.scss'
})
export class CompanyDetail implements OnInit , AfterViewInit {
  company: any;
  companyData: any;
  selectedSeries: string = 'NUCLEOSIL'; // Default series

  constructor(private route: ActivatedRoute, private dataService: DataService) {}

  ngOnInit(): void {
    // Initialize AOS
    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic',
    });

    // Load company details
    const companySlug = this.route.snapshot.paramMap.get('company');
    if (companySlug) {
      this.loadCompany(companySlug);
    } else {
      // Load default: Macherey-Nagel (NUCLEOSIL series)
      this.loadCompany('Macherey-Nagel');
    }
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      Aos.refresh(); // Recalculate AOS after view init
    }, 100);
  }

  loadCompany(slug: string): void {
    this.dataService.getCompanyDetails(slug).subscribe(
      (data: any) => {
        this.companyData = data;
        this.company = data[this.selectedSeries]; // Default to selected series
      },
      (error: any) => console.error('Company JSON not found', error)
    );
  }

  selectSeries(series: string): void {
    this.selectedSeries = series;
    this.company = this.companyData[series];
  }
}
