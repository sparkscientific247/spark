import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GeneralLaboratoryInstruments } from './general-laboratory-instruments/general-laboratory-instruments';
import { MagneticHotplateStirrer } from './magnetic-hotplate-stirrer/magnetic-hotplate-stirrer';
import { MsHProa } from './magnetic-hotplate-stirrer/ms-h-proa/ms-h-proa';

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
    //  path: 'magnetic-hotplate-stirrer/ms-h-proa',
      path: 'magnetic-hotplate-stirrer/ms-h-proa',
    component: MsHProa
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class VerticalsRoutingModule {}
