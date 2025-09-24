import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  constructor(private http: HttpClient) { }

  private apiUrl = '/api/user-points/validate';

  login(username: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}`, {
      usuario: username,
      clave: password
    });
  }

  logout(): void {
    sessionStorage.removeItem('accessToken');
    sessionStorage.removeItem('name');
    sessionStorage.removeItem('pdv');
  }

  isLoggedIn(): boolean {
    return !!sessionStorage.getItem('accessToken');
  }
}
