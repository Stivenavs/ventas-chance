import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Challenge {
  title: string;
  date: string;
  percent: number;
  message: string;
  borderColor?: string;
  fillGradient?: string;
}

@Injectable({
  providedIn: 'root'
})
export class Challenges {
  private apiUrl = '/api/data-points/chance/mobile';

  constructor(private http: HttpClient) { }

  getProgress(): Observable<any> {
    const pdv = sessionStorage.getItem('pdv') || '';
    const token = sessionStorage.getItem('accessToken') || '';

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    return this.http.get<any>(`${this.apiUrl}`, {
      headers,
      params: { pdv }
    });
  }
}
