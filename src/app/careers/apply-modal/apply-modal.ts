import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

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

  constructor(private fb: FormBuilder, private http: HttpClient) {
    // Initialize the form with required validators
    this.applyForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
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

  // Close the modal manually
 closeModal() {
  const modal = document.getElementById('applyModal');

  if (modal) {
    modal.classList.remove('show');
    modal.style.display = 'none';
  }

  // ✅ VERY IMPORTANT: enable background scroll
  document.body.classList.remove('modal-open');
  document.body.style.overflow = 'auto';

  // ✅ Remove all backdrops (safe)
  document.querySelectorAll('.modal-backdrop')
    .forEach(el => el.remove());
}


  // Submit the form
  submitForm() {
    if (this.applyForm.invalid) {
      this.applyForm.markAllAsTouched();
      alert('Please fill all required fields.');
      return;
    }

    if (!this.resumeFile) {
      alert('Please upload your resume.');
      return;
    }

    const formData = new FormData();
    Object.keys(this.applyForm.value).forEach(key => {
      formData.append(key, this.applyForm.value[key]);
    });
    formData.append('jobTitle', this.jobTitle);
    formData.append('resume', this.resumeFile);

    // const url = 'http://localhost/spark/php/career.php';
    const url = 'https://api.sparksci.in/career.php';
    this.http.post(url, formData)
      .subscribe({
        next: () => {
          // alert('Application submitted successfully!');
          this.applyForm.reset();
          this.resumeFile = undefined;
          this.closeModal();
        },
        error: () => console.log('Something went wrong. Please try again.')
      });
  }
}
