import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { GeneralLaboratoryInstruments } from './general-laboratory-instruments/general-laboratory-instruments';
import { MagneticHotplateStirrer } from './magnetic-hotplate-stirrer/magnetic-hotplate-stirrer';

import { MsHProa } from './magnetic-hotplate-stirrer/ms-h-proa/ms-h-proa';
import { Overview as MsHProaOverview } from './magnetic-hotplate-stirrer/ms-h-proa/overview/overview';
import { Features as MsHProaFeatures } from './magnetic-hotplate-stirrer/ms-h-proa/features/features';
import { Specifications as MsHProaSpecifications } from './magnetic-hotplate-stirrer/ms-h-proa/specifications/specifications';

import { MsHProPlus } from './magnetic-hotplate-stirrer/ms-h-pro-plus/ms-h-pro-plus';
import { Overview as MsHProPlusOverview } from './magnetic-hotplate-stirrer/ms-h-pro-plus/overview/overview';
import { Features as MsHProPlusFeatures } from './magnetic-hotplate-stirrer/ms-h-pro-plus/features/features';
import { Specifications as MsHProPlusSpecifications } from './magnetic-hotplate-stirrer/ms-h-pro-plus/specifications/specifications';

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
      { path: '', component: MsHProaOverview },
      { path: 'features', component: MsHProaFeatures },
      { path: 'specifications', component: MsHProaSpecifications }
    ]
  },
  {
    path: 'magnetic-hotplate-stirrer/ms-h-pro-plus',
    component: MsHProPlus,
    children: [
      { path: '', component: MsHProPlusOverview },
      { path: 'features', component: MsHProPlusFeatures },
      { path: 'specifications', component: MsHProPlusSpecifications }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class VerticalsRoutingModule {}
