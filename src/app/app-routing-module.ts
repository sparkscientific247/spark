import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { ContactUs } from './contact-us/contact-us';
import { NewsAndEvents } from './news-and-events/news-and-events';
import { Blog } from './blog/blog';
import { NotFound } from './not-found/not-found';
import { Search } from './search/search';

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
    path: 'careers',
    loadChildren: () =>
      import('./careers/careers-module').then((m) => m.CareersModule),
  },
  {
    path: 'blog',
    component: Blog,
  },
  {
    path: 'contact-us',
    component: ContactUs,
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  { path: 'search', component: Search },
  { path: '**', component: NotFound },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
