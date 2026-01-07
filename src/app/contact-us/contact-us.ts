import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import Aos from 'aos';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-contact-us',
  standalone: false,
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.scss',
})
export class ContactUs {
  contactForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {
    this.contactForm = this.fb.group({
      fullName: ['', Validators.required],
      organization: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      country: ['', Validators.required],
      state: [''],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10,15}$/)]],
      message: [''],
    });
  }

  ngOnInit(): void {
    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic',
    });
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      Aos.refresh();
    }, 100);
  }

  onSubmit() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    const formData = new FormData();
    Object.keys(this.contactForm.value).forEach((key) => {
      formData.append(key, this.contactForm.value[key]);
    });

    // Post form to PHP backend
    this.http
      .post('php/formvalidation.php', formData, { responseType: 'text' })
      .subscribe({
        next: (res: any) => {
          // After successful submission, redirect to thank you page
          this.router.navigate(['/contact-us']); // Replace with your actual page
        },
        error: (err) => {
          alert('Something went wrong. Please try again.');
          console.error(err);
        },
      });
  }

  sendEmail(email: string, department: string) {
    window.location.href = `mailto:${email}?subject=Inquiry about ${department}`;
  }
}
