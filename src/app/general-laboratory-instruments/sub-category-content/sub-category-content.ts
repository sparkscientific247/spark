import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-sub-category-content',
  standalone: false,
  templateUrl: './sub-category-content.html',
  styleUrl: './sub-category-content.scss'
})
export class SubCategoryContent {
  @Input() description: any;
}
