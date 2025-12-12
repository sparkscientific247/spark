import { Component, OnInit, Renderer2 } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DataService } from '../services/data-service';
import { HttpClient } from '@angular/common/http';
import { filter, map } from 'rxjs';
import { SubCategory } from '../general-laboratory-instruments/sub-category/sub-category';
import { NotFound } from '../not-found/not-found';
import { Product } from '../general-laboratory-instruments/product/product';
import { Shodex } from '../general-laboratory-instruments/brand/shodex/shodex';
import { MachareyNagel } from '../general-laboratory-instruments/brand/macharey-nagel/macharey-nagel';
import { VDSOptilab } from '../general-laboratory-instruments/brand/vds-optilab/vds-optilab';
import { AdvionInterchim } from '../general-laboratory-instruments/brand/advion-interchim/advion-interchim';
import { SepaxTechnologies } from '../general-laboratory-instruments/brand/sepax-technologies/sepax-technologies';
import { Biocomma } from '../general-laboratory-instruments/brand/biocomma/biocomma';
import { PolySciences } from '../general-laboratory-instruments/brand/poly-sciences/poly-sciences';
import { ThermoFisherScientific } from '../general-laboratory-instruments/brand/thermo-fisher-scientific/thermo-fisher-scientific';
import { ScasSumicaChemicalAnalysisService } from '../general-laboratory-instruments/brand/scas-sumica-chemical-analysis-service/scas-sumica-chemical-analysis-service';
import { PolyLc } from '../general-laboratory-instruments/brand/poly-lc/poly-lc';
import { ShinwaChemicalIndustries } from '../general-laboratory-instruments/brand/shinwa-chemical-industries/shinwa-chemical-industries';
import { SielcTechnologies } from '../general-laboratory-instruments/brand/sielc-technologies/sielc-technologies';
import { NanoChrom } from '../general-laboratory-instruments/brand/nano-chrom/nano-chrom';
import { UctUnitedChemTechnologies } from '../general-laboratory-instruments/brand/uct-united-chem-technologies/uct-united-chem-technologies';
import { NanoMicro } from '../general-laboratory-instruments/brand/nano-micro/nano-micro';

@Component({
  selector: 'app-slug-resolver',
  standalone: false,
  templateUrl: './slug-resolver.html',
  styleUrl: './slug-resolver.scss'
})
export class SlugResolver implements OnInit {
  componentToRender: any;
  customInjector: any;

  constructor(
    private activatedRoute: ActivatedRoute,
    private dataService: DataService,
    private http: HttpClient,
    private renderer: Renderer2
  ) {
    // Initialization logic can go here
  }

  ngOnInit() {
    this.loadComponent();
  }


  /**
   * Load the component based on the slug from the route parameters.
   * It checks if the slug corresponds to a subcategory or product,
   * @param {string} slug - The slug from the route parameters.
   * @returns {void}
   */
  loadComponent() {
    this.activatedRoute.params.subscribe(params => {
      const subcategory = params['subcategory'];
      const product = params['product'];
      if (subcategory == 'columns-and-consumables' && product) {
        console.log('product slug:', product);
        switch (product) {
          case 'shodex-standards':
            this.componentToRender = Shodex;
            break;
          case 'macharey-nagel':
            this.componentToRender = MachareyNagel;
            break;
          case 'vds-optilab':
            this.componentToRender = VDSOptilab;
            break;
          case 'sumi-chiral':
            this.componentToRender = ScasSumicaChemicalAnalysisService;
            break;
          case 'advin-interchim':
            this.componentToRender = AdvionInterchim;
            break;
          case 'biocomma':
            this.componentToRender = Biocomma;
            break;
          case 'sepex-technologies':
            this.componentToRender = SepaxTechnologies;
            break;
          case 'poly-lc':
            this.componentToRender = PolyLc;
            break;
          case 'poly-sciences':
            this.componentToRender = PolySciences;
            break;
          case 'thermo-fisher-scientific':
            this.componentToRender = ThermoFisherScientific;
            break;
          case 'shinwa-chemical-industries':
            this.componentToRender = ShinwaChemicalIndustries;
            break;
          case 'sielc-technologies':
            this.componentToRender = SielcTechnologies;
            break;
          case 'nanochrom':
            this.componentToRender = NanoChrom;
            break;
          case 'uct':
            this.componentToRender = UctUnitedChemTechnologies;
            break;
          case 'nano-micro':
            this.componentToRender = NanoMicro;
            break;
          default:
            break;
        }
        return;
      }

      if (!product) {
        this.dataService.isSubCategory(subcategory).subscribe({
          next: (data) => {
            if (data) {
              this.componentToRender = SubCategory;
              this.customInjector = this.dataService.createInjector(subcategory);
            } else {
              this.componentToRender = NotFound;
            }
          },
          error: (error) => { },
          complete: () => { }
        });

        // set styles for bg for non product page
        this.renderer.setStyle(document.body, 'background-image', 'url("/images/vertical/general-lab-instruments-banner.png")');
        this.renderer.setStyle(document.body, 'background-size', 'cover');
        this.renderer.setStyle(document.body, 'background-repeat', 'no-repeat');
        this.renderer.setStyle(document.body, 'background-position', 'center');
        this.renderer.setStyle(document.body, 'background-attachment', 'fixed');
        this.renderer.setStyle(document.body, 'background-color', 'transparent');
        return;
      }

      if (subcategory && product) {
        this.dataService.isProduct(product).subscribe({
          next: (data) => {
            if (data) {
              this.componentToRender = Product;
              this.customInjector = this.dataService.createInjector(subcategory, product);
            } else {
              this.componentToRender = NotFound;
            }
          },
          error: (error) => { },
          complete: () => { }
        });


        // set styles for bg for product page
        this.renderer.setStyle(document.body, 'background-image', 'url("/images/vertical/general-lab-instruments-banner.png")');
        // this.renderer.setStyle(document.body, 'background-image', 'url("/images/vertical/product-page-bg.jpeg")');
        this.renderer.setStyle(document.body, 'background-size', 'cover');
        this.renderer.setStyle(document.body, 'background-repeat', 'no-repeat');
        this.renderer.setStyle(document.body, 'background-position', 'center');
        this.renderer.setStyle(document.body, 'background-attachment', 'fixed');
        this.renderer.setStyle(document.body, 'background-color', 'transparent');
        return;
      }
    });
  }
}
