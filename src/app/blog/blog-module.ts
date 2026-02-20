import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BlogRoutingModule } from './blog-routing-module';
import { OrganoidsSpheroids } from './organoids-spheroids/organoids-spheroids';
import { WesternBlotReproducibilityIssues } from './western-blot-reproducibility-issues/western-blot-reproducibility-issues';
import { UnlockingSharperWesternBlots } from './unlocking-sharper-western-blots/unlocking-sharper-western-blots';
import { AreYouLosingDataDueToDetectionSystemSaturationInYourWesternBlots } from './are-you-losing-data-due-to-detection-system-saturation-in-your-western-blots/are-you-losing-data-due-to-detection-system-saturation-in-your-western-blots';
import { PracticalTipsForReproducibleWesternBlotsEveryResearcherNeeds } from './practical-tips-for-reproducible-western-blots-every-researcher-needs/practical-tips-for-reproducible-western-blots-every-researcher-needs';
import { EssentialLabEquipmentForFoodSafetyQualityControlTesting } from './essential-lab-equipment-for-food-safety-quality-control-testing/essential-lab-equipment-for-food-safety-quality-control-testing';



@NgModule({
  declarations: [
    OrganoidsSpheroids,
    WesternBlotReproducibilityIssues,
    UnlockingSharperWesternBlots,
    AreYouLosingDataDueToDetectionSystemSaturationInYourWesternBlots,
    PracticalTipsForReproducibleWesternBlotsEveryResearcherNeeds,
    EssentialLabEquipmentForFoodSafetyQualityControlTesting
  ],
  imports: [
    CommonModule,
    BlogRoutingModule
  ]
})
export class BlogModule { }
