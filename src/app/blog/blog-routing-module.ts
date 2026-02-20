import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Blog } from './blog';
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

const routes: Routes = [
    {
        path: '',
        component: Blog
    },
    {
        path: 'organoids-and-spheroids-powerful-3D-cell-culture-models-revolutionizing-modern-biology',
        component: OrganoidsSpheroids
    },
    {
        path: 'western-blot-reproducibility-issues-why-results-vary-and-how-to-address-them',
        component: WesternBlotReproducibilityIssues
    },
    {
        path: 'unlocking-sharper-western-blots-how-digital-imaging-delivers-superior-results',
        component: UnlockingSharperWesternBlots
    },
    {
        path: 'are-you-losing-data-due-to-detection-system-saturation-in-your-western-blots',
        component: AreYouLosingDataDueToDetectionSystemSaturationInYourWesternBlots
    },
    {
        path: '10-practical-tips-for-reproducible-western-blots-every-researcher-needs',
        component: PracticalTipsForReproducibleWesternBlotsEveryResearcherNeeds
    },
    {
        path: 'essential-lab-equipment-for-food-safety-quality-control-testing',
        component: EssentialLabEquipmentForFoodSafetyQualityControlTesting
    },
    {
        path: 'ignite-curiosity-in-the-classroom-hands-on-science-with-reliable-lab-equipment',
        component: IgniteCuriosityInTheClassroomHandsOnScienceWithReliableLabEquipment
    },
    {
        path: 'the-solution-for-your-daily-hospital-routine-reliable-lab-equipment-that-saves-time-improves-accuracy',
        component: TheSolutionForYourDailyHospitalRoutine
    },
    {
        path: 'magnetic-stir-bar-selection-guide-pick-the-perfect-one-to-transform-your-lab-mixing',
        component: MagneticStirBarSelectionGuide
    },
    {
        path: 'artemisinin-extraction-complete-lab-process-guide-for-indian-researchers-pharma-teams',
        component: ArtemisininExtraction
    },
    {
        path: 'high-quality-pcr-solutions-a-complete-workflow-guide-for-reliable-dna-analysis',
        component: HighQualityPcrSolutions
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class BlogRoutingModule { }