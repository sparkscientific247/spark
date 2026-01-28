import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NotificationService } from '../../services/notification-service';
import { environment } from '../../../environments/environment';
import { ReCaptchaV3Service } from 'ng-recaptcha';
import { FormService } from '../../services/form-service';
declare var bootstrap: any;
@Component({
  selector: 'app-download-brochure-modal',
  standalone: false,
  templateUrl: './download-brochure-modal.html',
  styleUrl: './download-brochure-modal.scss'
})
export class DownloadBrochureModal {
isLoading: boolean = false;
  companyProfileForm: FormGroup;

  constructor(private fb: FormBuilder,
    private http: HttpClient,
    private notificationService: NotificationService,
    private recaptchaV3Service: ReCaptchaV3Service,
    private formService: FormService
  ) {
    this.companyProfileForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      companyName: [''],
      city: [''],
    });
  }

  closeModal() {
    const modalEl = document.getElementById('downloadBrochureModal');

    if (modalEl) {
      const modal =
        bootstrap.Modal.getInstance(modalEl) ||
        new bootstrap.Modal(modalEl);

      modal.hide();
    }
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
      this.formService.companyProfileRequest({ ...this.companyProfileForm.value, captchaToken: token })
        .subscribe({
          next: (res: any) => {
            // alert('Application submitted successfully!');
            this.companyProfileForm.reset();
            this.downloadProfile();
            this.closeModal();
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

  downloadProfile() {
    const link = document.createElement('a');
    link.href = '/images/SSPL-Company-Profile-file.pdf';
    link.download = 'SSPL-Company-Profile-file.pdf';
    link.click();
  }
}
