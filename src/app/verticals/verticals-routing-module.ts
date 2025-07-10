import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { GeneralLaboratoryInstruments } from './general-laboratory-instruments/general-laboratory-instruments';
import { MagneticHotplateStirrer } from './magnetic-hotplate-stirrer/magnetic-hotplate-stirrer';
import { MsHProa } from './magnetic-hotplate-stirrer/ms-h-proa/ms-h-proa';

import { Overview } from './magnetic-hotplate-stirrer/ms-h-proa/overview/overview';
import { Features } from './magnetic-hotplate-stirrer/ms-h-proa/features/features';
import { Specifications } from './magnetic-hotplate-stirrer/ms-h-proa/specifications/specifications';

const routes: Routes = [
  {
    path: 'general-laboratory-instruments',
    component: GeneralLaboratoryInstruments
  },
  {
    path: 'magnetic-hotplate-stirrer',
    component: MagneticHotplateStirrer
  },
  {
    path: 'magnetic-hotplate-stirrer/ms-h-proa',
    component: MsHProa,
    children: [
      { path: '', component: Overview }, // default tab
      { path: 'features', component: Features },
      { path: 'specifications', component: Specifications }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class VerticalsRoutingModule {}
