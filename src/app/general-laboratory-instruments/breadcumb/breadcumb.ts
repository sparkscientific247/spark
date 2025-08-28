import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-breadcumb',
  standalone: false,
  templateUrl: './breadcumb.html',
  styleUrl: './breadcumb.scss'
})
export class Breadcumb {
  @Input() breadCumbs: any;
  @Input() subCategoryName: any;
}
