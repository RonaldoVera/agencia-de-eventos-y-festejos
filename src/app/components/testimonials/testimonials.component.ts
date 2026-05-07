import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Star, Quote } from 'lucide-angular';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.css'
})
export class TestimonialsComponent {
  readonly StarIcon = Star;
  readonly QuoteIcon = Quote;

  testimonials = [
    {
      name: 'María Fernández',
      event: 'Cumpleaños Infantil',
      text: '¡Quedamos fascinados! La decoración con globos de Spiderman para mi hijo fue espectacular. Todos los invitados quedaron sorprendidos con los detalles. ¡100% recomendados!',
      rating: 5
    },
    {
      name: 'Carlos y Ana',
      event: 'Boda',
      text: 'Hicieron que nuestra boda luciera de ensueño. El arco orgánico en la entrada fue el fondo perfecto para nuestras fotos. Su profesionalismo y atención al detalle valen cada centavo.',
      rating: 5
    },
    {
      name: 'Laura Gómez',
      event: 'Baby Shower',
      text: 'Gracias a GloboMágico, mi Baby Shower fue hermoso. Supieron captar exactamente los tonos pastel que quería. Trabajan rápido, limpio y con una creatividad increíble.',
      rating: 5
    }
  ];
}
