import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Blog } from './blog';
import { OrganoidsSpheroids } from './organoids-spheroids/organoids-spheroids';

const routes: Routes = [
    {
        path: '',
        component: Blog
    },
    {
        path: 'organoids-and-spheroids-powerful-3D-cell-culture-models-revolutionizing-modern-biology',
        component: OrganoidsSpheroids
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class BlogRoutingModule { }