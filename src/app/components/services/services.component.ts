import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Sparkles, Heart, Gift, PartyPopper } from 'lucide-angular';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css'
})
export class ServicesComponent {
  readonly SparklesIcon = Sparkles;
  readonly HeartIcon = Heart;
  readonly GiftIcon = Gift;
  readonly PartyIcon = PartyPopper;

  services = [
    {
      title: 'Arcos Orgánicos',
      description: 'Espectaculares arcos de globos con diferentes tamaños y colores para enmarcar tus mejores momentos.',
      icon: this.SparklesIcon
    },
    {
      title: 'Bodas y Aniversarios',
      description: 'Decoración elegante y romántica para hacer de tu día especial algo verdaderamente inolvidable.',
      icon: this.HeartIcon
    },
    {
      title: 'Cumpleaños Temáticos',
      description: 'Creamos mundos mágicos basados en las temáticas favoritas de grandes y pequeños.',
      icon: this.PartyIcon
    },
    {
      title: 'Regalos Personalizados',
      description: 'Arreglos con globos, dulces y detalles personalizados para sorprender a quien más quieres.',
      icon: this.GiftIcon
    }
  ];
}
