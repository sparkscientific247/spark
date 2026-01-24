import { Component } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { NotificationService } from '../../services/notification-service';
import { FormService } from '../../services/form-service';

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {
  subscriberEmail: string = '';

  constructor(private http: HttpClient,
    private notificationService: NotificationService,
    private formService: FormService
  ) { }

  sendEmailToSales() {
    if (!this.subscriberEmail) {
      this.notificationService.error('Please enter your email!');
      return;
    }

    this.formService.sendMail({ email: this.subscriberEmail }).subscribe({
      next: (res: any) => {
        // alert('Thank you! Your request has been sent.');
        this.notificationService.success(res.message);
        this.subscriberEmail = ''; // Clear input
      },
      error: (err) => {
        // console.error(err);
        // alert('Something went wrong. Please try again.');
        this.notificationService.error(err.error?.message || err.error?.errors[0] || 'Failed to submit the form. Please try again later.');
      }
    });
  }
  downloadProfile() {
    const link = document.createElement('a');
    link.href = '/images/SSPL-Company-Profile-file.pdf';
    link.download = 'SSPL-Company-Profile-file.pdf';
    link.click();
  }

}
