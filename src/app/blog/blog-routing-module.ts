import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Blog } from './blog';
import { OrganoidsSpheroids } from './organoids-spheroids/organoids-spheroids';
import { WesternBlotReproducibilityIssues } from './western-blot-reproducibility-issues/western-blot-reproducibility-issues';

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
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class BlogRoutingModule { }