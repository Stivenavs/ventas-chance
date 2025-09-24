import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {
  @Output() refresh = new EventEmitter<void>();
  @Output() logout = new EventEmitter<void>();


  onRefresh() {
    this.refresh.emit();
  }

  onLogout() {
    this.logout.emit();
  }
}