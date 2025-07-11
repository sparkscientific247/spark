import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Import FormsModule here
import { RouterModule } from '@angular/router'; // ✅ Import this
import { SlickCarouselModule } from 'ngx-slick-carousel';

import { VerticalsRoutingModule } from './verticals-routing-module';
import { Verticals } from '../verticals/verticals';
import { GeneralLaboratoryInstruments } from './general-laboratory-instruments/general-laboratory-instruments';
import { MagneticHotplateStirrer } from './magnetic-hotplate-stirrer/magnetic-hotplate-stirrer';
import { MsHProa } from './magnetic-hotplate-stirrer/ms-h-proa/ms-h-proa';
import { Features } from './magnetic-hotplate-stirrer/ms-h-proa/features/features';
import { Overview } from './magnetic-hotplate-stirrer/ms-h-proa/overview/overview';
import { Specifications } from './magnetic-hotplate-stirrer/ms-h-proa/specifications/specifications';
import { MsHProPlus } from './magnetic-hotplate-stirrer/ms-h-pro-plus/ms-h-pro-plus';

@NgModule({
  declarations: [
    Verticals,
    GeneralLaboratoryInstruments,
    MagneticHotplateStirrer,
    MsHProa,
    Features,
    Overview,
    Specifications,
    MsHProPlus,

  ],
  imports: [CommonModule, FormsModule, RouterModule, VerticalsRoutingModule,
    SlickCarouselModule
  ],
})
export class VerticalsModule {}
