import { Injectable, Pipe, PipeTransform } from '@angular/core';
import { IPerfilDTO, Profile } from '../models/auth/auth.model';

@Pipe({
  name: 'convertProfile',
  pure: true
})
@Injectable({
   providedIn: 'root'
})
export class ConvertProfilePipe implements PipeTransform {

  transform(value: IPerfilDTO[]): Profile[] {
    return value.map(x => {
      return {
        id: x.id,
        name: x.nombre,
        options: x.opciones.map(y => {
          return {
            id: y.id,
            name: y.nombre,
            parentId: y.idPadre,
            url: y.url,
            order: y.orden,
          }
        })
      }
    });
  }

}
