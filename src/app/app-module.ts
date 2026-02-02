import {
  CUSTOM_ELEMENTS_SCHEMA,
  NgModule,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { CommonModule } from '@angular/common';
import { CustomCommonModule } from './common/common-module';
import { Home } from './home/home';
import { About } from './about/about';
import { ContactUs } from './contact-us/contact-us';
import { NewsAndEvents } from './news-and-events/news-and-events';
import { Blog } from './blog/blog';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { SubCategory } from './general-laboratory-instruments/sub-category/sub-category';
import { SlugResolver } from './slug-resolver/slug-resolver';
import { GeneralLaboratoryInstruments } from './general-laboratory-instruments/general-laboratory-instruments/general-laboratory-instruments';
import { NotFound } from './not-found/not-found';
import { SubCategoryList } from './general-laboratory-instruments/sub-category-list/sub-category-list';
import { SubCategoryContent } from './general-laboratory-instruments/sub-category-content/sub-category-content';
import { ProductCard } from './general-laboratory-instruments/product-card/product-card';
import { Breadcumb } from './general-laboratory-instruments/breadcumb/breadcumb';
import { Search } from './search/search';
import { HighlightSearchPipe } from './pipes/highlight-search-pipe';
import { Product } from './general-laboratory-instruments/product/product';
import { ProductSlider } from './general-laboratory-instruments/product-slider/product-slider';
import { ProductFeatures } from './general-laboratory-instruments/product-features/product-features';
import { ProductSpecs } from './general-laboratory-instruments/product-specs/product-specs';
import { ProductRelatedCategories } from './general-laboratory-instruments/product-related-categories/product-related-categories';
import { BlogDetail } from './blog-detail/blog-detail';
import { EnquiryForm } from './dialog/enquiry-form/enquiry-form';
import { ColumnsConsumables } from './columns-consumables/columns-consumables';
import { CompanyDetail } from './company-detail/company-detail';
import { LifeSciences } from './general-laboratory-instruments/life-sciences/life-sciences';
import { ProductApplications } from './general-laboratory-instruments/product-applications/product-applications';
import { LifeScienceSidebar } from './general-laboratory-instruments/life-science-sidebar/life-science-sidebar';
import { ColumnsAndConsumables } from './general-laboratory-instruments/columns-and-consumables/columns-and-consumables';
import { Shodex } from './general-laboratory-instruments/brand/shodex/shodex';
import { MachareyNagel } from './general-laboratory-instruments/brand/macharey-nagel/macharey-nagel';
import { VDSOptilab } from './general-laboratory-instruments/brand/vds-optilab/vds-optilab';
import { ScasSumicaChemicalAnalysisService } from './general-laboratory-instruments/brand/scas-sumica-chemical-analysis-service/scas-sumica-chemical-analysis-service';
import { AdvionInterchim } from './general-laboratory-instruments/brand/advion-interchim/advion-interchim';
import { Biocomma } from './general-laboratory-instruments/brand/biocomma/biocomma';
import { SepaxTechnologies } from './general-laboratory-instruments/brand/sepax-technologies/sepax-technologies';
import { PolySciences } from './general-laboratory-instruments/brand/poly-sciences/poly-sciences';
import { ThermoFisherScientific } from './general-laboratory-instruments/brand/thermo-fisher-scientific/thermo-fisher-scientific';
import { PolyLc } from './general-laboratory-instruments/brand/poly-lc/poly-lc';
import { ShinwaChemicalIndustries } from './general-laboratory-instruments/brand/shinwa-chemical-industries/shinwa-chemical-industries';
import { SielcTechnologies } from './general-laboratory-instruments/brand/sielc-technologies/sielc-technologies';
import { NanoChrom } from './general-laboratory-instruments/brand/nano-chrom/nano-chrom';
import { UctUnitedChemTechnologies } from './general-laboratory-instruments/brand/uct-united-chem-technologies/uct-united-chem-technologies';
import { NanoMicro } from './general-laboratory-instruments/brand/nano-micro/nano-micro';
import { BlukMedia } from './general-laboratory-instruments/bluk-media/bluk-media';
import { PrivacyPolicyStatement } from './privacy-policy-statement/privacy-policy-statement';
import { TermsAndConditions } from './terms-and-conditions/terms-and-conditions';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { Snackbar } from './shared/snackbar/snackbar';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import { RecaptchaModule } from 'ng-recaptcha';
import { RecaptchaV3Module, RECAPTCHA_V3_SITE_KEY } from 'ng-recaptcha';
import { LyoSeries } from './lyo-series/lyo-series'

@NgModule({
  declarations: [
    App,
    Home,
    About,
    ColumnsConsumables,
    ContactUs,
    NewsAndEvents,
    Blog,
    NotFound,
    SubCategory,
    SlugResolver,
    GeneralLaboratoryInstruments,
    SubCategoryList,
    SubCategoryContent,
    ProductCard,
    Breadcumb,
    Search,
    HighlightSearchPipe,
    Product,
    ProductSlider,
    ProductFeatures,
    ProductSpecs,
    ProductRelatedCategories,
    BlogDetail,
    EnquiryForm,
    CompanyDetail,
    LifeSciences,
    ProductApplications,
    LifeScienceSidebar,
    ColumnsAndConsumables,
    Shodex,
    MachareyNagel,
    VDSOptilab,
    ScasSumicaChemicalAnalysisService,
    AdvionInterchim,
    Biocomma,
    SepaxTechnologies,
    PolySciences,
    ThermoFisherScientific,
    PolyLc,
    ShinwaChemicalIndustries,
    SielcTechnologies,
    NanoChrom,
    UctUnitedChemTechnologies,
    NanoMicro,
    BlukMedia,
    PrivacyPolicyStatement,
    TermsAndConditions,
    Snackbar,
    LyoSeries
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CommonModule,
    CustomCommonModule,
    FormsModule,
    ReactiveFormsModule,
     SlickCarouselModule,
     MatProgressSpinnerModule,
     MatSnackBarModule,
     MatIconModule,
     MatButtonModule,
     RecaptchaModule,
     RecaptchaV3Module
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptorsFromDi()),
     {
      provide: RECAPTCHA_V3_SITE_KEY,
      useValue: '6LeatlMsAAAAAJgyM-5mRimkoXjPSQ_wgQYPVLrk'
    }
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  bootstrap: [App],
})
export class AppModule {}
