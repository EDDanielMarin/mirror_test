import { Injectable, Pipe, PipeTransform } from '@angular/core';
import { ILoginDTO, User } from '../models/auth/auth.model';

@Pipe({
  name: 'convertUser',
  pure: true
})
@Injectable({
   providedIn: 'root'
})
export class ConvertUserPipe implements PipeTransform {

  transform(value: ILoginDTO): User {
    return {
      email: value.usuarioDTO.email,
      identification: value.usuarioDTO.identificacion,
      ip: value.ip,
      lastName: this.titleCase(value.usuarioDTO.apellidos),
      name: this.titleCase(value.usuarioDTO.name),
      browser: value.navegador,
      period: value.constantesDTO.primerParam,
      session: value.usuarioDTO.session,
      id: value.usuarioDTO.id,
      periodName: value.nombrePeriodo
    };
  }


  reverseTransform(user: User): ILoginDTO {
    return {
      usuarioDTO: {
        email: user.email,
        identificacion: user.identification,
        apellidos: user.lastName.toLowerCase(),
        name: user.name.toLowerCase(),
        session: user.session,
        id: user.id,
      },
      ip: user.ip,
      navegador: user.browser,
      constantesDTO: {
        primerParam: user.period,
      },
      nombrePeriodo: user.periodName,
    } as ILoginDTO;
  }

  titleCase(value: string): string {
    if (!value) return '';
    return value
      .toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

}
