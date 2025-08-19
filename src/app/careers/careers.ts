import { AfterViewInit, Component, OnInit } from '@angular/core';
import Aos from 'aos';
import { Router } from '@angular/router';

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
      title: 'Sales/Senior Sales Executive',
      location: 'Hyderabad, TS',
      type: 'Full-Time ',
      department: 'General Lab Instruments',
      description:
        'Spark Scientific Pvt. Ltd. is seeking a dynamic and motivated Sales/Senior Sales Executive for the Hyderabad region.',
      link: '/careers/sales-senior-sales-executive-hyderabad',
    },
    {
      title: 'Data Analyst',
      location: 'Indore, MP',
      type: 'Full-Time ',
      department: 'Columns & Consumables',
      description:
        'Spark Scientific Pvt. Ltd. is seeking a dynamic and motivated Sales/Senior Sales Executive for the Hyderabad region.',
      link: '/careers/data-analyst-indore',
    },
    {
      title: 'Laboratory Technician',
      location: 'Bhopal, MP',
      type: 'Full-Time ',
      department: 'Life Sciences',
      description:
        'Spark Scientific Pvt. Ltd. is seeking a dynamic and motivated Sales/Senior Sales Executive for the Hyderabad region.',
      link: '/careers/laboratory-technician-bhopal',
    },
    {
      title: 'Sales/Senior Sales Executive',
      location: 'Hyderabad, TS',
      type: 'Full-Time ',
      department: 'General Lab Instruments',
      description:
        'Spark Scientific Pvt. Ltd. is seeking a dynamic and motivated Sales/Senior Sales Executive for the Hyderabad region.',
      link: '/careers/sales-senior-sales-executive-hyderabad',
    },
    {
      title: 'Data Analyst',
      location: 'Indore, MP',
      type: 'Full-Time ',
      department: 'Columns & Consumables',
      description:
        'Spark Scientific Pvt. Ltd. is seeking a dynamic and motivated Sales/Senior Sales Executive for the Hyderabad region.',
      link: '/careers/data-analyst-indore',
    },
    {
      title: 'Laboratory Technician',
      location: 'Bhopal, MP',
      type: 'Full-Time ',
      department: 'Life Sciences',
      description:
        'Spark Scientific Pvt. Ltd. is seeking a dynamic and motivated Sales/Senior Sales Executive for the Hyderabad region.',
      link: '/careers/laboratory-technician-bhopal',
    },
  ];

  constructor(private router: Router) {}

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
  viewDetails(link: string) {
    this.router.navigate([link]);
  }
}
