import { AfterViewInit, Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data-service';

@Component({
  selector: 'app-unlocking-sharper-western-blots',
  standalone: false,
  templateUrl: './unlocking-sharper-western-blots.html',
  styleUrl: './unlocking-sharper-western-blots.scss'
})
export class UnlockingSharperWesternBlots implements OnInit, AfterViewInit {
  constructor(private dataService: DataService) { }

  ngOnInit() {
    this.dataService.updatemeta(
      "Unlocking Sharper Western Blots: How Digital Imaging Delivers Superior Results",
      "Discover how digital imaging systems enhance Western blot clarity, sensitivity, and data accuracy compared to traditional film-based detection methods.",
      "digital imaging western blot, sharper blots, protein detection, imaging systems, laboratory technology, blot visualization, Spark Scientific Pvt. Ltd"
    )
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  }
}
