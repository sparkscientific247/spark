import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { ContactUs } from './contact-us/contact-us';
import { NewsAndEvents } from './news-and-events/news-and-events';
// import { Blog } from './blog/blog';
import { NotFound } from './not-found/not-found';
import { Search } from './search/search';
import { SlugResolver } from './slug-resolver/slug-resolver';
// import { BlogDetail } from './blog-detail/blog-detail';
// import { ColumnsConsumables } from './columns-consumables/columns-consumables';
// import { CompanyDetail } from './company-detail/company-detail';
import { LifeSciences } from './general-laboratory-instruments/life-sciences/life-sciences';
import { ColumnsAndConsumables } from './general-laboratory-instruments/columns-and-consumables/columns-and-consumables';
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
import { GeneralLaboratoryInstruments } from './general-laboratory-instruments/general-laboratory-instruments/general-laboratory-instruments';
import { BlukMedia } from './general-laboratory-instruments/bluk-media/bluk-media';
import { PrivacyPolicyStatement } from './privacy-policy-statement/privacy-policy-statement';
import { TermsAndConditions } from './terms-and-conditions/terms-and-conditions';
import { LyoSeries } from './lyo-series/lyo-series';

const routes: Routes = [

  // {
  //   path: '',
  //   component: Home,
  // },
  {
    path: 'lyo-series',
    component: LyoSeries,
  },
  {
    path: 'bulk-media',
    component: BlukMedia,
  },
  {
    path: 'about-us',
    component: About,
  },
  {
    path: 'news-and-events',
    component: NewsAndEvents,
  },
  {
    path: 'privacy-policy-statement',
    component: PrivacyPolicyStatement,
  },
  {
    path: 'terms-and-conditions',
    component: TermsAndConditions,
  },
  {
    path: 'verticals',
    loadChildren: () =>
      import('./verticals/verticals-module').then((m) => m.VerticalsModule),
  },
  // {
  //   path: 'columns-consumables',
  //   component: ColumnsConsumables,
  // },
  // { path: 'columns-consumables/:company', component: CompanyDetail },

  {
    path: 'careers',
    loadChildren: () =>
      import('./careers/careers-module').then((m) => m.CareersModule),
  },
  {
    path: 'blog',
    loadChildren: () =>
      import('./blog/blog-module').then((m) => m.BlogModule),
  },
  // {
  //   path: 'blog',
  //   component: Blog,
  // },
  // { path: 'blog/:slug', component: BlogDetail },
  {
    path: 'contact-us',
    component: ContactUs,
  },
  {
    path: 'general-lab-instruments',
    component: GeneralLaboratoryInstruments,
  },
  {
    path: 'life-sciences',
    component: LifeSciences,
  },
  {
    path: 'columns-and-consumables',
    component: ColumnsAndConsumables,
  },
  { path: 'vds-optilab', component: VDSOptilab },
  { path: 'scas-sumica', component: ScasSumicaChemicalAnalysisService },
  { path: 'advion-interchim', component: AdvionInterchim },
  { path: 'biocomma', component: Biocomma },
  { path: 'sepax-technologies', component: SepaxTechnologies },
  { path: 'poly-sciences', component: PolySciences },
  { path: 'thermo-fisher-scientific', component: ThermoFisherScientific },
  { path: 'poly-lc', component: PolyLc },
  { path: 'shinwa-chemical-industries', component: ShinwaChemicalIndustries },
  { path: 'sielc-technologies', component: SielcTechnologies },
  { path: 'nano-chrom', component: NanoChrom },
  {
    path: 'uct-united-chem-technologies',
    component: UctUnitedChemTechnologies,
  },
  { path: 'search', component: Search },
  // Dynamic routes for subcategories and products
  // This will match any subcategory or product slug
  // Note: this should be the last route in the array
  {
    path: ':subcategory',
    component: SlugResolver,
  },
  {
    path: ':subcategory/:product',
    component: SlugResolver,
  },

  {
    path: '',
    component: Home
    // redirectTo: 'home',
    // pathMatch: 'full',
  },
  {
    path: '**',
    component: NotFound,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: false })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
