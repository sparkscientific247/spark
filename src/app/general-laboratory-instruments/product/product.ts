import { Component, AfterViewInit, OnInit, Inject } from '@angular/core';
import Aos from 'aos';
import { DataService } from '../../services/data-service';
import { Router } from '@angular/router';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { EnquiryForm } from '../../dialog/enquiry-form/enquiry-form';
import { DownloadBrochureModal } from '../../common/download-brochure-modal/download-brochure-modal';
declare var $: any;
@Component({
  selector: 'app-product',
  standalone: false,
  templateUrl: './product.html',
  styleUrl: './product.scss',
})
export class Product implements OnInit, AfterViewInit {
  activeTab: string = 'overview';
  activeBtn: string = 'demo';

  isTaijiProduct: boolean = false;

  productData: any;
  breadCumbs: any[] = [];
  product_related_categories: any[] = [];
  modalTitle: string = 'Enquire Now';
  isLifeSciencePage: boolean = false;

  constructor(
    private router: Router,
    private dataService: DataService,
    private dialog: MatDialog,
    @Inject('subCategory') public subcategory_slug: string,
    @Inject('productId') public product_slug: string
  ) { }

  ngOnInit(): void {
    Aos.init({
      duration: 1000,
      once: true,
  mirror: false,
  startEvent: 'DOMContentLoaded'
      // mirror: true,
      // easing: 'ease-out-cubic',
    });

    if (
      this.product_slug === 'taiji-small-animal-anesthesia-machine' &&
      this.subcategory_slug === 'rwd'
    ) {
      this.isTaijiProduct = true;
    }

    if (this.product_slug && this.subcategory_slug) {
      this.getProductBreadCumbs();
      this.getProductDetails();
      this.getProductRelatedCategories();
    }
    this.isLifeSciencePage =
      this.router.url.startsWith('/li-cor-bio') ||
      this.router.url.startsWith('/precision-x-ray') ||
      this.router.url.startsWith('/mi-labs') ||
      this.router.url.startsWith('/lambert') ||
      this.router.url.startsWith('/rwd') ||
      this.router.url.startsWith('/huayon-biotech') ||
      this.router.url.startsWith('/service-bio') ||
      this.router.url.startsWith('/boditech-med') ||
      this.router.url.startsWith('/rayto') ||
      this.router.url.startsWith('/zybio');
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      Aos.refresh(); // Recalculate AOS after view init
    }, 100);
    this.initializeSliders();
  }

  goToUrl(breadcumb: any) {
    this.router.navigate([breadcumb.id], {
      state: {
        selectedBrand: breadcumb.subcategoryID,
        highlightProductId: breadcumb.productId
      },
    });
  }

  getProductBreadCumbs() {
    this.dataService
      .getProductBreadCumbs(this.product_slug)
      .subscribe((data) => {
        // console.log('Product BreadCumbs:', data);
        this.breadCumbs = data;
      });
  }

  getProductDetails() {
    this.dataService.getProductDetails(this.product_slug).subscribe((data) => {
      // console.log('Product Details:', data);
      if (data) {
        this.dataService.updatemeta(
          data.meta?.title || '',
          data.meta?.description || '',
          data.meta?.keywords || ''
        );
        this.productData = data;
      }
    });
  }

  getProductRelatedCategories() {
    this.dataService
      .getProductRelatedCategories(this.subcategory_slug)
      .subscribe((data) => {
        this.product_related_categories = data;
      });
  }

  hasApplicationsFeature(): boolean {
    const features =
      this.productData?.features || this.productData?.aplications || [];
    return features.some(
      (feature: any) => feature.name?.toLowerCase() === 'applications'
    );
  }

  initializeSliders() { }
  scrollTo(section: string): void {
    this.activeTab = section;
    const element = document.getElementById(section);
    if (element) {
      const yOffset = -80; // <-- 90px margin from top
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }

  setActiveBtn(button: string): void {
    this.activeBtn = button;

    if (button === 'demo') {
      this.modalTitle = 'Request Demo';
    } else if (button === 'pricing') {
      this.modalTitle = 'Enquire';
    } else if (button === 'download') {
      this.downloadBrochure();
      return;
      // this.modalTitle = 'Download Brochure';
    } else {
      this.modalTitle = 'Enquire Now';
    }
    // open popup
    const modal: any = document.getElementById('enquiryModal');
    if (modal) {
      (window as any).bootstrap.Modal.getOrCreateInstance(modal).show();
    }
  }

  downloadBrochure() {
    if (!this.productData?.heading) return;

    // Make file name safe

    // Remove or replace invalid characters: / \ ? % * : | " < >
    let safeName = this.productData.heading
      .trim()
      .replace(/[\/\\?%*:|"<>+]/g, '-') // replace /, +, and other invalid chars with -
      .replace(/\s+/g, '-') // replace spaces with -
      .replace(/-+/g, '-'); // remove duplicate dashes

    // remove duplicate dashes
    const fileName = safeName + '.pdf';

    // const fileName = this.productData.heading.replace(/\s+/g, '-') + '.pdf';
    // Assuming PDFs are stored in `public/images/products/download-brochure/Magnetic-Hotplate-Stirrer/`
    const filePath = `/images/download-brochure/Magnetic-Hotplate-Stirrer/${fileName}`;

    // Create a hidden link and click to download
    const link = document.createElement('a');
    link.href = filePath;
    link.download = fileName;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
  openDownloadModal() {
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
        this.downloadBrochure();
      }
    });
  }
}
