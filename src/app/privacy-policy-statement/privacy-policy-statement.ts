import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-privacy-policy-statement',
  standalone: false,
  templateUrl: './privacy-policy-statement.html',
  styleUrl: './privacy-policy-statement.scss'
})
export class PrivacyPolicyStatement  implements OnInit {

  ngOnInit(): void {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth' // optional
    });
  }
}
