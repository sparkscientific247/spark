import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Careers } from './careers';
import { SalesSeniorSalesExecutiveMumbai } from './sales-senior-sales-executive-mumbai/sales-senior-sales-executive-mumbai';
import { SalesExecutiveAhmedabad } from './sales-executive-ahmedabad/sales-executive-ahmedabad';
import { SeniorSalesExecutiveAreaSalesManagerMumbai } from './senior-sales-executive-area-sales-manager-mumbai/senior-sales-executive-area-sales-manager-mumbai';
import { ApplyModal } from './apply-modal/apply-modal';
import { SalesExecutiveHplcColumnsChromatographyConsumables } from './sales-executive-hplc-columns-chromatography-consumables/sales-executive-hplc-columns-chromatography-consumables';
import { SalesExecutiveHplcPune } from './sales-executive-hplc-pune/sales-executive-hplc-pune';
import { SeniorSalesExecutiveDelhi } from './senior-sales-executive-delhi/senior-sales-executive-delhi';
import { SeniorSalesExecutivePune } from './senior-sales-executive-pune/senior-sales-executive-pune';
import { SalesExecutiveLifeScienceHyderabad } from './sales-executive-life-science-hyderabad/sales-executive-life-science-hyderabad';
import { SalesExecutiveLifeScienceMumbai } from './sales-executive-life-science-mumbai/sales-executive-life-science-mumbai';
import { SeniorSalesExecutiveLifeScienceHyderabad } from './senior-sales-executive-life-science-hyderabad/senior-sales-executive-life-science-hyderabad';
import { SeniorSalesExecutiveLifeScienceMumbai } from './senior-sales-executive-life-science-mumbai/senior-sales-executive-life-science-mumbai';
import { SeniorSalesExecutiveLifeScienceKolkata } from './senior-sales-executive-life-science-kolkata/senior-sales-executive-life-science-kolkata';
import { SalesSeniorSalesExecutive } from './sales-senior-sales-executive/sales-senior-sales-executive';
import { SalesExecutiveLifeScienceKolkata } from './sales-executive-life-science-kolkata/sales-executive-life-science-kolkata';

const routes: Routes = [
  { path: '', component: Careers },
  {
    path: 'senior-sales-executive-life-science-mumbai',
    component: SeniorSalesExecutiveLifeScienceMumbai,
  },
   {
    path: 'sales-senior-sales-executive',
    component: SalesSeniorSalesExecutive,
  },
     {
    path: 'sales-executive-life-science-kolkata',
    component: SalesExecutiveLifeScienceKolkata,
  },
  {
    path: 'senior-sales-executive-life-science-kolkata',
    component: SeniorSalesExecutiveLifeScienceKolkata,
  },
  {
    path: 'sales-executive-life-science-hyderabad',
    component: SalesExecutiveLifeScienceHyderabad,
  },
  {
    path: 'sales-executive-life-science-mumbai',
    component: SalesExecutiveLifeScienceMumbai,
  },
  {
    path: 'senior-sales-executive-life-science-hyderabad',
    component: SeniorSalesExecutiveLifeScienceHyderabad,
  },

  {
    path: 'sales-executive-hplc-columns-chromatography-consumables',
    component: SalesExecutiveHplcColumnsChromatographyConsumables,
  },
  {
    path: 'sales-senior-sales-executive-mumbai',
    component: SalesSeniorSalesExecutiveMumbai,
  },
  { path: 'sales-executive-ahmedabad', component: SalesExecutiveAhmedabad },
  {
    path: 'senior-sales-executive-area-sales-manager-mumbai',
    component: SeniorSalesExecutiveAreaSalesManagerMumbai,
  },
  { path: 'sales-executive-hplc-pune', component: SalesExecutiveHplcPune },
  {
    path: 'senior-sales-executive-delhi',
    component: SeniorSalesExecutiveDelhi,
  },
  { path: 'senior-sales-executive-pune', component: SeniorSalesExecutivePune },
  {
    path: 'apply-modal',
    component: ApplyModal,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CareersRoutingModule {}
