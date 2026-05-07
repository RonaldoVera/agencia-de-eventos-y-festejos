import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Menu, X, Balloon } from 'lucide-angular';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  isMenuOpen = signal(false);
  readonly MenuIcon = Menu;
  readonly XIcon = X;
  readonly BalloonIcon = Balloon;

  toggleMenu() {
    this.isMenuOpen.update(val => !val);
  }
}
