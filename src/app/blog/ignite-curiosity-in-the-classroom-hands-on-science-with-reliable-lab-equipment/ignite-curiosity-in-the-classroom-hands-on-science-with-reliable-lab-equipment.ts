import { AfterViewInit, Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data-service';

@Component({
  selector: 'app-ignite-curiosity-in-the-classroom-hands-on-science-with-reliable-lab-equipment',
  standalone: false,
  templateUrl: './ignite-curiosity-in-the-classroom-hands-on-science-with-reliable-lab-equipment.html',
  styleUrl: './ignite-curiosity-in-the-classroom-hands-on-science-with-reliable-lab-equipment.scss'
})
export class IgniteCuriosityInTheClassroomHandsOnScienceWithReliableLabEquipment implements OnInit, AfterViewInit {
  constructor(private dataService: DataService) { }

  ngOnInit() {
    this.dataService.updatemeta(
      "Ignite Curiosity in the Classroom: Hands-On Science with Reliable Lab Equipment",
      "Inspire students with hands-on science experiments using reliable lab equipment designed for classrooms and educational laboratories.",
      "classroom lab equipment, hands-on science, science education tools, student experiments, school laboratories, Spark Scientific Pvt. Ltd"
    )
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  }
}
