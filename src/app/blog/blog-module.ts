import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BlogRoutingModule } from './blog-routing-module';
import { OrganoidsSpheroids } from './organoids-spheroids/organoids-spheroids';
import { WesternBlotReproducibilityIssues } from './western-blot-reproducibility-issues/western-blot-reproducibility-issues';
import { UnlockingSharperWesternBlots } from './unlocking-sharper-western-blots/unlocking-sharper-western-blots';



@NgModule({
  declarations: [
    OrganoidsSpheroids,
    WesternBlotReproducibilityIssues,
    UnlockingSharperWesternBlots
  ],
  imports: [
    CommonModule,
    BlogRoutingModule
  ]
})
export class BlogModule { }
