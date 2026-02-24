import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NotificationService } from '../../services/notification-service';
import { environment } from '../../../environments/environment';
import { ReCaptchaV3Service } from 'ng-recaptcha';
import { FormService } from '../../services/form-service';
import { MatDialogRef } from '@angular/material/dialog';
declare var bootstrap: any;
@Component({
  selector: 'app-download-brochure-modal',
  standalone: false,
  templateUrl: './download-brochure-modal.html',
  styleUrl: './download-brochure-modal.scss'
})
export class DownloadBrochureModal {
  readonly dialogRef = inject(MatDialogRef<DownloadBrochureModal>);

  isLoading: boolean = false;
  companyProfileForm: FormGroup;

  constructor(private fb: FormBuilder,
    private notificationService: NotificationService,
    private recaptchaV3Service: ReCaptchaV3Service,
    private formService: FormService
  ) {
    this.companyProfileForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      companyName: ['', Validators.required],
      city: [''],
    });
  }

  closeModal(success: boolean = false) {
    this.dialogRef.close(success);
  }

  // Submit the form
  submitForm() {
    if (this.companyProfileForm.invalid) {
      this.companyProfileForm.markAllAsTouched();
      alert('Please fill all required fields.');
      return;
    }
    this.isLoading = true;


    const url = environment.apiUrl + '/companyProfile.php';
    this.recaptchaV3Service.execute('submit').subscribe(token => {
      this.formService.companyProfileRequest({ ...this.companyProfileForm.value, title: 'Download Brochure', captchaToken: token })
        .subscribe({
          next: (res: any) => {
            // alert('Application submitted successfully!');
            this.companyProfileForm.reset();
            this.closeModal(true);
            this.isLoading = false;
            this.notificationService.success(res.message);
          },
          error: (err) => {
            // console.log('Something went wrong. Please try again.');
            this.isLoading = false;
            this.notificationService.error(err.error?.message || err.error?.errors?.[0] || 'Failed to submit the form. Please try again later.');

          }
        });
    });
  }
}
