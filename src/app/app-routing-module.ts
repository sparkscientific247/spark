import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { ContactUs } from './contact-us/contact-us';
import { NewsAndEvents } from './news-and-events/news-and-events';
import { Blog } from './blog/blog';
import { NotFound } from './not-found/not-found';
import { Search } from './search/search';
import { SlugResolver } from './slug-resolver/slug-resolver';
import { GeneralLaboratoryInstruments } from './general-laboratory-instruments/general-laboratory-instruments/general-laboratory-instruments';
import { BlogDetail } from './blog-detail/blog-detail';
import { ColumnsConsumables } from './columns-consumables/columns-consumables';
import { CompanyDetail } from './company-detail/company-detail';
import { LifeSciences } from './general-laboratory-instruments/life-sciences/life-sciences';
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

const routes: Routes = [
  {
    path: 'home',
    component: Home,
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
    component: Blog,
  },
  { path: 'blog/:slug', component: BlogDetail },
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
  {
    path: 'brand/shodex',
    component: Shodex,
  },
  {
    path: 'brand/macharey-nagel',
    component: MachareyNagel,
  },
  {
    path: 'brand/biocomma',
    component: Biocomma,
  },
  {
    path: 'brand/poly-lc',
    component: PolyLc,
  },
  {
    path: 'brand/thermo-fisher-scientifi',
    component: ThermoFisherScientific,
  },
  {
    path: 'brand/poly-sciences',
    component: PolySciences,
  },
  {
    path: 'brand/sepax-technologies',
    component: SepaxTechnologies,
  },
  {
    path: 'brand/vds-optilab',
    component: VDSOptilab,
  },
  {
    path: 'brand/shinwa-chemical-industries',
    component: ShinwaChemicalIndustries,
  },
  {
    path: 'brand/scas-sumica-chemical-analysis-service',
    component: ScasSumicaChemicalAnalysisService,
  },
  {
    path: 'brand/advion-interchim',
    component: AdvionInterchim,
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
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: '**',
    component: NotFound,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
