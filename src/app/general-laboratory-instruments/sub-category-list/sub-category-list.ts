import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';
import { DataService } from '../../services/data-service';
import { map } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sub-category-list',
  standalone: false,
  templateUrl: './sub-category-list.html',
  styleUrl: './sub-category-list.scss'
})
export class SubCategoryList implements OnInit {
  @Input() category_id!: string;
  subCategories: any[] = [];
  highlightedSubcategory: string = '';
  constructor(
    private dataService: DataService,
    private router: Router,
    private cdr: ChangeDetectorRef

  ) { }

  ngOnInit() {
    // Fetch category details using category_id
    if (this.category_id) {
      this.dataService.getSubCategories().pipe(
        map(categories => categories.filter((cat: any) => cat.category_id === this.category_id))
      ).subscribe(subCategories => {
        if (subCategories.length > 0) {
          this.subCategories = subCategories;
          this.cdr.detectChanges(); // Ensure view updates with new subcategories
        }
      });
    }
  }


  goToSubcategory(subcategoryid: string) {
    this.router.navigate(['/' + subcategoryid]);
  }
}
