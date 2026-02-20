import { AfterViewInit, Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data-service';

@Component({
  selector: 'app-practical-tips-for-reproducible-western-blots-every-researcher-needs',
  standalone: false,
  templateUrl: './practical-tips-for-reproducible-western-blots-every-researcher-needs.html',
  styleUrl: './practical-tips-for-reproducible-western-blots-every-researcher-needs.scss'
})
export class PracticalTipsForReproducibleWesternBlotsEveryResearcherNeeds implements OnInit, AfterViewInit {
  constructor(private dataService: DataService) { }

  ngOnInit() {
    this.dataService.updatemeta(
      "10 Practical Tips for Reproducible Western Blots Every Researcher Needs",
      "Follow these 10 practical tips to achieve consistent, high-quality Western blot results and improve reliability in protein research experiments.",
      "reproducible western blot, western blot tips, protein research, lab best practices, blot consistency, scientific accuracy,Spark Scientific Pvt. Ltd"
    )
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  }
}
