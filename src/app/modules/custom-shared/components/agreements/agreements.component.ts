import {Component, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild} from '@angular/core';
import {ModalComponent} from "../../../../_metronic/partials/layout/modals/modal/modal.component";
import {ModalConfig} from "../../../../_metronic/partials/layout/modals/modal.config";
import {Program, User} from "../../../../models/auth/auth.model";
import {ProgramInterceptor} from "../../../auth/services/program.interceptor";

@Component({
  selector: 'app-agreements',
  templateUrl: './agreements.component.html',
  styleUrl: './agreements.component.scss'
})
export class AgreementsComponent implements OnInit, OnChanges {
  @Input() user: User;
  @ViewChild('modal') private modalComponent: ModalComponent;
  @Input() content!: string
  @Input() onCloseCallback: any
  @Input() labelCheckbox: string;
  @Input() modalTitle: string;
  @Input() program: Program;
  modalConfig: ModalConfig = {
    modalTitle: '',
    closeButtonLabel: 'ACEPTAR',
    disableCloseButton: () => {
      return !this.agreed;
    },
    hideDismissButton(): boolean {
      return true;
    },
    shouldClose: async () => {
      await this.onClose()
      return true
    }
  };
  agreed = false
  ngOnInit(): void {
    if(this.modalTitle){
      this.modalConfig.modalTitle = this.modalTitle
    }
  }

  formatTerms() {
    if (!this.content) return
    this.content = this.content
      .replace(/{{FULL_NAME}}/g, `${this.user.name} ${this.user.lastName}`)
      .replace(/{{IDENTIFICATION}}/g, this.user.identification)
      .replace(/{{CURRENT_PATH}}/g, this.program.path)
  }

  async openModal() {
    return this.modalComponent?.open('xl');
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['content']) {
      this.formatTerms();
      setTimeout(() => {
        this.openModal()
      }, 100);
    }
  }

  async onClose() {
    if (this.onCloseCallback) {
      await this.onCloseCallback()
    }
    return true
  }
}
