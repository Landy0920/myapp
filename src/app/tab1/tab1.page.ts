import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page implements OnInit, OnDestroy {
  private outletSlideTimer?: ReturnType<typeof setInterval>;
  private outletDragStartX = 0;
  private outletDragCurrentX = 0;

  outlets = [
    {
      name: 'MY Kitchen',
      location: 'SS2, PJ',
      image: 'linear-gradient(rgba(17, 7, 7, 0.18), rgba(17, 7, 7, 0.34)), url("https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=420&q=80")',
    },
    {
      name: 'MY Rice House',
      location: 'Setia City Mall',
      image: 'linear-gradient(rgba(17, 7, 7, 0.12), rgba(17, 7, 7, 0.32)), url("https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=420&q=80")',
    },
    {
      name: 'MY Bistro',
      location: 'IOI Mall Puchong',
      image: 'linear-gradient(rgba(17, 7, 7, 0.16), rgba(17, 7, 7, 0.38)), url("https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=420&q=80")',
    },
  ];

  activeOutletSlide = 0;
  outletDragOffset = 0;
  isDraggingOutletSlider = false;

  constructor() {}

  ngOnInit() {
    this.startOutletSlider();
  }

  ngOnDestroy() {
    this.stopOutletSlider();
  }

  get outletSlides() {
    return this.outlets.map((_, index) => [
      ...this.outlets.slice(index),
      ...this.outlets.slice(0, index),
    ]);
  }

  setOutletSlide(index: number) {
    this.activeOutletSlide = index;
    this.startOutletSlider();
  }

  onOutletDragStart(event: PointerEvent) {
    this.stopOutletSlider();
    this.isDraggingOutletSlider = true;
    this.outletDragStartX = event.clientX;
    this.outletDragCurrentX = event.clientX;
  }

  onOutletDragMove(event: PointerEvent) {
    if (!this.isDraggingOutletSlider) {
      return;
    }

    this.outletDragCurrentX = event.clientX;
    this.outletDragOffset = this.outletDragCurrentX - this.outletDragStartX;
  }

  onOutletDragEnd() {
    if (!this.isDraggingOutletSlider) {
      return;
    }

    const dragDistance = this.outletDragCurrentX - this.outletDragStartX;
    const swipeThreshold = 34;

    if (dragDistance <= -swipeThreshold) {
      this.activeOutletSlide = (this.activeOutletSlide + 1) % this.outletSlides.length;
    }

    if (dragDistance >= swipeThreshold) {
      this.activeOutletSlide =
        (this.activeOutletSlide - 1 + this.outletSlides.length) % this.outletSlides.length;
    }

    this.isDraggingOutletSlider = false;
    this.outletDragOffset = 0;
    this.startOutletSlider();
  }

  get outletTrackTransform() {
    return `translateX(calc(-${this.activeOutletSlide * 100}% + ${this.outletDragOffset}px))`;
  }

  private startOutletSlider() {
    this.stopOutletSlider();

    this.outletSlideTimer = setInterval(() => {
      this.activeOutletSlide = (this.activeOutletSlide + 1) % this.outletSlides.length;
    }, 5000);
  }

  private stopOutletSlider() {
    if (this.outletSlideTimer) {
      clearInterval(this.outletSlideTimer);
    }
  }
}
