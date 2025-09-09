import {Component, Input, OnChanges, OnInit, SimpleChanges} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {DomSanitizer, SafeUrl} from "@angular/platform-browser";
import {InscriptionVerification} from "../../../models/inscription/Inscription.model";
import {User} from "../../../models/auth/auth.model";

@Component({
  selector: 'app-contract-template',
  templateUrl: './contract-template.component.html',
  styleUrl: './contract-template.component.scss'
})
export class ContractTemplateComponent implements OnInit, OnChanges {

  @Input() inscription: InscriptionVerification | null = null;
  @Input() user: User
  logo1 = '/assets/media/logos/logo1.png';
  logo2 = '/assets/media/logos/logo2.png';
  logo3 = '/assets/media/logos/ecuador.png';

  src1: SafeUrl = '';
  src2: SafeUrl = '';
  src3: SafeUrl = '';
  formatOfDate = 'dd/MM/yyyy';

  constructor(private http: HttpClient, private sanitizer: DomSanitizer) {
  }

  ngOnInit() {

  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['inscription'] && this.inscription) {
      this.inscription = changes['inscription'].currentValue;
      this.loadAllImages().then();
    }
  }

  loadAllImages() {
    const imageLoadPromises = [
      this.loadImage(this.logo1).then((url) => (this.src1 = url)),
      this.loadImage(this.logo2).then((url) => (this.src2 = url)),
      this.loadImage(this.logo3).then((url) => (this.src3 = url)),
    ];

    return Promise.all(imageLoadPromises)
  }

  private loadImage(imagePath: string): Promise<SafeUrl> {
    return new Promise((resolve, reject) => {
      this.http.get(imagePath, {responseType: 'blob'}).subscribe({
        next: (blob) => {
          const url = this.sanitizer.bypassSecurityTrustUrl(URL.createObjectURL(blob));
          const img = new Image();
          img.onload = () => resolve(url);
          img.onerror = (err) => reject(err);
          img.src = URL.createObjectURL(blob);
        },
        error: (err) => reject(err),
      });
    });
  }

  printContract() {
    this.loadAllImages().then(() => {
      const contractElement = document.getElementById('contract');
      if (!contractElement) return;
      const printContent = contractElement.innerHTML
      const WindowPrt = window.open('', '', 'width=800,height=600');
      if (WindowPrt && printContent) {
        WindowPrt.document.write(`
      <html>
        <head>
         <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>CONTRATO_${this.inscription?.scholarIdentification}</title>
          <style>
              @page {
                size: A4;
                margin: 4.5rem;
              }

              body {
                font-family: Calibri, sans-serif;
                font-size: 12px;
                margin: 0;
                padding: 0;
              }

              @media print {
                @page {
                    margin: 20mm 20mm;
                }
                @page:first {
                    margin-top: 5mm;
                }

               @page:last {
                  margin-bottom: 5mm;
              }

              .content-print {
                  text-align: justify;
                }
              }
            </style>
        </head>
        <body onload="window.print(); window.close();">
          ${printContent}
        </body>
      </html>
    `);

        WindowPrt.document.close();
        WindowPrt.focus();
        WindowPrt.print();
        WindowPrt.close();
      }
    })
  }
}
