import { Component, OnInit, AfterViewInit} from '@angular/core';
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
  sectionContent: any;  // Declare sectionContent

  constructor(private router: Router, private dataService: DataService) {}

  ngOnInit(): void {
    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic',
    });

    // Load brands and sectionContent from JSON
    this.dataService.getLifeSciences().subscribe(
      (data) => {
        console.log('Life Science Data:', data);  // Debug log
        this.brands = data.brands;
        this.sectionContent = data.sectionContent;
      },
      (error) => {
        console.error('Failed to load life sciences data:', error);
      }
    );
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      Aos.refresh();
    }, 100);
  }

  navigateWithReload() {
    window.location.href = '/#/verticals/life-sciences-page/life-sciences';
  }
}
