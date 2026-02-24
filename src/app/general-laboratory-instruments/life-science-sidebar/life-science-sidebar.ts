import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { DataService } from '../../services/data-service';
import { ActivatedRoute } from '@angular/router';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { DownloadBrochureModal } from '../../common/download-brochure-modal/download-brochure-modal';
interface Product {
  id: string;
  active?: boolean;
  name?: string;
  sub_category_id?: string;
  // add other fields as needed
}

@Component({
  selector: 'app-life-science-sidebar',
  standalone: false,
  templateUrl: './life-science-sidebar.html',
  styleUrl: './life-science-sidebar.scss',
})
export class LifeScienceSidebar implements OnInit {
  lifeScienceBrands: any[] = [];
  brochureDownload = [
    { sub_category_id: "li-cor-bio", file: 'LI-COR Bio.pdf', is_brochure: true },
    { sub_category_id: "precision-x-ray", file: 'Precision X-ray Accessories.pdf', is_brochure: true },
    { sub_category_id: "mi-labs", file: 'MI Labs Accessories.pdf', is_brochure: true },
    { sub_category_id: "rwd", file: 'RWD.pdf', is_brochure: true },
    { sub_category_id: "service-bio", file: 'Servicebio Lab Consumables_merged.pdf', is_brochure: true },
    { sub_category_id: "boditech-med", file: 'Boditech Accessories.pdf', is_brochure: true },
  ];
  @Output() brandExpanded = new EventEmitter<string>();


  @Input() selectedBrand: string | null = null;
  @Output() productSelected = new EventEmitter<string>();

  constructor(private dataService: DataService,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    const stateBrand = history.state.selectedBrand;
    const highlightProductId = history.state.highlightProductId; // 👈 new

    if (stateBrand) {
      this.selectedBrand = stateBrand;
    }

    this.loadLifeScienceBrands(highlightProductId);
  }

  loadLifeScienceBrands(highlightProductId?: string) {
    this.dataService.getSubCategories().subscribe((subCategories: any[]) => {
      const allBrands = subCategories.filter(
        (item) => item.category_id === 'instruments' && item.id !== 'instruments'
      );

      this.dataService.getProducts().subscribe((allProducts: any[]) => {
        // const normalize = (str: string) => str?.toLowerCase().replace(/[\s-]+/g, '');

        this.lifeScienceBrands = allBrands.map((brand) => {
          const products = allProducts.filter(
            (p) => (p.sub_category_id) === (brand.id)
          );

          const isOpen =
            this.selectedBrand &&
            (this.selectedBrand) === (brand.id);

          // ✅ highlight product and emit it immediately
          highlightProductId = highlightProductId || (isOpen && products.length > 0 ? products[0].id : null);
          if (highlightProductId) {
            products.forEach(p => p.active = p.id === highlightProductId);

            // ✅ emit the highlighted product to parent (SubCategory)
            const highlighted = products.find(p => p.id === highlightProductId);
            if (highlighted) {
              setTimeout(() => this.productSelected.emit(highlighted.id), 0);
            }
          }
          const has_brochure = this.brochureDownload.find(b => b.sub_category_id === brand.id);
          if (has_brochure) {
            products.push(has_brochure); // Add brochure as a product for download
          }
          return { ...brand, products, open: isOpen };
        });
      });
    });
  }


  toggleBrand(selectedBrand: any) {
    this.lifeScienceBrands.forEach(brand => {
      brand.open = brand === selectedBrand ? !brand.open : false;
    });
    // Emit the expanded brand name (or empty string if collapsed)
    const expanded = selectedBrand.open ? selectedBrand.name : '';
    this.brandExpanded.emit(expanded);
    setTimeout(() => this.productSelected.emit(selectedBrand.products[0]?.id || ''), 0);
  }


  goToProduct(productId: string, event?: Event) {
    if (event) event.stopPropagation(); // prevent collapsing
    this.lifeScienceBrands.forEach((brand) => {
      brand.products.forEach((p: Product) => (p.active = p.id === productId));
    });
    this.productSelected.emit(productId);
  }
  expandBrand(brand: string) {
    this.brandExpanded.emit(brand); //  send brand name up
  }


  openDownloadModal(file: string) {
    const dialogConfig: MatDialogConfig = {
      // Other configurations...
      width: '80%', // Optional: set width to 100% to ensure it grows on smaller screens
      maxWidth: '800px', // Set the maximum width
      // or set to 'none' to remove any maximum width constraint
      // maxWidth: 'none', 
    };
    const dialogRef = this.dialog.open(DownloadBrochureModal, dialogConfig);
    dialogRef.afterClosed().subscribe(result => {
      console.log(`Dialog result: ${result}`);
      if (result) {
        this.downloadBrochure(file);
      }
    });
  }

  downloadBrochure(file: string) {
    console.log('Downloading brochure:', file);
    const link = document.createElement('a');
    link.href = `assets/brochures/${file}`;
    link.download = file;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
