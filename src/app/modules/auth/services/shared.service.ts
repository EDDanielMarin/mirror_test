import { HttpErrorResponse } from '@angular/common/http';
import { Injectable, OnDestroy } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Subscription } from 'rxjs';
import { DEFAULT_ERROR, ERROR_MESSAGES, NOT_ALLOWED, NOT_LOADING, SERVER_ERROR } from 'src/app/common/const';

@Injectable({
  providedIn: 'root',
})
export class SharedService implements OnDestroy {
  protected unsubscribe: Subscription[] = [];

  constructor(private toastr: ToastrService) {}

  validateEcuadorianIdentification(identification: string) {
    let counter = 0;
    let accumulator = 0;
    let instance = 0;
    try {
      if (identification != null && identification != '' && identification.length === 10) {
        for (counter = 1; counter <= 9; counter++) {
          if (counter % 2 != 0) {
            instance = parseInt(identification.substring(counter - 1, counter)) * 2;
            if (instance > 9) instance -= 9;
          }
          else instance = parseInt(identification.substring(counter - 1, counter));
          accumulator += instance;
        }
        while (accumulator > 0)
          accumulator -= 10;
        return parseInt(identification.substring(9, 10)) == (accumulator * -1);
      } else
        return;
    } catch (e) {
      console.error(e);
      return false;
    }
  }

  checkError(error: HttpErrorResponse): string {
    let errorMessage: string = '';
    const body = error.error;
    let state = 0;
    let option: string = '';
    let type: string = '';
    if (error.status === 504) {
      errorMessage = SERVER_ERROR;
      return errorMessage;
    } else if (error.status === 401) {
      errorMessage = NOT_ALLOWED;
      state = 1;
    }
    if (body?.codigoError) {
      option = body.codigoError;
      type = body?.tipo;
      state = 1;
      const message = ERROR_MESSAGES[option] || option;
      errorMessage = message.length <= 3 ? DEFAULT_ERROR : message;
    }
    if (state === 0) {
      errorMessage = NOT_LOADING;
    }
    switch(type) {
      case 'warning': 
        this.toastr.warning(errorMessage, 'Atención');
        break;
      case 'info':
        this.toastr.info(errorMessage, 'Información');
        break;
      case 'error': 
      default:
        this.toastr.error(errorMessage, 'Error');
        break;
    }
    
    return errorMessage;
  }

  ngOnDestroy() {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }
}
