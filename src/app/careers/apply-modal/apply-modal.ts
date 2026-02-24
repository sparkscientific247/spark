import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NotificationService } from '../../services/notification-service';
import { ReCaptchaV3Service } from 'ng-recaptcha';
import { FormService } from '../../services/form-service';
declare var bootstrap: any;
@Component({
  selector: 'app-apply-modal',
  standalone: false,
  templateUrl: './apply-modal.html',
  styleUrl: './apply-modal.scss'
})
export class ApplyModal {
  @Input() jobTitle: string = '';  // Job title to display in modal

  applyForm: FormGroup;            // Angular form
  resumeFile: File | undefined;             // Uploaded resume file
  isLoading: boolean = false;
  constructor(private fb: FormBuilder, private http: HttpClient,
    private notificationService: NotificationService,
    private recaptchaV3Service: ReCaptchaV3Service,
    private formService: FormService
  ) {
    // Initialize the form with required validators
    this.applyForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      companyName: ['', Validators.required],
      designation: ['', Validators.required],
      department: ['', Validators.required],
      experience: ['', Validators.required],
      location: ['', Validators.required],
      state: [''],   // optional
      country: [''], // optional
      message: ['']  // optional
    });
  }

  // Handle resume file selection
  onFileChange(event: any) {
    this.resumeFile = event.target.files[0];
  }

  closeModal() {
    const modalEl = document.getElementById('applyModal');

    if (modalEl) {
      const modal =
        bootstrap.Modal.getInstance(modalEl) ||
        new bootstrap.Modal(modalEl);

      modal.hide();
    }
  }

  // Submit the form
  submitForm() {
    if (this.applyForm.invalid) {
      this.applyForm.markAllAsTouched();
      this.notificationService.error('Please fill all required fields.');
      return;
    }

    if (!this.resumeFile) {
      this.notificationService.error('Please upload your resume.');
      return;
    }
    this.isLoading = true;
    const formData = new FormData();
    Object.keys(this.applyForm.value).forEach(key => {
      formData.append(key, this.applyForm.value[key]);
    });

    formData.append('jobTitle', this.jobTitle);
    formData.append('resume', this.resumeFile);

    this.recaptchaV3Service.execute('submit').subscribe(token => {
      formData.append('captchaToken', token);
      this.formService.submitCareerForm(formData)
        .subscribe({
          next: (res: any) => {
            // alert('Application submitted successfully!');
            this.applyForm.reset();
            this.resumeFile = undefined;
            this.closeModal();
            this.isLoading = false;
            this.notificationService.success(res.message);
          },
          error: (err) => {
            // console.log('Something went wrong. Please try again.');
            this.isLoading = false;
            this.notificationService.error(err.error?.message || err.error?.errors[0] || 'Failed to submit the form. Please try again later.');
          }
        });
    });
  }
}
