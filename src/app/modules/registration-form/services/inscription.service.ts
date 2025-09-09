import {environment} from "../../../../environments/environment";
import {EventEmitter, Injectable} from "@angular/core";
import {HttpClient} from "@angular/common/http";
import {ILoginRequestDTO, User} from "../../../models/auth/auth.model";
import {AuthService} from "../../auth";
import {ConvertUserPipe} from 'src/app/pipes/convert-user.pipe';
import {Inscription} from "../../../models/inscription/Inscription.model";
import {
  DetalleParametro, ICatalogo, IInscriptionRequestDTO
} from "../../../models/inscription/Inscription-request.model";
import {BehaviorSubject, forkJoin, Observable, tap} from "rxjs";
import {map} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class InscriptionService {
  private API_URL = `${environment.apiUrl}/inscripcion`;
  private readonly user: User;
  private readonly auth: ILoginRequestDTO;

  private inscriptionSubject = new BehaviorSubject<IInscriptionRequestDTO | null>(null);
  inscription$ = this.inscriptionSubject.asObservable();
  inscriptionUpdated = new EventEmitter<void>();

  constructor(private http: HttpClient,
              private authService: AuthService,
              private convertUserPipe: ConvertUserPipe,) {
    this.user = this.authService.getUser() as User;
    this.auth = this.authService.getUserAuth(this.user?.identification, '');
  }

  getUserInformation(): Observable<Inscription> {
    return this.http.post<IInscriptionRequestDTO>(`${this.API_URL}/getInfo`, this.auth).pipe(
      tap((data: IInscriptionRequestDTO) => {
        this.inscriptionSubject.next(data);
        this.inscriptionUpdated.emit();
      }),
      map((data: IInscriptionRequestDTO) => this.mapToInscription(data))
    );
  }


  saveInscription(partial: Partial<Inscription>, step: number): Observable<boolean> {
    const params = this.formatPartialInscription(partial, step)
    return this.http.post<boolean>(`${this.API_URL}/getPut`, params).pipe(
      tap(() => {
        this.inscriptionSubject.next(params);
        this.inscriptionUpdated.emit();
      })
    );
  }

  validateInscription(): Observable<{ qrCode: string }> {
    const userParam = this.convertUserPipe.reverseTransform(this.user);
    return this.http.post<IInscriptionRequestDTO>(`${this.API_URL}/validaI`, userParam).pipe(
      map((data: IInscriptionRequestDTO) => ({ qrCode: data.qr }))    );
  }

  acceptTermsAndConditions(): Promise<boolean> {
    const loginDTO = this.convertUserPipe.reverseTransform(this.user);
    return new Promise((resolve, reject) => {
      forkJoin([
        this.http.post<boolean>(`${this.API_URL}/putAcuerdos`, loginDTO),
        this.http.post<boolean>(`${this.API_URL}/tyc`, loginDTO)
      ]).subscribe({
        next: ([agreements, tyc]) => {
          if (agreements && tyc) {
            resolve(true);
          } else {
            reject(false);
          }
        },
        error: () => {
          reject(false);
        }
      })
    })
  }

  private mapToInscription(data: IInscriptionRequestDTO): Inscription {
    return {
      id: '',
      personalInformation: {
        firstName: data.nombres,
        lastName: data.apellidos,
        fullName: data.nombreCompleto,
        identification: data.usuarioLogueado?.identificacion || '',
        dateOfBirth: data.fechaNacimiento ,
        maritalStatus: data.estadoCivil,
        gender: data.sexo,
        genderIdentity: data.genero?.toString(),
        nationality: {
          id: data.nacionalidad?.id,
          name: data.nacionalidad?.nombre
        },
      },
      inscriptionInformation: {
        acceptedTermsAndConditions: data.inscripcion && data.inscripcion.fechaAceptacionCondiciones !== null,
        qrCode: data.qr,
        addressZonalCoordination: data.dinamycDataAggrementSlot?.addressZonalCoordination || '',
        cooperatorName: data.dinamycDataAggrementSlot?.nameBidder || '',
        budgetCertification1: data.dinamycDataAggrementSlot?.budgetCertification1 || '',
        budgetCertification2: data.dinamycDataAggrementSlot?.budgetCertification2 || '',
        budgetAmount1: data.dinamycDataAggrementSlot?.budgetAmount1 || 0,
        budgetAmount2: data.dinamycDataAggrementSlot?.budgetAmount2 || 0,
        budgetDate1: data.dinamycDataAggrementSlot?.budgetDate1 || '',
        budgetDate2: data.dinamycDataAggrementSlot?.budgetDate2 || '',
        currentDate: data.dinamycDataAggrementSlot?.currentDate || '',
        coordinationZonal: data.dinamycDataAggrementSlot?.coordinationZonal || '',
        pointAttention: data.dinamycDataAggrementSlot?.pointAttention || '',
      },
      contactInformation: {
        province: data.provincia?.nombre,
        city: data.canton?.nombre,
        town: data.parroquia?.nombre,
        neighborhood: data.inscripcion?.barrioSector || '',
        mainStreet: data.inscripcion?.callePrincipal || '',
        secondaryStreet: data.inscripcion?.calleSecundaria || '',
        reference: data.inscripcion?.numCasa || '',
        email: data.email,
        homePhone: data.inscripcion?.telefono || '',
        cellPhone: data.inscripcion?.celular || '',
        country: data.inscripcion?.paisReside || ''
      },
      ethnicSelfId: {
        id: data.etnia?.idString || '',
        name: data.etnia?.nombre || '',
        auxCode: data.etnia?.codigoAuxiliar || ''
      },
      currentStep: data.inscripcion?.paramIns || 0,
      programInformation: {
        institution: {
          id: data.institucion?.id || '',
          name: data.institucion?.nombre || '',
          auxCode: data.institucion?.codigoAuxiliar || '',
        },
        zone: {
          id: data.programa?.id || '',
          name: data.programa?.nombre ||  data.inscripcion?.nombrePr || '',
          auxCode: data.programa?.codigoAuxiliar || ''
        }
      }
    };
  }


  formatPartialInscription(partial: Partial<Inscription>, step: number): IInscriptionRequestDTO {
    let inscriptionRequestDTO: IInscriptionRequestDTO = {} as IInscriptionRequestDTO;
    this.inscription$.subscribe((data) => {
      if (data) {
        inscriptionRequestDTO = { ...data };
      }
    });
    inscriptionRequestDTO.inscripcion.paramIns = step - 1;
    switch (step) {
      case 1:
        inscriptionRequestDTO.genero = {
          id: partial.personalInformation?.genderIdentity,
        } as unknown as DetalleParametro
        break;
      case 2:
        const contactInfo = partial.contactInformation;
        inscriptionRequestDTO.email = partial.contactInformation?.email || '';
        inscriptionRequestDTO.residencia = partial.contactInformation?.country || '';
        inscriptionRequestDTO.canton = {
          idString: partial.contactInformation?.city,
          nombre: partial.contactInformation?.city
        } as unknown as ICatalogo;
        inscriptionRequestDTO.provincia = {
          codigoAuxiliar: partial.contactInformation?.province,
          nombre: partial.contactInformation?.province
        } as unknown as ICatalogo;
        inscriptionRequestDTO.parroquia = {
          idString: partial.contactInformation?.town,
          nombre: partial.contactInformation?.town
        } as unknown as ICatalogo;
        inscriptionRequestDTO.inscripcion = {
          ...inscriptionRequestDTO?.inscripcion || {},
          telefono: contactInfo?.homePhone || '' ,
          celular: contactInfo?.cellPhone || '',
          barrioSector: contactInfo?.neighborhood || '',
          callePrincipal: contactInfo?.mainStreet || '',
          numCasa: contactInfo?.reference || '',
          calleSecundaria: contactInfo?.secondaryStreet || '',
          paisReside: contactInfo?.country || ''
        }
        break;
      case 3:
        inscriptionRequestDTO.etnia = {
          idString: partial.ethnicSelfId?.id || '',
          nombre: partial.ethnicSelfId?.name || ''
        } as unknown as ICatalogo;
        break;
      case 4:
        inscriptionRequestDTO.institucion ={
          id: partial.programInformation?.institution?.id || '',
          nombre: partial.programInformation?.institution?.name
        } as unknown as ICatalogo;
        inscriptionRequestDTO.programa = {
          id: partial.programInformation?.zone?.id,
          nombre: partial.programInformation?.zone?.name
        } as unknown as ICatalogo;
        inscriptionRequestDTO.tituloUniversitario = partial.programInformation?.certification || '';
        inscriptionRequestDTO.experienciaPrompting = partial.programInformation?.experience || '';
        inscriptionRequestDTO.organizacion = partial.programInformation?.organization || 'NA';
        break;
      default:
        break;
    }
    return inscriptionRequestDTO;
  }
}
