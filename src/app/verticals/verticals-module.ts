import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Import FormsModule here
import { RouterModule } from '@angular/router'; //  Import this
import { SlickCarouselModule } from 'ngx-slick-carousel';

import { VerticalsRoutingModule } from './verticals-routing-module';
import { Verticals } from '../verticals/verticals';
import { LifeSciencesPage } from './life-sciences-page/life-sciences-page';
import { LifeSciences } from './life-sciences-page/life-sciences/life-sciences';
import { OdysseyXf } from './life-sciences-page/life-sciences/odyssey-xf/odyssey-xf';
import { XRad320 } from './life-sciences-page/life-sciences/x-rad320/x-rad320';
import { MagneticHotplateStirrer } from './magnetic-hotplate-stirrer/magnetic-hotplate-stirrer';
import { GeneralLaboratoryInstruments } from './general-laboratory-instruments/general-laboratory-instruments';

@NgModule({
  declarations: [
    Verticals,
    LifeSciencesPage,
    LifeSciences,
    OdysseyXf,
    XRad320,
    MagneticHotplateStirrer,
    GeneralLaboratoryInstruments

  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    VerticalsRoutingModule,
    SlickCarouselModule,
  ],
})
export class VerticalsModule {}
