import { Component } from '@angular/core';
import { Auth } from '../../services/auth';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [TitleCasePipe],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {

  constructor(private authService: Auth) { }

  userName = '';
  currentTime = '';

  ngOnInit() {
    this.getCurrentTime();
    setInterval(() => this.getCurrentTime(), 1000);
    this.validateSession();
  }

  private getCurrentTime() {
    const now = new Date();

    this.currentTime = now.toLocaleTimeString('es-CO', {
      hour: '2-digit',
      minute: '2-digit',
      //second: '2-digit',
      hour12: true
    }).toUpperCase();
  }

  private validateSession() {
    const name = sessionStorage.getItem('name');

    if (name !== null) {
      this.userName = name;
    }
  }
}
