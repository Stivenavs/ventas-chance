import { Component, OnInit } from '@angular/core';
import { Header } from '../../components/header/header';
import { ProgressCard } from '../../components/progress-card/progress-card';
import { Footer } from '../../components/footer/footer';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';
import { Challenges } from '../../services/challenges';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [Header, ProgressCard, Footer, CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {

  constructor(private authService: Auth, private challengeService: Challenges, private router: Router) { }

  dailyCard: any;
  monthlyCard: any;
  errorMessage = '';
  currentDate = new Date();
  strLongDate = '';
  strShortDate = '';
  dayliPercent = 0;
  monthlyPercent = 0;
  message = '';
  fillGradient = '';
  borderColor = '';
  loading = false;
  data: any;
  sessionValid = true;

  ngOnInit(): void {
    this.getDashboardData();
  }

  private setDailyCard() {

    if (this.dayliPercent >= 100) {
      this.dayliPercent = 100;
      this.message = '¡META CUMPLIDA!';
      this.fillGradient = 'linear-gradient(0deg, #3AD077, #3AD077)';
      this.borderColor = '#3AD077'
    }
    else {
      this.message = '¡ASÍ VA TU DÍA!';
      this.fillGradient = 'linear-gradient(90deg,#4b6ef6,#2ecc71)';
      this.borderColor = '';
    }

    this.dailyCard = {
      title: 'Meta Diaria',
      date: this.strLongDate,
      percent: this.dayliPercent,
      message: this.message,
      borderColor: this.borderColor,
      fillGradient: this.fillGradient,
      type: 'daily'
    };
  }

  private setMonthlyCard() {
    if (this.monthlyPercent >= 100) {
      this.monthlyPercent = 100;
      this.message = '¡FELICITACIONES!';
      this.fillGradient = 'linear-gradient(90deg,#ff7a00,#ffd644)';
      this.borderColor = '#f5f5f5';
    }
    else {
      this.message = 'TU MES HASTA AHORA';
      this.fillGradient = 'linear-gradient(90deg,#ff7a00,#ffd644)';
      this.borderColor = '';
    }

    this.monthlyCard = {
      title: 'Meta Mensual',
      date: this.strShortDate,
      percent: this.monthlyPercent,
      message: this.message,
      borderColor: this.borderColor,
      fillGradient: this.fillGradient,
      type: 'monthly'
    };
  }

  private setLongDate() {
    this.strLongDate = new Intl.DateTimeFormat('es-ES', {
      weekday: 'short', // mié
      day: '2-digit',   // 18
      month: 'short'    // sep
    }).format(this.currentDate);
  }

  private setShortDate() {
    this.strShortDate = new Intl.DateTimeFormat('es-ES', {
      month: 'long',   // septiembre
      year: 'numeric'  // 2025
    }).format(this.currentDate).replace(' de ', ' ');
  }

  private validateSession() {
    if (!this.authService.isLoggedIn()) {
      this.sessionValid = false;
      this.router.navigate(['']);
    }
  }

  private getProgressData() {
    this.loading = true;

    this.challengeService.getProgress().subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.dayliPercent = Math.round(res.data.dailyPercentage);
          this.monthlyPercent = Math.round(res.data.monthlyPercentage);
        }
        else {
          this.errorMessage = res.message;
          console.error(this.errorMessage);
          this.printErrorMessge();
        }

        this.setDailyCard();
        this.setMonthlyCard();
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Error al obtener el progreso ';
        console.error(this.errorMessage, err);
        this.printErrorMessge();

        this.setDailyCard();
        this.setMonthlyCard();
        this.loading = false;
      }
    });
  }

  getDashboardData() {
    this.validateSession();
    this.setLongDate();
    this.setShortDate();

    if (this.sessionValid) {
      this.getProgressData();
    }
    else {
      this.setDailyCard();
      this.setMonthlyCard();
    }
  }

  onLogout() {
    this.authService.logout();
    this.router.navigate(['']);
  }

  private printErrorMessge() {
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: this.errorMessage,
      confirmButtonText: 'Aceptar',
      confirmButtonColor: '#3085d6'
    });
  }
}
