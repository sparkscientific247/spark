import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FormService {
  baseUrl: string = environment.apiUrl
  headers = new HttpHeaders({
    'Content-Type': 'application/json'
  });

  constructor(
    private http: HttpClient
  ) { }

  submitContactForm(formData: any) {
    const url = `${this.baseUrl}/index.php`;
    return this.http.post(url, formData, { headers: this.headers });
  }

  submitCareerForm(formData: any) {
    const url = `${this.baseUrl}/career.php`;
    return this.http.post(url, formData);
  }

  sendMail(emailData: any) {
    const url = `${this.baseUrl}/enquiry.php`;
    return this.http.post(url, emailData, { headers: this.headers });
  }

  companyProfileRequest(formData: any) {
    const url = `${this.baseUrl}/companyProfile.php`;
    return this.http.post(url, formData, { headers: this.headers });
  }
}
