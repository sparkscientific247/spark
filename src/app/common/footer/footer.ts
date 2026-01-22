import { Component } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { NotificationService } from '../../services/notification-service';

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {
  subscriberEmail: string = '';

  constructor(private http: HttpClient,
    private notificationService: NotificationService
  ) { }

  sendEmailToSales() {
    if (!this.subscriberEmail) {
      alert('Please enter your email!');
      return;
    }

    // const formData = new FormData();
    // formData.append('email', this.subscriberEmail);
     const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    // const url = 'http://localhost/spark/php/enquiry.php';
    const url = 'https://api.sparksci.in/enquiry.php';
    this.http.post(url, { email: this.subscriberEmail }, { headers }).subscribe({
      next: (res) => {
        // alert('Thank you! Your request has been sent.');
        this.notificationService.success('Thank you! Your request has been sent.');
        this.subscriberEmail = ''; // Clear input
      },
      error: (err) => {
        console.error(err);
        // alert('Something went wrong. Please try again.');
        this.notificationService.error(err.error?.message ||err.error?.errors[0] || 'Failed to submit the form. Please try again later.');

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
