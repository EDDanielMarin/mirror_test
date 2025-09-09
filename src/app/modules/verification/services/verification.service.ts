import {environment} from "../../../../environments/environment";
import {Injectable} from "@angular/core";
import {HttpClient} from "@angular/common/http";
import {User} from "../../../models/auth/auth.model";
import {AuthService} from "../../auth";
import {InscriptionVerification} from "../../../models/inscription/Inscription.model";
import {
  IVerificaInscripcionDTO
} from "../../../models/inscription/Inscription-request.model";
import {Observable,} from "rxjs";
import {map} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class VerificationService {
  private API_URL = `${environment.apiUrl}/zonal`;
  private readonly user: User;

  constructor(private http: HttpClient,
              private authService: AuthService) {
    this.user = this.authService.getUser() as User;
  }

  getInscription(identification: string): Observable<InscriptionVerification> {
    const params = {
      userId: this.user.id,
      identification
    }
    return this.http.post<IVerificaInscripcionDTO>(`${this.API_URL}/getInfo`, params).pipe(
      map((response: IVerificaInscripcionDTO) => response.dinamycDataAggrementSlotLarge)
    );
  }

  savePrinter(identification?: string, inscriptionId?: number): Observable<boolean> {
    if (!identification || !inscriptionId) {
      return new Observable<boolean>(observer => {
        observer.next(false);
        observer.complete();
      });
    }
    const params = {
      userId: this.user.id,
      identification,
      inscriptionId
    }
    return this.http.post<boolean>(`${this.API_URL}/savePrinter`, params);
  }

  getUser(): User {
    return this.user;
  }

}
