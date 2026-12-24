import { Component } from '@angular/core';
import { Router } from '@angular/router';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {

  constructor(private router: Router) { }

  sendEmail(event: Event) {
    event.preventDefault();

    emailjs.sendForm(
      'service_12fup14',       // e.g., service_xxxxxx
      'template_a37pd1y',      // e.g., template_yyyyyy
      event.target as HTMLFormElement,
      '0uM-uJmPUVao0kr9M'        // e.g., public_zzzzzz
      // 'h-OgB_ZELwY6SnxLu'        // e.g., public_zzzzzz
    ).then(
      () => {
        // Navigate to Thank You page
        this.router.navigate(['/thankyou']);
        // alert('Enquiry sent successfully!');
      },
      (error) => {
        console.error('FAILED...', error);
        alert('Failed to send enquiry.');
      }
    );

    (event.target as HTMLFormElement).reset();
  }

  ngOnInit(): void {

  }

  selectedFile: any;

  // File Upload
  onFileChange(event: any) {

    const file = event.target.files[0];

    // Only PDF
    if (file.type !== 'application/pdf') {
      alert('Only PDF files allowed');
      return;
    }

    this.selectedFile = file;
  }

  // Convert File to Base64
  convertToBase64(file: File): Promise<string> {

    return new Promise((resolve, reject) => {

      const reader = new FileReader();

      reader.readAsDataURL(file);

      reader.onload = () => {
        resolve(reader.result as string);
      };

      reader.onerror = error => reject(error);

    });
  }

  scrollToSection(sectionId: string) {

    const element = document.getElementById(sectionId);

    if (element) {

      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }

}
