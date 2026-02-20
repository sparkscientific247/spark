import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BlogRoutingModule } from './blog-routing-module';
import { OrganoidsSpheroids } from './organoids-spheroids/organoids-spheroids';



@NgModule({
  declarations: [
    OrganoidsSpheroids
  ],
  imports: [
    CommonModule,
    BlogRoutingModule
  ]
})
export class BlogModule { }
