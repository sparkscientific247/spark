import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Import FormsModule here
import { RouterModule } from '@angular/router'; //  Import this
import { SlickCarouselModule } from 'ngx-slick-carousel';

import { VerticalsRoutingModule } from './verticals-routing-module';
import { Verticals } from '../verticals/verticals';
import { GeneralLaboratoryInstruments } from './general-laboratory-instruments/general-laboratory-instruments';
import { MagneticHotplateStirrer } from './magnetic-hotplate-stirrer/magnetic-hotplate-stirrer';
import { MsHProa } from './magnetic-hotplate-stirrer/ms-h-proa/ms-h-proa';
import { MsHProPlus } from './magnetic-hotplate-stirrer/ms-h-pro-plus/ms-h-pro-plus';
import { Hotplates } from './magnetic-hotplate-stirrer/hotplates/hotplates';
import { LifeSciencesPage } from './life-sciences-page/life-sciences-page';
import { LifeSciences } from './life-sciences-page/life-sciences/life-sciences';
import { Hp550S } from './magnetic-hotplate-stirrer/hotplates/hp550-s/hp550-s';
import { OdysseyXf } from './life-sciences-page/life-sciences/odyssey-xf/odyssey-xf';
import { ColumnsConsumables } from './columns-consumables/columns-consumables';
import { XRad320 } from './life-sciences-page/life-sciences/x-rad320/x-rad320';

@NgModule({
  declarations: [
    Verticals,
    GeneralLaboratoryInstruments,
    MagneticHotplateStirrer,
    MsHProa,
    MsHProPlus,
    Hotplates,
    Hp550S,
    LifeSciencesPage,
    LifeSciences,
    OdysseyXf,
    ColumnsConsumables,
    XRad320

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
