import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-product-specs',
  standalone: false,
  templateUrl: './product-specs.html',
  styleUrl: './product-specs.scss'
})
export class ProductSpecs {
 @Input() specifications: any[] = [];

  // Split values if needed (e.g. multi-line separated by semicolon or newline)
  splitValue(value: string): string[] {
    if (!value) return [];
    return value.split(/;|\r?\n/).map(v => v.trim()).filter(v => v.length > 0);
  }
}
