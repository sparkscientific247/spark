import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { VerticalsRoutingModule } from './verticals-routing-module';
import { Verticals } from '../verticals/verticals';
import { GeneralLaboratoryInstruments } from './general-laboratory-instruments/general-laboratory-instruments';
import { MagneticHotplateStirrer } from './magnetic-hotplate-stirrer/magnetic-hotplate-stirrer';
import { MsHProa } from './magnetic-hotplate-stirrer/ms-h-proa/ms-h-proa';


@NgModule({
  declarations: [
    Verticals,
    GeneralLaboratoryInstruments,
    MagneticHotplateStirrer,
    MsHProa
  ],
  imports: [
    CommonModule,
    VerticalsRoutingModule
  ]
})
export class VerticalsModule { }
