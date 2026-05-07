import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Balloon, PartyPopper } from 'lucide-angular';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.css'
})
export class LoaderComponent {
  readonly BalloonIcon = Balloon;
  readonly PartyIcon = PartyPopper;
}
