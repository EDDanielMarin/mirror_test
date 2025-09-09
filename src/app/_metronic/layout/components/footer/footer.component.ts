import {Component, OnInit} from '@angular/core';
import {LayoutService} from '../../core/layout.service';
import {CONSTANTS} from "../../../../common/const";

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent implements OnInit {
  footerContainerCssClasses: string = '';
  currentDateStr: string = new Date().getFullYear().toString();
  LABELS = CONSTANTS.auth.messages;

  constructor(private layout: LayoutService) {
  }

  ngOnInit(): void {
    this.footerContainerCssClasses =
      this.layout.getStringCSSClasses('footerContainer');
  }
}
