import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GeneralLaboratoryInstruments } from './general-laboratory-instruments/general-laboratory-instruments';
import { MagneticHotplateStirrer } from './magnetic-hotplate-stirrer/magnetic-hotplate-stirrer';
import { MsHProa } from './magnetic-hotplate-stirrer/ms-h-proa/ms-h-proa';


import { LifeSciencesPage } from './life-sciences-page/life-sciences-page';
import { LifeSciences } from './life-sciences-page/life-sciences/life-sciences';
import { OdysseyXf } from './life-sciences-page/life-sciences/odyssey-xf/odyssey-xf';
import { XRad320 } from './life-sciences-page/life-sciences/x-rad320/x-rad320';

const routes: Routes = [
  {
    path: 'general-laboratory-instruments',
    component: GeneralLaboratoryInstruments,
  },
  {
    path: 'magnetic-hotplate-stirrer',
    component: MagneticHotplateStirrer,
  },
  { path: 'magnetic-hotplate-stirrer/ms-h-proa', component: MsHProa },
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
