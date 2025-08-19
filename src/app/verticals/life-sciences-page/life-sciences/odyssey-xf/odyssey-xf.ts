import { Component, AfterViewInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import Aos from 'aos';
declare var $: any;
@Component({
  selector: 'app-odyssey-xf',
  standalone: false,
  templateUrl: './odyssey-xf.html',
  styleUrl: './odyssey-xf.scss',
})
export class OdysseyXf implements AfterViewInit {
  activeTab: string = 'overview';
  activeBtn: string = 'demo';

  proteinImages = [
    {
      img: 'images/Life-Sciences-PRECISION/Odyssey-XF/glycoprotein.webp',
      title: 'Glycoprotein Staining',
      description:
        'Detect and multiplex a variety of glycoprotein interactions.',
    },
    {
      img: 'images/Life-Sciences-PRECISION/Odyssey-XF/nucleic-acid-gel-imaging.webp',
      title: 'Nucleic Acid Gel Imaging',
      description: 'Label, visualize, and analyze in-gel DNA or RNA abundance.',
    },
    {
      img: 'images/Life-Sciences-PRECISION/Odyssey-XF/fc-chemi-data.webp',
      title: 'Fluorescent Gel Staining',
      description:
        'Quickly assess protein purity and detect degradation products.',
    },
    {
      img: 'images/Life-Sciences-PRECISION/Odyssey-XF/qwb.webp',
      title: 'Quantitative Western Blots',
      description:
        'Multiplex, detect, and precisely quantify changes in target protein expression.',
    },
    {
      img: 'images/Life-Sciences-PRECISION/Odyssey-XF/fp-card.webp',
      title: 'Chemiluminescent Western Blots',
      description:
        'Capture digital images of enzymatic reactions to detect and visualize protein abundance.',
    },
    {
      img: 'images/Life-Sciences-PRECISION/Odyssey-XF/protein-array.webp',
      title: 'Protein Arrays',
      description:
        'Rapidly assess protein abundance or modification state in many samples at once.',
    },
    {
      img: '/images/Life-Sciences-PRECISION/Odyssey-XF/coomassie-red-gel.webp',
      title: 'Fluorescent Proteins',
      description:
        'Label, quantify, and visualize protein expression, protein localization, and cells, tissues, organs, and whole organisms.',
    },
  ];
 productList = [
    {
      icon: '/odyssey-dlx.svg',
      title: 'Odyssey DLx ',
      link: '',
    },
    {
      icon: '/Odyssey-XF.svg',
      title: 'Odyssey XF ',
      link: '/Odyssey-XF',
    },
    {
      icon: '/C-Digit.svg',
      title: 'C-Digit ',
      link: '/it',
    },
    {
      icon: '/C-Digit.svg',
      title: 'D-Digit ',
      link: '/D-Digit',
    },
    {
      icon: '/Pearl-Trilogy.svg',
      title: 'Pearl Trilogy',
      link: '/Pearl-Trilogy',
    },
    {
      icon: '/Odyssey-M.svg',
      title: 'Odyssey M',
      link: '/Odyssey-M',
    },
    {
      icon: '/Reagents.svg',
      title: 'Reagents',
      link: '/Reagents',
    },
    {
      icon: '/Accessories.svg',
      title: 'Accessories ',
      link: '/Accessories ',
    },

  ];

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
      Aos.refresh(); // Recalculate AOS after view init
    }, 100);
    $('.protein-slider').slick({
      slidesToShow: 3,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 3000,
      arrows: true,
      dots: false,
      prevArrow: '<button class="slick-prev slick-arrow"><</button>',
      nextArrow: '<button class="slick-next slick-arrow">></button>',
      responsive: [
        { breakpoint: 992, settings: { slidesToShow: 2 } },
        { breakpoint: 768, settings: { slidesToShow: 1 } },
      ],
    });
    // Initialize Slick sliders
    $('.main-slider').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      fade: true,
      asNavFor: '.thumb-slider',
    });

    $('.thumb-slider').slick({
      slidesToShow: 4,
      slidesToScroll: 1,
      asNavFor: '.main-slider',
      dots: false,
      centerMode: false,
      focusOnSelect: true,
      arrows: true,
      prevArrow: '<button class="slick-prev slick-arrow"><</button>',
      nextArrow: '<button class="slick-next slick-arrow">></button>',
    });
    // Our Products section slider
    $('.product-slider').slick({
      slidesToShow: 4,
      slidesToScroll: 3,
      autoplay: true,
      autoplaySpeed: 3000, // wait 3 seconds before sliding
      speed: 1000, // animation takes 1 second
      arrows: true,
      dots: true,
      prevArrow: '<button class="slick-prev slick-arrow"><</button>',
      nextArrow: '<button class="slick-next slick-arrow">></button>',
      responsive: [
        { breakpoint: 992, settings: { slidesToShow: 3 } },
        { breakpoint: 768, settings: { slidesToShow: 2 } },
        { breakpoint: 576, settings: { slidesToShow: 1 } },
      ],
    });
  }

  scrollTo(section: string): void {
    this.activeTab = section;
    const element = document.getElementById(section);
    if (element) {
      const yOffset = -80; // <-- 90px margin from top
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }

  setActiveBtn(button: string): void {
    this.activeBtn = button;
  }
}
