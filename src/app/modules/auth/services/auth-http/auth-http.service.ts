import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../../environments/environment';
import { AccountUser, CheckUser, ICambioClaveDTO, ILoginDTO, ILoginRequestDTO, ITipoDocumentoDTO, IUsuarioXIESDTO } from '../../../../models/auth/auth.model';

@Injectable({
  providedIn: 'root',
})
export class AuthHTTPService {

  private API_URL = environment.apiUrl;

  constructor(private http: HttpClient) {}

  login(userCredentials: ILoginRequestDTO): Observable<any> {
    const notFoundError = new Error('Not Found');
    return this.http.post<ILoginDTO>(`${this.API_URL}/user/getLogin`, userCredentials).pipe(
          map((result: ILoginDTO) => {
            if (!result.usuarioDTO.token) {
              return notFoundError;
            }
            return result;
          }),
        );
  }

  getEmailFromIdentification(user: IUsuarioXIESDTO): Observable<IUsuarioXIESDTO> {
    return this.http.post<IUsuarioXIESDTO>(`${this.API_URL}/user/getInfoCambioClave`, user);
  }

  sendEmail(user: ICambioClaveDTO): Observable<ICambioClaveDTO> {
    return this.http.post<ICambioClaveDTO>(`${this.API_URL}/user/enviarCorreoCambioClave`, user);
  }

  getDocumentTypes(process: string): Observable<ITipoDocumentoDTO[]> {
    return this.http.get<ITipoDocumentoDTO[]>(`${this.API_URL}/user/getTiposIdentificacion?ppp=${process}`)
  }

  checkUser(user: CheckUser): Observable<AccountUser> {
    return this.http.post<AccountUser>(`${this.API_URL}/account/isValidUser`, user)
  }

  createPin(user: IUsuarioXIESDTO): Observable<IUsuarioXIESDTO> {
    return this.http.post<IUsuarioXIESDTO>(`${this.API_URL}/account/sendPin`, user)
  }

  createAccount(user: IUsuarioXIESDTO): Observable<IUsuarioXIESDTO> {
    return this.http.post<IUsuarioXIESDTO>(`${this.API_URL}/account/createAccount`, user)
  }

  changePassword(passwordData: ICambioClaveDTO): Observable<ICambioClaveDTO> {
    return this.http.post<ICambioClaveDTO>(`${this.API_URL}/user/cambiarClave`, passwordData);
  }
}
