import {Component, Input, OnChanges, OnInit, SimpleChanges} from '@angular/core';
import {Inscription} from "../../../../models/inscription/Inscription.model";
import {DomSanitizer, SafeUrl} from "@angular/platform-browser";
import {HttpClient} from "@angular/common/http";
import {ProgramService} from "../../../auth/services/pogram.service";
import {ProgramsKey} from "../../../../common/const";

@Component({
  selector: 'app-resolution-template',
  templateUrl: './resolution-template.component.html',
  styleUrl: './resolution-template.component.scss'
})
export class ResolutionTemplateComponent implements OnInit, OnChanges {
  @Input() inscription!: Inscription;
  qrSrc: SafeUrl;
  signSrc: SafeUrl;


  constructor(private sanitizer: DomSanitizer, private http: HttpClient, private  programService: ProgramService) {
  }

  ngOnInit() {
    this.loadAllImages()
  }

  get program() {
    return this.programService.getCurrentProgram()?.key;
  }

  get qrCode() {
    return this.inscription?.inscriptionInformation?.qrCode
  }

  //TODO: Centralize function loadAllImages and loadImage
  loadAllImages() {
    const imageLoadPromises = [
      this.loadImage('assets/media/logos/sign.jpg').then((url) => (this.signSrc = url)),
    ];

    return Promise.all(imageLoadPromises)
  }
  //TODO: Centralize function loadAllImages and loadImage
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


  ngOnChanges(changes: SimpleChanges) {
    if (changes['inscription']) {
      if (this.inscription.inscriptionInformation.qrCode) {
        this.loadAllImages().then()
      }
    }
  }

  get insNumber() {
    const input = this.inscription?.inscriptionInformation?.qrCode;
    const match = input.match(/Ins:(\d+)/);
    if (match) {
      return match[1]
    }
    return null
  }

  print() {
    this.loadAllImages().then(() => {
      const printContent = document.getElementById('resolution')?.innerHTML;
      const WindowPrt = window.open('', '', 'width=800,height=600');

      if (WindowPrt && printContent) {
        WindowPrt.document.write(`
      <html>
        <head>
          <title></title>
          <style>
            @page {
              size: A4;
              margin: 4.5rem;
            }
            body {
              font-family: Arial, sans-serif;
              font-size: 12px;
              margin: 0;
              padding: 0;
            }
            h2 {
              text-align: center;
              font-size: 14px;
              margin-bottom: 1rem;
            }
            p {
              text-align: justify;
              font-size: 11px;
              line-height: 1.5;
              margin: 0.5rem 0;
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
      }
    })
  }

  generateQR($event: SafeUrl) {
    this.qrSrc = $event;
  }

  protected readonly ProgramsKey = ProgramsKey;
}
