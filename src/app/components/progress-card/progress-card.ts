import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-progress-card',
  standalone: true,
  imports: [NgClass],
  templateUrl: './progress-card.html',
  styleUrl: './progress-card.scss'
})
export class ProgressCard {
  @Input() title = '';
  @Input() date = '';
  @Input() percent = 0;
  @Input() message = '';
  @Input() borderColor = '#e6eef7';
  @Input() fillGradient = 'linear-gradient(90deg,#4b6ef6,#2ecc71)';
  @Input() type: 'daily' | 'monthly' = 'daily';
}
