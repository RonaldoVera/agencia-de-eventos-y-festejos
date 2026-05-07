import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Instagram, Facebook, Twitter, Balloon } from 'lucide-angular';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
  
  readonly InstagramIcon = Instagram;
  readonly FacebookIcon = Facebook;
  readonly TwitterIcon = Twitter;
  readonly BalloonIcon = Balloon;
}
