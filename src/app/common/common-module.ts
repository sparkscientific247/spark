import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CompanyProfileModal } from './company-profile-modal/company-profile-modal';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DownloadBrochureModal } from './download-brochure-modal/download-brochure-modal';


@NgModule({
  declarations: [
    Header,
    Footer,
    CompanyProfileModal,
    DownloadBrochureModal
  ],
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    MatProgressSpinnerModule
  ],
  exports: [
    Header,
    Footer,
    DownloadBrochureModal
  ]
})
export class CustomCommonModule { }
