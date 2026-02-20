import { AfterViewInit, Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data-service';

@Component({
  selector: 'app-the-solution-for-your-daily-hospital-routine',
  standalone: false,
  templateUrl: './the-solution-for-your-daily-hospital-routine.html',
  styleUrl: './the-solution-for-your-daily-hospital-routine.scss'
})
export class TheSolutionForYourDailyHospitalRoutine implements OnInit, AfterViewInit {
  constructor(private dataService: DataService) { }

  ngOnInit() {
    this.dataService.updatemeta(
      "The Solution for Your Daily Hospital Routine: Reliable Lab Equipment That Saves Time & Improves Accuracy",
      "Discover how reliable laboratory equipment supports hospital workflows by saving time, improving accuracy, and enhancing patient diagnostics.",
      "hospital lab equipment, medical laboratory instruments, diagnostic tools, healthcare labs, accuracy improvement, time-saving equipment, Spark Scientific Pvt. Ltd"
    )
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  }
}
