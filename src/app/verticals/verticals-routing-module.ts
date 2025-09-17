import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';


import { LifeSciencesPage } from './life-sciences-page/life-sciences-page';
import { LifeSciences } from './life-sciences-page/life-sciences/life-sciences';
import { OdysseyXf } from './life-sciences-page/life-sciences/odyssey-xf/odyssey-xf';
import { XRad320 } from './life-sciences-page/life-sciences/x-rad320/x-rad320';

const routes: Routes = [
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
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class VerticalsRoutingModule {}
