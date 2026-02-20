import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BlogRoutingModule } from './blog-routing-module';
import { OrganoidsSpheroids } from './organoids-spheroids/organoids-spheroids';
import { WesternBlotReproducibilityIssues } from './western-blot-reproducibility-issues/western-blot-reproducibility-issues';
import { UnlockingSharperWesternBlots } from './unlocking-sharper-western-blots/unlocking-sharper-western-blots';
import { AreYouLosingDataDueToDetectionSystemSaturationInYourWesternBlots } from './are-you-losing-data-due-to-detection-system-saturation-in-your-western-blots/are-you-losing-data-due-to-detection-system-saturation-in-your-western-blots';
import { PracticalTipsForReproducibleWesternBlotsEveryResearcherNeeds } from './practical-tips-for-reproducible-western-blots-every-researcher-needs/practical-tips-for-reproducible-western-blots-every-researcher-needs';
import { EssentialLabEquipmentForFoodSafetyQualityControlTesting } from './essential-lab-equipment-for-food-safety-quality-control-testing/essential-lab-equipment-for-food-safety-quality-control-testing';
import { IgniteCuriosityInTheClassroomHandsOnScienceWithReliableLabEquipment } from './ignite-curiosity-in-the-classroom-hands-on-science-with-reliable-lab-equipment/ignite-curiosity-in-the-classroom-hands-on-science-with-reliable-lab-equipment';
import { TheSolutionForYourDailyHospitalRoutine } from './the-solution-for-your-daily-hospital-routine/the-solution-for-your-daily-hospital-routine';
import { MagneticStirBarSelectionGuide } from './magnetic-stir-bar-selection-guide/magnetic-stir-bar-selection-guide';
import { ArtemisininExtraction } from './artemisinin-extraction/artemisinin-extraction';
import { HighQualityPcrSolutions } from './high-quality-pcr-solutions/high-quality-pcr-solutions';



@NgModule({
  declarations: [
    OrganoidsSpheroids,
    WesternBlotReproducibilityIssues,
    UnlockingSharperWesternBlots,
    AreYouLosingDataDueToDetectionSystemSaturationInYourWesternBlots,
    PracticalTipsForReproducibleWesternBlotsEveryResearcherNeeds,
    EssentialLabEquipmentForFoodSafetyQualityControlTesting,
    IgniteCuriosityInTheClassroomHandsOnScienceWithReliableLabEquipment,
    TheSolutionForYourDailyHospitalRoutine,
    MagneticStirBarSelectionGuide,
    ArtemisininExtraction,
    HighQualityPcrSolutions
  ],
  imports: [
    CommonModule,
    BlogRoutingModule
  ]
})
export class BlogModule { }
