import { AfterViewInit, Component, OnInit } from '@angular/core';
import Aos from 'aos';
import { Router } from '@angular/router';
import { Seo } from '../services/seo';
@Component({
  selector: 'app-careers',
  standalone: false,
  templateUrl: './careers.html',
  styleUrl: './careers.scss',
})
export class Careers implements OnInit, AfterViewInit {
  // Dropdown options
  departments = [
    'All Departments',
    'General Lab Instruments',
    'Columns & Consumables',
    'Life Sciences',
  ];

  locations = [
    'All Locations',
    'Bhopal',
    'Indore',
    'Ahmedabad',
    'Hyderabad',
    'Delhi',
    'Pune',
    'Mumbai',
    'Kolkata',
  ];

  jobTypes = [
    'All Types',
    'Full-Time',
    'Part-Time',
    'Contract',
    'Internship',
    'Remote',
    'Hybrid',
  ];

  // Default selected values
  selectedDepartment = 'All Departments';
  selectedLocation = 'All Locations';
  selectedType = 'All Types';

  // Job list
  jobs = [
    {
      title: 'Sales/ Senior Sales Executive',
      location: 'Hyderabad',
      type: 'Full-Time',
      department: 'General Lab Instruments',
      description:
        'We are looking for professionals with 2–6 years of Liquid handling instruments sales experience to manage accounts, support applications, and drive growth.',
      link: '/careers/sales-senior-sales-executive',
    },
    {
      title: 'Sales / Sr. Sales Executive',
      location: ' Mumbai',
      type: 'Full-Time ',
      department: 'General Lab Instruments',
      description:
        'We are looking for professionals with 1–3 years of lab instruments sales experience to manage accounts, conduct demos, and drive business growth.',
      link: '/careers/sales-senior-sales-executive-mumbai',
    },
    {
      title: 'Sales Executive',
      location: ' Ahmedabad',
      type: 'Full-Time ',
      department: 'General Lab Instruments',
      description:
        'We are looking for professionals with 1–3 years of lab instruments sales experience to manage accounts, conduct demos, and drive business growth.',
      link: '/careers/sales-executive-ahmedabad',
    },
    {
      title: 'Senior Sales Executive / Area Sales Manager',
      location: ' Mumbai',
      type: 'Full-Time ',
      department: 'General Lab Instruments',
      description:
        'We are looking for professionals with 3-5 years of lab instruments sales experience to manage accounts, conduct demos, and drive business growth.',
      link: '/careers/senior-sales-executive-area-sales-manager-mumbai',
    },
    {
      title: 'Sales Executive ',
      location: 'Delhi',
      type: 'Full-Time ',
      department: 'Columns & Consumables',
      description:
        'We are looking for professionals with 1–3 years of chromatography columns and consumables sales experience to manage accounts and grow business.',
      link: '/careers/sales-executive-hplc-columns-chromatography-consumables',
    },
    {
      title: 'Sales Executive',
      location: 'Pune',
      type: 'Full-Time',
      department: 'Columns & Consumables',
      description:
        'We are looking for professionals with 1–3 years of chromatography columns and consumables sales experience to manage accounts and grow business. ',
      link: '/careers/sales-executive-hplc-pune',
    },
    {
      title: 'Senior Sales Executive',
      location: 'Delhi',
      type: 'Full-Time',
      department: 'Columns & Consumables',
      description:
        'We are looking for professionals with 3 - 5 years of chromatography columns and consumables sales experience to manage accounts and grow business.',
      link: '/careers/senior-sales-executive-delhi',
    },
    {
      title: 'Senior Sales Executive',
      location: 'Pune',
      type: 'Full-Time',
      department: 'Columns & Consumables',
      description:
        'We are looking for professionals with 1- 5 years of chromatography columns and consumables sales experience to manage accounts and grow business.',
      link: '/careers/senior-sales-executive-pune',
    },
    {
      title: 'Sales Executive',
      location: 'Hyderabad',
      type: 'Full-Time',
      department: 'Life Sciences',
      description:
        'We are looking for professionals with 1–3 years of life science instrument sales experience to manage accounts, support applications, and drive growth.',
      link: '/careers/sales-executive-life-science-hyderabad',
    },
    {
      title: 'Sales Executive',
      location: 'Mumbai',
      type: 'Full-Time',
      department: 'Life Sciences',
      description:
        'We are looking for professionals with 1–3 years of life science instrument sales experience to manage accounts, support applications, and drive growth.',
      link: '/careers/sales-executive-life-science-mumbai',
    },
    {
      title: 'Sales Executive',
      location: 'Kolkata',
      type: 'Full-Time',
      department: 'Life Sciences',
      description:
        'We are looking for professionals with 1–3 years of life science instrument sales experience to manage accounts, support applications, and drive growth.',
      link: '/careers/sales-executive-life-science-kolkata',
    },
    {
      title: 'Senior Sales Executive',
      location: 'Hyderabad',
      type: 'Full-Time',
      department: 'Life Sciences',
      description:
        'We are looking for professionals with 3–5 years of life science instrument sales experience to manage accounts, support applications, and drive growth.',
      link: '/careers/senior-sales-executive-life-science-hyderabad',
    },
    {
      title: 'Senior Sales Executive',
      location: 'Kolkata',
      type: 'Full-Time',
      department: 'Life Sciences ',
      description:
        'We are looking for professionals with 3–5 years of life science instrument sales experience to manage accounts, support applications, and drive growth.',
      link: '/careers/senior-sales-executive-life-science-kolkata',
    },
    {
      title: 'Senior Sales Executive',
      location: 'Mumbai',
      type: 'Full-Time',
      department: 'Life Sciences',
      description:
        'We are looking for professionals with 3–5 years of life science instrument sales experience to manage accounts, support applications, and drive growth.',
      link: '/careers/senior-sales-executive-life-science-mumbai',
    },
  ];

  constructor(private router: Router,  private seoService: Seo
  ) {}


  ngOnInit(): void {
    // seo
    this.seoService.updateSeo(
  'Careers at Spark Scientific – Jobs in Scientific Equipment & Lab Solutions',
  'Grow your career with Spark Scientific. Explore job openings in scientific sales, technical support, product management and more within the lab equipment industry.',
  'lab careers India, scientific jobs, Spark Scientific careers, lab equipment jobs, Spark Scientific',
  'https://sparksci.in/careers'
);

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
      Aos.refresh(); // Ensure AOS recalculates positions after view loads
    }, 100);
  }

  // --- Job filtering logic ---
  get filteredJobs() {
    return this.jobs.filter((job) => {
      const matchesDepartment =
        this.selectedDepartment === 'All Departments' ||
        job.department
          .toLowerCase()
          .includes(this.selectedDepartment.toLowerCase());

      const matchesLocation =
        this.selectedLocation === 'All Locations' ||
        job.location
          .toLowerCase()
          .includes(this.selectedLocation.toLowerCase());

      const matchesType =
        this.selectedType === 'All Types' ||
        job.type.toLowerCase().includes(this.selectedType.toLowerCase());

      return matchesDepartment && matchesLocation && matchesType;
    });
  }

  // --- Navigate to job details ---
//   viewDetails(link: string) {
//     this.router.navigate([link]);
//   }
viewDetails(link: string) {
  window.location.href = link; // This reloads the page
}
}
