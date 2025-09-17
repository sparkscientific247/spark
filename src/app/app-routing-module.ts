import { NgModule } from '@angular/core';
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
import { LifeSciencesPage } from './life-sciences-page/life-sciences-page';
import { LifeSciences } from './life-sciences-page/life-sciences/life-sciences';
import { OdysseyXf } from './life-sciences-page/life-sciences/odyssey-xf/odyssey-xf';
import { XRad320 } from './life-sciences-page/life-sciences/x-rad320/x-rad320';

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
  {
    path: 'life-sciences-page',
    component: LifeSciencesPage,
  },

  {
    path: 'life-sciences-page/life-sciences/:brand',
    component: LifeSciences,
  },

  {
    path: 'life-sciences-page/life-sciences/li-cor/odyssey-xf',
    component: OdysseyXf,
  },
  {
    path: 'life-sciences-page/life-sciences/precision/x-rad320',
    component: XRad320,
  },
  {
    path: 'columns-consumables',
    component: ColumnsConsumables,
  },
  { path: 'columns-consumables/:company', component: CompanyDetail },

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
