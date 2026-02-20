import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-product-specs',
  standalone: false,
  templateUrl: './product-specs.html',
  styleUrl: './product-specs.scss',
})
export class ProductSpecs {
  @Input() specifications: any[] = [];
  @Input() subCategoryId: string = '';

  get isLifeSciences(): boolean {
    return this.subCategoryId === 'li-cor-bio';
  }
  get isPrecisionXray(): boolean {
    return this.subCategoryId === 'precision-x-ray';
  }
  get isMiLabs(): boolean {
    return this.subCategoryId === 'mi-labs';
  }
  get isLambert(): boolean {
    return this.subCategoryId === 'lambert';
  }

  get isRwd(): boolean {
    return this.subCategoryId === 'rwd';
  }

  get isHuayonBiotech(): boolean {
    return this.subCategoryId === 'huayon-biotech';
  }

  get isServiceBio(): boolean {
    return this.subCategoryId === 'service-bio';
  }
  get isRayto(): boolean {
    return this.subCategoryId === 'rayto';
  }

  get isBoditechMed(): boolean {
  return this.subCategoryId === 'boditech-med';
}
get isZybio(): boolean {
  return this.subCategoryId === 'zybio';
}
constructor(private router: Router) {}

get isRwdR821Page(): boolean {
  return this.router.url.includes('rwd/rwd-r821-fr21-tricolor-fiber-photometry-system')||
         this.router.url.includes('rwd/68099ii-precise-impactor') ||
         this.router.url.includes('huayon-biotech/rota-rod') ||
         this.router.url.includes('huayon-biotech/rodent-gait-analysis-system');
}

  // Safely get the "Note" text from specifications
  get noteText(): string | null {
    const note = this.specifications?.find(
      (s) => s.name?.toLowerCase() === 'note'
    );
    return note?.value?.[0]?.value || null;
  }

  splitValue(value: string): string[] {
    if (!value) return [];
    return value
      .split(/;|\r?\n/)
      .map((v) => v.trim())
      .filter((v) => v.length > 0);
  }
  splitValueToColumns(specValue: any[]): string[] {
    if (!specValue) return [];
    return specValue
      .map((v) => {
        if (v.key && v.value) {
          return `${v.key}: ${v.value}`;
        } else if (v.value) {
          return v.value;
        }
        return '';
      })
      .filter((v) => v.length > 0);
  }
  getColClass(): string {
    if (!this.specifications) return 'col-lg-3 col-12';

    const specsCount = this.specifications.length;

    if (specsCount <= 3) {
      return 'col-lg-4 col-12'; // 3 columns per row
    } else {
      return 'col-lg-3 col-12'; // 4 columns per row
    }
  }
  // gettoColClass():string {
  //   if (!this.specifications) return 'col-lg-3 col-12';

  //   const specsCount = this.specifications.length;

  //   if (specsCount <= 3) {
  //     return 'col-lg-4 col-12'; // 3 columns per row
  //   } else {
  //     return 'col-lg-3 col-12'; // 4 columns per row
  //   }
  // }
}
