import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ImageData {
  src: string;
  alt: string;
  title: string;
}
@Component({
  selector: 'app-carousel2',
  imports: [ CommonModule],
  templateUrl: './carousel2.html',
  styleUrl: './carousel2.css'
})
export class Carousel2 {
  images: ImageData[] = [
    {
      src: '../image1.jpg',
      alt: 'Imagen 1',
      title: 'Primera imagen'
    },
    {
      src: '../image2.jpg',
      alt: 'Imagen 2',
      title: 'Segunda imagen'
    },
    {
      src: '../image3.jpg',
      alt: 'Imagen 3',
      title: 'Tercera imagen'
    },
    {
      src: '../image4.jpg',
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
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    this.showModal.set(false);
    this.selectedImage.set(null);
    document.body.style.overflow = 'auto';
  }

  // Obtener índice previo (con wrap-around)
  getPrevIndex(): number {
    return this.currentIndex() === 0 ? this.images.length - 1 : this.currentIndex() - 1;
  }

  // Obtener índice siguiente (con wrap-around)
  getNextIndex(): number {
    return this.currentIndex() === this.images.length - 1 ? 0 : this.currentIndex() + 1;
  }

}
