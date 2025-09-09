import {Injectable} from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
} from '@angular/common/http';
import {Observable} from 'rxjs';
import {applicationLocalStorageKey} from "../../../common/const";


@Injectable()
export class ProgramInterceptor implements HttpInterceptor {
  constructor() { }

  intercept(req: HttpRequest<object>, next: HttpHandler): Observable<HttpEvent<object>> {
    const application = localStorage.getItem(applicationLocalStorageKey);
    if (!application) {
      return next.handle(req);
    }
    const cloned = req.clone({
      setHeaders: {
        'X-Application': application
      }
    });
    return next.handle(cloned);
  }
}
