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
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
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
import { LifeSciences } from './life-sciences/life-sciences/life-sciences';
import { LifeSciencesPage } from './life-sciences/life-sciences-page/life-sciences-page';
import { Breadcrumb } from './life-sciences/breadcrumb/breadcrumb';
import { Specifications } from './life-sciences/specifications/specifications';
import { OurProducts } from './life-sciences/our-products/our-products';
import { ProductApplications } from './life-sciences/product-applications/product-applications';
import { ProductSliders } from './life-sciences/product-sliders/product-sliders';
import { Productdata } from './life-sciences/productdata/productdata';

@NgModule({
  declarations: [
    App,
    Home,
    About,
    ColumnsConsumables,
    LifeSciences,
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
    LifeSciencesPage,
    Breadcrumb,
    Specifications,
    OurProducts,
    ProductApplications,
    ProductSliders,
    Productdata
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CommonModule,
    CustomCommonModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptorsFromDi())
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  bootstrap: [App],
})
export class AppModule { }
