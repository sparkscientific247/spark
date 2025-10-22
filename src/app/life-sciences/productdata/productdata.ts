import { Component, AfterViewInit, OnInit, Inject } from '@angular/core';
import Aos from 'aos';
import { DataService } from '../../services/data-service';
import { Router, ActivatedRoute  } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
@Component({
  selector: 'app-productdata',
  standalone: false,
  templateUrl: './productdata.html',
  styleUrl: './productdata.scss'
})
export class Productdata implements OnInit {
  breadCumbs: any[] = [];
  productData: any = null;
  product_related_categories: any[] = [];
  activeTab: 'overview' | 'features' | 'specifications' = 'overview';
  activeBtn: 'demo' | 'pricing' | 'download' = 'demo';
  modalTitle: string = 'Enquire Now';
  showEnquiryModal: boolean = false;

  product_slug: string = '';
  subcategory_slug: string = '';

  constructor(private route: ActivatedRoute, private dataService: DataService) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.product_slug = params['product_slug'];
      this.subcategory_slug = params['subcategory_slug'];

      if (this.product_slug && this.subcategory_slug) {
        this.loadProductDetails();
        this.loadBreadcrumbs();
        this.loadRelatedCategories();
      }
    });
  }

  loadProductDetails() {
    this.dataService.getProductDetails(this.product_slug).subscribe((data) => {
      this.productData = data;
    });
  }

  loadBreadcrumbs() {
    this.dataService.getProductBreadCumbs(this.product_slug).subscribe((data) => {
      this.breadCumbs = data;
    });
  }

  loadRelatedCategories() {
    this.dataService.getProductRelatedCategories(this.subcategory_slug).subscribe((data) => {
      this.product_related_categories = data;
    });
  }

  setActiveTab(tab: 'overview' | 'features' | 'specifications') {
    this.activeTab = tab;
  }

  setActiveBtn(btn: 'demo' | 'pricing' | 'download') {
    this.activeBtn = btn;

    if (btn === 'download') {
      this.downloadBrochure();
    } else {
      this.modalTitle = btn === 'demo' ? 'Request Demo' : 'Get Pricing';
      this.showEnquiryModal = true;
    }
  }

  downloadBrochure() {
    if (!this.productData?.heading) return;

    let safeName = this.productData.heading
      .trim()
      .replace(/[\/\\?%*:|"<>+]/g, '-')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');

    const fileName = safeName + '.pdf';

    const filePath = `/images/download-brochure/Life-Sciences/${fileName}`;

    const link = document.createElement('a');
    link.href = filePath;
    link.download = fileName;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
