import { Component, OnInit, AfterViewInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import Aos from 'aos';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Router } from '@angular/router';
import { NotificationService } from '../services/notification-service';
import { environment } from '../../environments/environment';
import { ReCaptchaV3Service } from 'ng-recaptcha';
import { FormService } from '../services/form-service';
import { Seo } from '../services/seo';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-contact-us',
  standalone: false,
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.scss',
})
export class ContactUs implements OnInit, AfterViewInit {
  contactForm: FormGroup;
  isLoading: boolean = false;
  countries: string[] = [
    'Afghanistan',
    'Albania',
    'Algeria',
    'Andorra',
    'Angola',
    'Antigua and Barbuda',
    'Argentina',
    'Armenia',
    'Australia',
    'Austria',
    'Azerbaijan',
    'Bahamas',
    'Bahrain',
    'Bangladesh',
    'Barbados',
    'Belarus',
    'Belgium',
    'Belize',
    'Benin',
    'Bhutan',
    'Bolivia',
    'Bosnia and Herzegovina',
    'Botswana',
    'Brazil',
    'Brunei',
    'Bulgaria',
    'Burkina Faso',
    'Burundi',
    'Cambodia',
    'Cameroon',
    'Canada',
    'Cape Verde',
    'Central African Republic',
    'Chad',
    'Chile',
    'China',
    'Colombia',
    'Comoros',
    'Democratic Republic of the Congo',
    'Republic of the Congo',
    'Costa Rica',
    'Croatia',
    'Cuba',
    'Cyprus',
    'Czech Republic',
    'Denmark',
    'Djibouti',
    'Dominica',
    'Dominican Republic',
    'Ecuador',
    'Egypt',
    'El Salvador',
    'Equatorial Guinea',
    'Eritrea',
    'Estonia',
    'Eswatini',
    'Ethiopia',
    'Fiji',
    'Finland',
    'France',
    'Gabon',
    'Gambia',
    'Georgia',
    'Germany',
    'Ghana',
    'Greece',
    'Grenada',
    'Guatemala',
    'Guinea',
    'Guinea-Bissau',
    'Guyana',
    'Haiti',
    'Honduras',
    'Hungary',
    'Iceland',
    'India',
    'Indonesia',
    'Iran',
    'Iraq',
    'Ireland',
    'Israel',
    'Italy',
    'Jamaica',
    'Japan',
    'Jordan',
    'Kazakhstan',
    'Kenya',
    'Kiribati',
    'North Korea',
    'South Korea',
    'Kuwait',
    'Kyrgyzstan',
    'Laos',
    'Latvia',
    'Lebanon',
    'Lesotho',
    'Liberia',
    'Libya',
    'Liechtenstein',
    'Lithuania',
    'Luxembourg',
    'Madagascar',
    'Malawi',
    'Malaysia',
    'Maldives',
    'Mali',
    'Malta',
    'Marshall Islands',
    'Mauritania',
    'Mauritius',
    'Mexico',
    'Micronesia',
    'Moldova',
    'Monaco',
    'Mongolia',
    'Montenegro',
    'Morocco',
    'Mozambique',
    'Myanmar',
    'Namibia',
    'Nauru',
    'Nepal',
    'Netherlands',
    'New Zealand',
    'Nicaragua',
    'Niger',
    'Nigeria',
    'North Macedonia',
    'Norway',
    'Oman',
    'Pakistan',
    'Palau',
    'Palestine',
    'Panama',
    'Papua New Guinea',
    'Paraguay',
    'Peru',
    'Philippines',
    'Poland',
    'Portugal',
    'Qatar',
    'Romania',
    'Russia',
    'Rwanda',
    'Saint Kitts and Nevis',
    'Saint Lucia',
    'Saint Vincent and the Grenadines',
    'Samoa',
    'San Marino',
    'Sao Tome and Principe',
    'Saudi Arabia',
    'Senegal',
    'Serbia',
    'Seychelles',
    'Sierra Leone',
    'Singapore',
    'Slovakia',
    'Slovenia',
    'Solomon Islands',
    'Somalia',
    'South Africa',
    'South Sudan',
    'Spain',
    'Sri Lanka',
    'Sudan',
    'Suriname',
    'Sweden',
    'Switzerland',
    'Syria',
    'Taiwan',
    'Tajikistan',
    'Tanzania',
    'Thailand',
    'Timor-Leste',
    'Togo',
    'Tonga',
    'Trinidad and Tobago',
    'Tunisia',
    'Turkey',
    'Turkmenistan',
    'Tuvalu',
    'Uganda',
    'Ukraine',
    'United Arab Emirates',
    'United Kingdom',
    'United States',
    'Uruguay',
    'Uzbekistan',
    'Vanuatu',
    'Venezuela',
    'Vietnam',
    'Yemen',
    'Zambia',
    'Zimbabwe',
    'Holy See (Vatican City)',
  ];

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private notificationService: NotificationService,
    private recaptchaV3Service: ReCaptchaV3Service,
    private formService: FormService,
    private router: Router,
    private seoService: Seo,
    private titleService: Title,
    private metaService: Meta,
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

  // ngOnInit(): void {
  //   this.seo.setCanonical('https://sparksci.in/contact-us');
  //   console.log('ContactUs component initialized', environment.apiUrl);
  //   Aos.init({
  //     duration: 1000,
  //     once: true,
  //     mirror: true,
  //     easing: 'ease-out-cubic',
  //   });
  // }

  ngOnInit(): void {
    this.titleService.setTitle(
      'Contact Spark Scientific | Scientific Instruments Supplier India',
    );

    this.metaService.updateTag({
      name: 'description',
      content:
        'Contact Spark Scientific for laboratory instruments, HPLC consumables, life sciences solutions and diagnostic products. Reach our team for enquiries and support.',
    });

    this.metaService.updateTag({
      name: 'keywords',
      content:
        'Contact Spark Scientific, Laboratory Instruments, Scientific Instruments Supplier, HPLC Consumables',
    });

    this.metaService.updateTag({
      property: 'og:title',
      content: 'Contact Spark Scientific',
    });

    this.metaService.updateTag({
      property: 'og:description',
      content:
        'Get in touch with Spark Scientific for scientific instruments and laboratory solutions.',
    });

    this.metaService.updateTag({
      property: 'og:url',
      content: 'https://sparksci.in/contact-us',
    });

    this.metaService.updateTag({
      property: 'og:type',
      content: 'website',
    });

    this.metaService.updateTag({
      name: 'robots',
      content: 'index, follow',
    });

    Aos.init({
      duration: 1000,
      once: true,
      mirror: true,
      easing: 'ease-out-cubic',
    });
  }

  onSubmit() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }
    this.isLoading = true;
    this.recaptchaV3Service.execute('submit').subscribe((token) => {
      this.formService
        .submitContactForm({ ...this.contactForm.value, captchaToken: token })
        .subscribe({
          next: (res: any) => {
            this.isLoading = false;
            this.contactForm.reset();
            this.notificationService.success(res.message);
          },
          error: (err) => {
            this.notificationService.error(
              err.error?.message ||
                err.error?.errors[0] ||
                'Failed to submit the form. Please try again later.',
            );
            // console.error(err.error?.errors[0] || err);
            this.isLoading = false;
          },
        });
    });
  }

  sendEmail(email: string, department: string) {
    window.location.href = `mailto:${email}?subject=Inquiry about ${department}`;
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      Aos.refresh(); // Refresh AOS after view loads
    }, 100);
  }
}
