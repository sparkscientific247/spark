import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Careers } from './careers/careers';
import { ContactUs } from './contact-us/contact-us';
import { GeneralLabInstruments } from './vertical/general-lab-instruments/general-lab-instruments';
import { HealthCare } from './vertical/health-care/health-care';
HealthCare;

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
    path: 'vertical/general-lab-instruments',
    component: GeneralLabInstruments,
  },
  {
     path: 'vertical/health-care',
    component: HealthCare,
  },
  {
    path: 'careers',
    component: Careers,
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
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
