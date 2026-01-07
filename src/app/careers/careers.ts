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
    'HPLC Columns & Chromatography Consumables',
    'Life Science Products',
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
      title: 'Sales Executive / Senior Sales Executive',
      location: ' Mumbai',
      type: 'Full-Time ',
      department: 'General Lab Instruments',
      description:
        'Spark Scientific Pvt. Ltd. is a trusted distributor and solutions provider of advanced laboratory and analytical equipment across academic, research, pharmaceutical, and industrial sectors. We partner with globally ',
      link: '/careers/sales-senior-sales-executive-mumbai',
    },
    {
      title: ' Sales Executive – General Lab Instruments',
      location: ' Ahmedabad',
      type: 'Full-Time ',
      department: 'General Lab Instruments',
      description:
        'Spark Scientific Pvt. Ltd. is a trusted distributor and solutions provider of advanced laboratory and analytical ',
      link: '/careers/sales-executive-ahmedabad',
    },
    {
      title: 'Senior Sales Executive / Area Sales Manager',
      location: ' Mumbai',
      type: 'Full-Time ',
      department: 'General Lab Instruments',
      description:
        'Spark Scientific Pvt. Ltd. is a trusted distributor and solutions provider of advanced laboratory and analytical ',
      link: '/careers/senior-sales-executive-area-sales-manager-mumbai',
    },
    {
      title: 'Sales Executive – HPLC Columns & Chromatography Consumables',
      location: 'Delhi',
      type: 'Full-Time ',
      department: ' HPLC Columns & Chromatography Consumables',
      description:
        'Spark Scientific Pvt. Ltd. is a trusted distributor and solutions provider of analytical instruments, HPLC ',
      link: '/careers/sales-executive-hplc-columns-chromatography-consumables',
    },
    {
      title: 'Sales Executive – HPLC Columns & Chromatography Consumables',
      location: 'Pune',
      type: 'Full-Time',
      department: 'HPLC Columns & Chromatography Consumables',
      description:
        'Spark Scientific Pvt. Ltd. is a trusted distributor and solutions provider of analytical instruments, HPLC ',
      link: '/careers/sales-executive-hplc-pune',
    },
    {
      title:
        'Senior Sales Executive – HPLC Columns & Chromatography Consumables',
      location: 'Delhi',
      type: 'Full-Time',
      department: 'HPLC Columns & Chromatography Consumables',
      description:
        'Spark Scientific Pvt. Ltd. is a trusted distributor and solutions provider of analytical instruments, HPLC ',
      link: '/careers/senior-sales-executive-delhi',
    },
    {
      title:
        'Senior Sales Executive – HPLC Columns & Chromatography Consumables',
      location: 'Pune',
      type: 'Full-Time',
      department: 'HPLC Columns & Chromatography Consumables',
      description:
        'Spark Scientific Pvt. Ltd. is a leading distributor of analytical instruments, HPLC columns, ',
      link: '/careers/senior-sales-executive-pune',
    },
    {
      title: 'Sales Executive – Life Science Products (1–3 Years)',
      location: 'Hyderabad',
      type: 'Full-Time',
      department: 'Life Science Products',
      description:
        'Spark Scientific Pvt. Ltd. is a fast-growing supplier of life science instruments, molecular biology equipment,',
      link: '/careers/sales-executive-life-science-hyderabad',
    },
    {
      title: 'Sales Executive – Life Science Products  (1–3 Years)',
      location: 'Mumbai',
      type: 'Full-Time',
      department: 'Life Science Products',
      description:
        'Spark Scientific Pvt. Ltd. is a fast-growing supplier of life science instruments, molecular biology equipment, ',
      link: '/careers/sales-executive-life-science-mumbai',
    },
    {
      title: 'Sales Executive – Life Science Products (1–3 Years)',
      location: 'Kolkata',
      type: 'Full-Time',
      department: 'Life Science Products',
      description:
        'Spark Scientific Pvt. Ltd. is a fast-growing supplier of life science instruments, molecular biology equipment, ',
      link: '/careers/sales-executive-life-science-kolkata',
    },
    {
      title: 'Senior Sales Executive – Life Science Products (3–5 Years)',
      location: 'Hyderabad',
      type: 'Full-Time',
      department: 'Life Science Products',
      description:
        'Spark Scientific Pvt. Ltd. is a fast-growing supplier of life science instruments, molecular biology equipment, ',
      link: '/careers/senior-sales-executive-life-science-hyderabad',
    },
    {
      title: 'Senior Sales Executive – Life Science Products (3–5 Years)',
      location: 'Kolkata (East India Region)',
      type: 'Full-Time',
      department: 'Life Science Instruments ',
      description:
        'Spark Scientific Pvt. Ltd. is a leading distributor and solutions provider of life science instruments, molecular biology equipment, and advanced laboratory imaging systems across India.',
      link: '/careers/senior-sales-executive-life-science-kolkata',
    },
    {
      title: 'Senior Sales Executive – Life Science Products (3–5 Years)',
      location: 'Mumbai',
      type: 'Full-Time',
      department: 'Life Science Instruments ',
      description:
        'Spark Scientific Pvt. Ltd. is a fast-growing organization specializing in advanced life science instruments, molecular biology equipment, and laboratory imaging systems.',
      link: '/careers/senior-sales-executive-life-science-mumbai',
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
