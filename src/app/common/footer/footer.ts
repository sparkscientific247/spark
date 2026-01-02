import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {
  downloadProfile() {
  const link = document.createElement('a');
  link.href = '/images/SSPL-Company-Profile-file.pdf';
  link.download = 'SSPL-Company-Profile-file.pdf';
  link.click();
}

}
