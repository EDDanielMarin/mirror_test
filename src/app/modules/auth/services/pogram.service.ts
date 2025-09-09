
import { Injectable, OnDestroy } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import {applicationLocalStorageKey, PROGRAMS} from 'src/app/common/const';
import {Program} from "../../../models/auth/auth.model";
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../environments/environment";

@Injectable({
  providedIn: 'root',
})
export class ProgramService implements OnDestroy {
  private currentProgramSubject = new BehaviorSubject<Program | null>(null);
  public currentProgram$ = this.currentProgramSubject.asObservable();

  constructor(private router: Router, private http: HttpClient) {

  }

  private determineCurrentProgram(): void {
    const hostname = window.location.hostname;
    const currentProgram = PROGRAMS.find(program =>
      hostname.includes(program.path)
    );
    const program =  currentProgram ?? PROGRAMS[0];
    this.currentProgramSubject.next(program);
    this.setCurrentProgramBanner(program);
    localStorage.setItem(applicationLocalStorageKey, program.id.toString());
  }

  setCurrentProgramBanner(program: Program): void {
    const isMobile = window.innerWidth <= 768;
    const imageUrl = isMobile
      ? `${window.location.origin}/assets/media/patterns/${program.key}-mobile.jpg`
      : `${window.location.origin}/assets/media/patterns/${program.key}.jpg`;
    document.documentElement.style.setProperty('--page-bg-image', `url('${imageUrl}')`);
    document.body.style.backgroundImage = `url('${imageUrl}')`;
  }

  getCurrentProgramNotAvailableImage(): string {
    const program = this.getCurrentProgram();
    const isMobile = window.innerWidth <= 768;
    const mobilePrefix = isMobile ? '-mobile' : '';
    if (program) {
      return `${window.location.origin}/assets/media/patterns/${program.key}${mobilePrefix}-not-available.jpg`;
    }
    return `${window.location.origin}/assets/media/patterns/default-not-available.jpg`;
  }

  removeProgramImage(): void {
    document.documentElement.style.setProperty('--page-bg-image', 'none');
  }

  getCurrentProgram(): Program | null {
    return this.currentProgramSubject.getValue();
  }

  ngOnDestroy(): void {
    this.currentProgramSubject.complete();
  }

  init() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.determineCurrentProgram();
    });
    this.determineCurrentProgram();
  }

  getProgramStock(){
    return this.http.get<any>(`${environment.apiUrl}/genericas/stock`)
  }
}
