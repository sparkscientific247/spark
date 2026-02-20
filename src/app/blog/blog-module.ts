import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BlogRoutingModule } from './blog-routing-module';
import { OrganoidsSpheroids } from './organoids-spheroids/organoids-spheroids';
import { WesternBlotReproducibilityIssues } from './western-blot-reproducibility-issues/western-blot-reproducibility-issues';



@NgModule({
  declarations: [
    OrganoidsSpheroids,
    WesternBlotReproducibilityIssues
  ],
  imports: [
    CommonModule,
    BlogRoutingModule
  ]
})
export class BlogModule { }
