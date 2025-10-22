import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-product-applications',
  standalone: false,
  templateUrl: './product-applications.html',
  styleUrl: './product-applications.scss'
})
export class ProductApplications {
  @Input() features: any[] = [];

  // Image path (static or from JSON)
  applicationImage: string = '/assets/images/Odyssey-f.png'; // Adjust the path as needed
}
