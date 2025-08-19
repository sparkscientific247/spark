import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Careers } from './careers';
import { DataAnalystIndore } from './data-analyst-indore/data-analyst-indore';
import { LaboratoryTechnicianBhopal } from './laboratory-technician-bhopal/laboratory-technician-bhopal';
import { SalesSeniorSalesExecutiveHyderabad } from './sales-senior-sales-executive-hyderabad/sales-senior-sales-executive-hyderabad';

const routes: Routes = [
  { path: '', component: Careers },
 { path: 'sales-senior-sales-executive-hyderabad', component: SalesSeniorSalesExecutiveHyderabad },
  { path: 'data-analyst-indore', component: DataAnalystIndore },
  { path: 'laboratory-technician-bhopal', component: LaboratoryTechnicianBhopal }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CareersRoutingModule { }
