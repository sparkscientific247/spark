import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CareersRoutingModule } from './careers-routing-module';
import { Careers } from './careers';
import { DataAnalystIndore } from './data-analyst-indore/data-analyst-indore';
import { LaboratoryTechnicianBhopal } from './laboratory-technician-bhopal/laboratory-technician-bhopal';
import { SalesSeniorSalesExecutiveHyderabad } from './sales-senior-sales-executive-hyderabad/sales-senior-sales-executive-hyderabad';


@NgModule({
  declarations: [
     Careers,
     DataAnalystIndore,
     LaboratoryTechnicianBhopal,
     SalesSeniorSalesExecutiveHyderabad
  ],
  imports: [
    CommonModule,
    FormsModule,
    CareersRoutingModule
  ]
})
export class CareersModule { }
