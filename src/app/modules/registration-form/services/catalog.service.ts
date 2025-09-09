import {Injectable, EventEmitter} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {BehaviorSubject, Observable, tap} from 'rxjs';
import {map} from 'rxjs/operators';
import {environment} from '../../../../environments/environment';
import {Catalog, CatalogFieldToSearchEnum, Catalogs, SubCatalogsEnum} from '../../../models/inscription/Inscription.model';
import {
  DetalleParametro,
  ICatalogo,
  ICatalogosInscripcion
} from '../../../models/inscription/Inscription-request.model';

@Injectable({
  providedIn: 'root'
})
export class CatalogService {
  private catalogsSubject = new BehaviorSubject<Catalogs | null>(null);
  catalogs$ = this.catalogsSubject.asObservable();
  catalogsUpdated = new EventEmitter<void>();

  private API_URL = `${environment.apiUrl}/inscripcion`;

  constructor(private http: HttpClient) {
  }

  getOptionsCatalog(step: number): Observable<Catalogs> {
    const params = {paso: step};
    return this.http.post<ICatalogosInscripcion>(`${this.API_URL}/obtenerCatalogos`, {}, {params}).pipe(
      map((data: ICatalogosInscripcion) => this.mapCatalogs(data)),
      tap((catalogs: Catalogs) => {
        this.catalogsSubject.next(catalogs);
        this.catalogsUpdated.emit();
      })
    );
  }

  getSubCatalogs(catalog: SubCatalogsEnum, option: string, fieldToSearch: CatalogFieldToSearchEnum): Observable<Catalog[]> {
    const params = {catalogo: catalog};
    const payload = {
      [fieldToSearch]: option
    };
    return this.http.post<ICatalogo[]>(`${this.API_URL}/consultaCatalogo`, payload, {params}).pipe(
      map((data: ICatalogo[]) => data.map(item => ({
        id: item.id || item.idString || item.codigoAuxiliar,
        name: item.nombre.toUpperCase(),
        auxCode: item.codigoAuxiliar
      })))
    );
  }

  private mapCatalogs(data: ICatalogosInscripcion): Catalogs {
    const mapCatalog = (items: ICatalogo[] | undefined) =>
      items ? items.map(item => ({
        id: (item.id || item.idString || item.codigoAuxiliar),
        name: item.nombre.toUpperCase(),
        auxCode: item.codigoAuxiliar
      })) : [];

    const mapCatalogFromParam = (items: DetalleParametro[] | undefined) =>
      items ? items.map(item => ({
        id: item.id,
        name: item.descripcion.toUpperCase(),
        auxCode: item.codigoAlterno
      })) : [];

    return {
      provinces: mapCatalog(data.listadoProvincias),
      cities: mapCatalog(data.listadoCantones),
      towns: mapCatalog(data.listadoParroquias),
      genders: mapCatalogFromParam(data.listadoGenero),
      maritalStatuses: mapCatalog(data.listadoEstadoCivil),
      institutions: mapCatalog(data.listadoProgramas),
      zones: mapCatalog(data.listadoZonales),
      ethnicSelfId: mapCatalog(data.listadoAutoidentificacion)
    };
  }
}
