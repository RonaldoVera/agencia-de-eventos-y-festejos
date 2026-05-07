import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.css'
})
export class GalleryComponent {
  images = [
    { url: '/images/wedding.png', title: 'Decoración Bodas' },
    { url: '/images/birthday.png', title: 'Cumpleaños Infantil' },
    { url: '/images/theme.png', title: 'Fiesta Temática' },
    { url: '/images/baby.png', title: 'Baby Shower' },
    { url: '/images/arch.png', title: 'Arco Orgánico' },
    { url: '/images/centerpiece.png', title: 'Centro de Mesa' }
  ];
}
