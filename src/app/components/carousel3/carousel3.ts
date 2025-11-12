import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ImageData {
  src: string;
  alt: string;
  title: string;
}

@Component({
  selector: 'app-carousel3',
  imports: [ CommonModule],
  templateUrl: './carousel3.html',
  styleUrl: './carousel3.css'
})
export class Carousel3 {
  images: ImageData[] = [
    {
      src: 'assets/images/image1.jpg',
      alt: 'Imagen 1',
      title: 'Primera imagen'
    },
    {
      src: 'assets/images/image2.jpg',
      alt: 'Imagen 2',
      title: 'Segunda imagen'
    },
    {
      src: 'assets/images/image3.jpg',
      alt: 'Imagen 3',
      title: 'Tercera imagen'
    },
    {
      src: 'assets/images/image4.jpg',
      alt: 'Imagen 4',
      title: 'Cuarta imagen'
    }
  ];

  currentIndex = signal(0);
  showModal = signal(false);
  selectedImage = signal<ImageData | null>(null);

  nextSlide() {
    this.currentIndex.update(index =>
      index === this.images.length - 1 ? 0 : index + 1
    );
  }

  prevSlide() {
    this.currentIndex.update(index =>
      index === 0 ? this.images.length - 1 : index - 1
    );
  }

  goToSlide(index: number) {
    this.currentIndex.set(index);
  }

  openModal(image: ImageData) {
    this.selectedImage.set(image);
    this.showModal.set(true);
    document.body.style.overflow = 'hidden'; // Prevenir scroll
  }

  closeModal() {
    this.showModal.set(false);
    this.selectedImage.set(null);
    document.body.style.overflow = 'auto'; // Restaurar scroll
  }

}
