import {Injectable} from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpHeaders,
  HttpErrorResponse,
} from '@angular/common/http';
import {Observable, tap} from 'rxjs';
import {Router} from '@angular/router';
import {
  CUSTOM_ERROR,
  DEFAULT_ERROR,
  FORBIDDEN,
  NOT_AUTHORIZATED,
  ROUTES,
  SERVER_ERROR,
  SERVER_ERROR_CODE,
  tokenLocalStorageKey
} from 'src/app/common/const';
import {ToastrService} from 'ngx-toastr';
import { SharedService } from './shared.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(
    private router: Router,
    private toastr: ToastrService,
    private sharedService: SharedService
  ) { }

  intercept(req: HttpRequest<object>, next: HttpHandler): Observable<HttpEvent<object>> {
    const token = localStorage.getItem(tokenLocalStorageKey);
    if (
      [
        ROUTES.auth.login.path,
        ROUTES.auth.newPassword.path,
        ROUTES.auth.recover.path,
        ROUTES.auth.registration.path,
      ].includes(req.url)
    ) {
      return next.handle(req);
    }

    if (token) {
      const headers = new HttpHeaders({
        Authorization: token,
      });
      req = req.clone({headers});
    }

    return next.handle(req).pipe(
      tap(
        () => {
        },
        err => {
          if (err instanceof HttpErrorResponse) {
            switch (err.status) {
              case NOT_AUTHORIZATED:
                localStorage.removeItem(tokenLocalStorageKey);
                this.router.navigate([ROUTES.auth.login.path]);
                break;
              case FORBIDDEN: {
                localStorage.removeItem(tokenLocalStorageKey);
                this.router.navigate([ROUTES.auth.login.path]);
                this.sharedService.checkError(err);
                break;
              }
              case CUSTOM_ERROR: {
                this.sharedService.checkError(err);
                break;
              }
              case SERVER_ERROR_CODE:
                this.toastr.error(SERVER_ERROR, 'Error');
                break;
              default:
                return;
            }
          }
        }
      )
    );
  }
}
