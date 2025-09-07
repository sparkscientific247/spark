import { Component, Input, OnChanges } from '@angular/core';

@Component({
  selector: 'app-enquiry-form',
  standalone: false,
  templateUrl: './enquiry-form.html',
  styleUrl: './enquiry-form.scss'
})
export class EnquiryForm implements OnChanges {

  @Input() modalTitle: string = 'Enquire Now';
  @Input() product: any;

  ngOnChanges(changes: any): void {
    // console.log(this.product, changes);
  }
}
