import { Component, AfterViewInit, OnInit, Inject } from '@angular/core';
import Aos from 'aos';
import { DataService } from '../../services/data-service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { EnquiryForm } from '../../dialog/enquiry-form/enquiry-form';
declare var $: any;
@Component({
  selector: 'app-product',
  standalone: false,
  templateUrl: './product.html',
  styleUrl: './product.scss'
})
export class Product implements OnInit, AfterViewInit {
  activeTab: string = 'overview';
  activeBtn: string = 'demo';

  // productImages: string[] = [
  //   '/images/products/ms-h-proa/MS-H-ProA-1.png',
  //   '/images/products/ms-h-proa/MS-H-ProA-2.png',
  //   '/images/products/ms-h-proa/MS-H-ProA-3.png',
  //   '/images/products/ms-h-proa/MS-H-ProA-4 (1).png',
  //   '/images/products/ms-h-proa/MS-H-ProA-7.png',
  //   // '/images/products/ms-h-proa/MS-H-ProA-5.png',
  // ];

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
      mirror: true,
      easing: 'ease-out-cubic',
    });

    if (this.product_slug && this.subcategory_slug) {
      this.getProductBreadCumbs();
      this.getProductDetails();
      this.getProductRelatedCategories();
    }
     this.isLifeSciencePage = this.router.url.startsWith('/life-science-page');
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      Aos.refresh(); // Recalculate AOS after view init
    }, 100);
    this.initializeSliders();
  }


  getProductBreadCumbs() {
    this.dataService.getProductBreadCumbs(this.product_slug).subscribe((data) => {
      // console.log('Product BreadCumbs:', data);
      this.breadCumbs = data;
    });
  }

  getProductDetails() {
    this.dataService.getProductDetails(this.product_slug).subscribe((data) => {
      // console.log('Product Details:', data);
      if (data) {
        this.dataService.updatemeta(
          data.meta?.title || "",
          data.meta?.description || '',
          data.meta?.keywords || ''
        );
        this.productData = data;
      }
    });
  }

  getProductRelatedCategories() {
    this.dataService.getProductRelatedCategories(this.subcategory_slug).subscribe((data) => {
      this.product_related_categories = data;
    });
  }


hasApplicationsFeature(): boolean {
  return this.productData?.features?.some((feature: any) => feature.name === 'Applications') ?? false;
}


  initializeSliders() {
    // setTimeout(() => {
    // Initialize Slick sliders
    // $('.main-slider').slick({
    //   slidesToShow: 1,
    //   slidesToScroll: 1,
    //   arrows: false,
    //   fade: true,
    //   asNavFor: '.thumb-slider',
    // });

    // $('.thumb-slider').slick({
    //   slidesToShow: 4,
    //   slidesToScroll: 1,
    //   asNavFor: '.main-slider',
    //   dots: false,
    //   centerMode: false,
    //   focusOnSelect: true,
    //   arrows: true,
    //   prevArrow: '<button class="slick-prev slick-arrow"><</button>',
    //   nextArrow: '<button class="slick-next slick-arrow">></button>',
    // });
    // Our Products section slider
    // $('.product-slider').slick({
    //   slidesToShow: 4,
    //   slidesToScroll: 3,
    //   autoplay: true,
    //   autoplaySpeed: 3000, // wait 3 seconds before sliding
    //   speed: 1000, // animation takes 1 second
    //   arrows: true,
    //   dots: true,
    //   prevArrow: '<button class="slick-prev slick-arrow"><</button>',
    //   nextArrow: '<button class="slick-next slick-arrow">></button>',
    //   responsive: [
    //     { breakpoint: 992, settings: { slidesToShow: 3 } },
    //     { breakpoint: 768, settings: { slidesToShow: 2 } },
    //     { breakpoint: 576, settings: { slidesToShow: 1 } },
    //   ],
    // });
    // }, 2000);
  }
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
      this.modalTitle = 'Get Pricing';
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
  .replace(/\s+/g, '-')             // replace spaces with -
  .replace(/-+/g, '-');             // remove duplicate dashes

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
}

