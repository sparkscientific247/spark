import { Component, HostListener} from '@angular/core';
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

   showButton = false;
  scrolled = false; // controls floating-contact move
  // Show button when scrolled down
  @HostListener('window:scroll', [])
  onWindowScroll() {
    const floatingDiv = document.querySelector('.floating-contact') as HTMLElement;
    const backToTopBtn = document.querySelector('.floating-contact .back-to-top') as HTMLElement;

    if (floatingDiv) {
      // Move div up by 60px when user scrolls
      floatingDiv.style.bottom = window.pageYOffset > 40 ? '80px' : '20px';
    }

    if (backToTopBtn) {
      // Show Back-to-Top button after 40px scroll
      backToTopBtn.style.display = window.pageYOffset > 40 ? 'flex' : 'none';
    }
  }


  // Scroll to top smoothly
  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

}
