import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';
import { CommonModule } from '@angular/common'
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  constructor(private authService: Auth, private router: Router) { }

  username: string = '';
  password: string = '';
  rememberMe: boolean = false;
  errorMessage = '';
  loading = false;

  ngOnInit() {
    const savedUsername = localStorage.getItem('username');
    if (savedUsername) {
      this.username = savedUsername;
      this.rememberMe = true;
    }
  }

  onLogin() {
    if (this.username && this.password) {
      if (this.rememberMe) {
        localStorage.setItem('username', this.username);
      } else {
        localStorage.removeItem('username');
      }
           
      this.login();
      
    } else {
      this.errorMessage = 'Por favor ingresa usuario y contraseña'
      this.printErrorMessge();
    }
  }

  private login() {
    this.loading = true;
    this.authService.login(this.username, this.password).subscribe({
      next: (res) => {
        this.loading = false;
        if (res.success == true) { 
          
          sessionStorage.setItem('accessToken', res.data.accessToken);
          sessionStorage.setItem('name', res.data.user.name + ' ' + res.data.user.lastName);
          sessionStorage.setItem('pdv', res.data.pdv);     
          
          this.router.navigate(['/dashboard']);
        }
        else {
          this.errorMessage = res.message;          
          this.printErrorMessge();
        }
      },
      error: (err) => {  
        this.loading = false;      
        this.errorMessage = err.error.message;        
        this.printErrorMessge();
      }
    });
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
