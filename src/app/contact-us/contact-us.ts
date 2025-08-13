import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import Aos from 'aos';

@Component({
  selector: 'app-contact-us',
  standalone: false,
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.scss',
})
export class ContactUs {
  contactForm: FormGroup;

  departments = [
    {
      icon: 'fa-user-group',
      title: 'Sales Team',
      description:
        'Ready to discuss your needs and find the right solutions for your business.',
      email: 'sales@bwilson.com',
      phone: '+1 (555) 456-7891',
      button: 'Contact Sales',
    },
    {
      icon: 'fa-headphones',
      title: 'Technical Support',
      description:
        'Available 24/7 to solve your technical issues and answer questions.',
      email: 'support@bwilson.com',
      phone: '+1 (800) 123-4567',
      button: 'Get Support',
    },
    {
      icon: 'fa-clipboard',
      title: 'Human Resources',
      description: 'For career opportunities and employment-related inquiries.',
      email: 'careers@bwilson.com',
      phone: '+1 (555) 456-7892',
      button: 'View Open Positions',
    },
  ];

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      fullName: ['', Validators.required],
      organization: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      country: ['', Validators.required],
      state: [''],
      phone: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[0-9]{10,15}$/), // 10–15 digits
        ],
      ],
      message: [''],
    });
  }

  //  This is the missing method
  onSubmit() {
    if (this.contactForm.valid) {
      console.log('Form Submitted:', this.contactForm.value);
      // You can send this.contactForm.value to your backend here
    } else {
      this.contactForm.markAllAsTouched();
    }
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
      window.scrollTo({ top: 0, behavior: 'smooth' }); //  Scrolls to top

      Aos.refresh(); // Ensure AOS recalculates positions after view loads
    }, 100);
  }
}
