import { Component } from '@angular/core';

@Component({
  selector: 'app-magnetic-hotplate-stirrer',
  standalone: false,
  templateUrl: './magnetic-hotplate-stirrer.html',
  styleUrl: './magnetic-hotplate-stirrer.scss'
})
export class MagneticHotplateStirrer {
products = [
  { image: '/images/magnetic-hotplate-stirrer/ms-h-pro-a.png', name: 'MS-H-ProA', path: 'ms-h-proa' },
  { image: '/images/magnetic-hotplate-stirrer/ms-h280-pro.png', name: 'MS-H280-Pro', path: 'ms-h280-pro' },
  { image: '/images/magnetic-hotplate-stirrer/ms-h-proplus.png', name: 'MS-H-PRO+', path: 'ms-h-proplus' },
  { image: '/images/magnetic-hotplate-stirrer/ms-h-prot.png', name: 'MS-H-ProT', path: 'ms-h-prot' },
  { image: '/images/magnetic-hotplate-stirrer/ms-h-s.png', name: 'MS-H-S', path: 'ms-h-s' },
  { image: '/images/magnetic-hotplate-stirrer/ms-h380-pro.png', name: 'MS-H380 Pro', path: 'ms-h380-pro' },
  { image: '/images/magnetic-hotplate-stirrer/ms7-h550-pro.png', name: 'MS7-H550 Pro', path: 'ms7-h550-pro' },
  { image: '/images/magnetic-hotplate-stirrer/ms7-h550-s.png', name: 'MS7-H550-S', path: 'ms7-h550-s' }
];

}
