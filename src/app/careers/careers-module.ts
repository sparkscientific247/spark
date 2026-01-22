import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CareersRoutingModule } from './careers-routing-module';
import { Careers } from './careers';
import { SalesSeniorSalesExecutiveMumbai } from './sales-senior-sales-executive-mumbai/sales-senior-sales-executive-mumbai';
import { SalesExecutiveAhmedabad } from './sales-executive-ahmedabad/sales-executive-ahmedabad';
import { SeniorSalesExecutiveAreaSalesManagerMumbai } from './senior-sales-executive-area-sales-manager-mumbai/senior-sales-executive-area-sales-manager-mumbai';
import { ApplyModal } from './apply-modal/apply-modal';

import { ReactiveFormsModule } from '@angular/forms';
import { SalesExecutiveHplcColumnsChromatographyConsumables } from './sales-executive-hplc-columns-chromatography-consumables/sales-executive-hplc-columns-chromatography-consumables';
import { SalesExecutiveHplcPune } from './sales-executive-hplc-pune/sales-executive-hplc-pune';
import { SeniorSalesExecutiveDelhi } from './senior-sales-executive-delhi/senior-sales-executive-delhi';
import { SeniorSalesExecutivePune } from './senior-sales-executive-pune/senior-sales-executive-pune';
import { SalesExecutiveLifeScienceHyderabad } from './sales-executive-life-science-hyderabad/sales-executive-life-science-hyderabad';
import { SalesExecutiveLifeScienceKolkata } from './sales-executive-life-science-kolkata/sales-executive-life-science-kolkata';
import { SalesExecutiveLifeScienceMumbai } from './sales-executive-life-science-mumbai/sales-executive-life-science-mumbai';
import { SeniorSalesExecutiveLifeScienceHyderabad } from './senior-sales-executive-life-science-hyderabad/senior-sales-executive-life-science-hyderabad';
import { SeniorSalesExecutiveLifeScienceMumbai } from './senior-sales-executive-life-science-mumbai/senior-sales-executive-life-science-mumbai';
import { SeniorSalesExecutiveLifeScienceKolkata } from './senior-sales-executive-life-science-kolkata/senior-sales-executive-life-science-kolkata';
import { SalesSeniorSalesExecutive } from './sales-senior-sales-executive/sales-senior-sales-executive';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
@NgModule({
  declarations: [
     Careers,
     SalesSeniorSalesExecutiveMumbai,
     SalesExecutiveAhmedabad,
     SeniorSalesExecutiveAreaSalesManagerMumbai,
     ApplyModal,
     SalesExecutiveHplcColumnsChromatographyConsumables,
     SalesExecutiveHplcPune,
     SeniorSalesExecutiveDelhi,
     SeniorSalesExecutivePune,
     SalesExecutiveLifeScienceHyderabad,
     SalesExecutiveLifeScienceKolkata,
     SalesExecutiveLifeScienceMumbai,
     SeniorSalesExecutiveLifeScienceHyderabad,
     SeniorSalesExecutiveLifeScienceMumbai,
     SeniorSalesExecutiveLifeScienceKolkata,
     SalesSeniorSalesExecutive
  ],
  imports: [
    CommonModule,
    FormsModule,
    CareersRoutingModule,
    ReactiveFormsModule,
    MatProgressSpinnerModule
  ]
})
export class CareersModule { }
