import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { GeneralLaboratoryInstruments } from './general-laboratory-instruments/general-laboratory-instruments';
import { MagneticHotplateStirrer } from './magnetic-hotplate-stirrer/magnetic-hotplate-stirrer';
import { MsHProa } from './magnetic-hotplate-stirrer/ms-h-proa/ms-h-proa';
import { MsHProPlus } from './magnetic-hotplate-stirrer/ms-h-pro-plus/ms-h-pro-plus';
import { Overview as MsHProPlusOverview } from './magnetic-hotplate-stirrer/ms-h-pro-plus/overview/overview';
import { Features as MsHProPlusFeatures } from './magnetic-hotplate-stirrer/ms-h-pro-plus/features/features';
import { Specifications as MsHProPlusSpecifications } from './magnetic-hotplate-stirrer/ms-h-pro-plus/specifications/specifications';
import { Hotplates } from './magnetic-hotplate-stirrer/hotplates/hotplates';
import { LifeSciencesPage } from './life-sciences-page/life-sciences-page';
import { LifeSciences } from './life-sciences-page/life-sciences/life-sciences';
import { Hp550S } from './magnetic-hotplate-stirrer/hotplates/hp550-s/hp550-s';
import { OdysseyXf } from './life-sciences-page/life-sciences/odyssey-xf/odyssey-xf';
import { ColumnsConsumables } from './columns-consumables/columns-consumables';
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
  {
    path: 'columns-consumables',
    component: ColumnsConsumables,
  },
  {
    path: 'hotplates',
    component: Hotplates,
  },
  {
    path: 'hotplates/hp550-s',
    component: Hp550S,
  },
  {
    path: 'magnetic-hotplate-stirrer/ms-h-proa',
    component: MsHProa,
  },
  {
    path: 'magnetic-hotplate-stirrer/ms-h-pro-plus',
    component: MsHProPlus,
    children: [
      { path: '', component: MsHProPlusOverview },
      { path: 'features', component: MsHProPlusFeatures },
      { path: 'specifications', component: MsHProPlusSpecifications },
    ],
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
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class VerticalsRoutingModule {}
