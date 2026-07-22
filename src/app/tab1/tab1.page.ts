import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { latestNews } from '../latest-news/latest-news.data';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {
  private outletDragStartX = 0;
  private outletDragCurrentX = 0;
  private outletDragMoved = false;

  outlets = [
    {
      name: 'My Mixed Rice',
      location: 'IOI Boulevard, Puchong',
      distance: '0.1 m',
      distanceValue: 0.0001,
      image: 'url("/assets/mixedricelogo.jpeg")',
      isLogoImage: true,
    },
    {
      name: 'MY Rice House',
      location: 'Setia City Mall',
      distance: '8.4 km',
      distanceValue: 8.4,
      image: 'linear-gradient(rgba(17, 7, 7, 0.12), rgba(17, 7, 7, 0.32)), url("https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=420&q=80")',
    },
    {
      name: 'MY Bistro',
      location: 'IOI Mall Puchong',
      distance: '12.2 km',
      distanceValue: 12.2,
      image: 'linear-gradient(rgba(17, 7, 7, 0.16), rgba(17, 7, 7, 0.38)), url("https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=420&q=80")',
    },
    {
      name: 'MY Wok',
      location: 'Mid Valley Megamall',
      distance: '6.1 km',
      distanceValue: 6.1,
      image: 'linear-gradient(rgba(17, 7, 7, 0.14), rgba(17, 7, 7, 0.34)), url("https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=420&q=80")',
    },
    {
      name: 'MY Noodle Bar',
      location: 'Sunway Pyramid',
      distance: '10.6 km',
      distanceValue: 10.6,
      image: 'linear-gradient(rgba(17, 7, 7, 0.14), rgba(17, 7, 7, 0.36)), url("https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=420&q=80")',
    },
    {
      name: 'MY Kopitiam',
      location: 'The Gardens Mall',
      distance: '6.8 km',
      distanceValue: 6.8,
      image: 'linear-gradient(rgba(17, 7, 7, 0.12), rgba(17, 7, 7, 0.32)), url("https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=420&q=80")',
    },
    {
      name: 'MY Hotpot',
      location: '1 Utama',
      distance: '4.7 km',
      distanceValue: 4.7,
      image: 'linear-gradient(rgba(17, 7, 7, 0.14), rgba(17, 7, 7, 0.36)), url("https://images.unsplash.com/photo-1564759224907-65b945ff0e84?auto=format&fit=crop&w=420&q=80")',
    },
    {
      name: 'MY Tea House',
      location: 'Pavilion KL',
      distance: '9.3 km',
      distanceValue: 9.3,
      image: 'linear-gradient(rgba(17, 7, 7, 0.16), rgba(17, 7, 7, 0.36)), url("https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=420&q=80")',
    },
    {
      name: 'MY Express',
      location: 'KL Sentral',
      distance: '7.5 km',
      distanceValue: 7.5,
      image: 'linear-gradient(rgba(17, 7, 7, 0.14), rgba(17, 7, 7, 0.34)), url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=420&q=80")',
    },
  ];

  activeOutletSlide = 0;
  activeRewardSlide = 0;
  activeNewsSlide = 0;
  newsItems = latestNews.slice(0, 2);
  newDishes = [
    {
      name: 'Dong Po Pork Rice',
      outlet: 'MY Rice House',
      price: 'RM 12.90',
      likes: 642,
      image: '/assets/new-dishes-ad.jpg',
    },
    {
      name: 'Salted Egg Chicken Rice',
      outlet: 'MY Rice House',
      price: 'RM 10.90',
      likes: 518,
      image: '/assets/dish-salted-egg-chicken-rice.jpg',
    },
    {
      name: 'Sweet Sour Pork Rice',
      outlet: 'MY Bistro',
      price: 'RM 9.90',
      likes: 436,
      image: '/assets/dish-sweet-sour-pork-rice.jpg',
    },
    {
      name: 'Hakka Pork Rice',
      outlet: 'My Mixed Rice',
      price: 'RM 11.90',
      likes: 389,
      image: '/assets/dish-hakka-pork-rice.jpg',
    },
  ];
  outletDragOffset = 0;
  isDraggingOutletSlider = false;
  readonly memberCoins = 250;
  readonly memberPoints = 280;
  readonly nextRewardPoints = 300;
  readonly rewardCyclePoints = 500;

  get outletSlides() {
    const sortedOutlets = [...this.outlets].sort((a, b) => a.distanceValue - b.distanceValue);
    const slides = [];

    for (let index = 0; index < sortedOutlets.length; index += 3) {
      slides.push(sortedOutlets.slice(index, index + 3));
    }

    return slides;
  }

  get pointsUntilNextReward(): number {
    const pointsPastCycleStart = this.memberPoints % this.rewardCyclePoints;
    const pointsUntilReward = this.nextRewardPoints - pointsPastCycleStart;

    return pointsUntilReward > 0 ? pointsUntilReward : 0;
  }

  get pointsProgressPercent(): number {
    return Math.min(100, (this.memberPoints % this.rewardCyclePoints / this.rewardCyclePoints) * 100);
  }

  setOutletSlide(index: number, scroller?: HTMLElement) {
    this.activeOutletSlide = index;

    if (!scroller) {
      return;
    }

    scroller.scrollTo({
      left: scroller.clientWidth * index,
      behavior: 'smooth',
    });
  }

  constructor(private router: Router) {}

  openOutlet(outlet: { name: string }) {
    if (this.outletDragMoved) {
      return;
    }

    this.router.navigate(['/tabs/tab2'], {
      queryParams: { outlet: outlet.name },
    });
  }

  openNewDish() {
    this.router.navigate(['/tabs/tab2'], {
      queryParams: { section: 'menu' },
    });
  }

  onOutletDragStart(event: PointerEvent) {
    this.isDraggingOutletSlider = true;
    this.outletDragMoved = false;
    this.outletDragStartX = event.clientX;
    this.outletDragCurrentX = event.clientX;
  }

  onOutletDragMove(event: PointerEvent) {
    if (!this.isDraggingOutletSlider) {
      return;
    }

    this.outletDragCurrentX = event.clientX;
    this.outletDragOffset = this.outletDragCurrentX - this.outletDragStartX;
    this.outletDragMoved = Math.abs(this.outletDragOffset) > 8;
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

    window.setTimeout(() => {
      this.outletDragMoved = false;
    }, 0);
  }

  get outletTrackTransform() {
    return `translateX(calc(-${this.activeOutletSlide * 100}% + ${this.outletDragOffset}px))`;
  }

  onNewsScroll(scroller: HTMLElement) {
    const slideWidth = scroller.clientWidth;

    if (slideWidth === 0) {
      return;
    }

    this.activeNewsSlide = Math.round(scroller.scrollLeft / slideWidth);
  }

  onOutletScroll(scroller: HTMLElement) {
    const slideWidth = scroller.clientWidth;

    if (slideWidth === 0) {
      return;
    }

    this.activeOutletSlide = Math.round(scroller.scrollLeft / slideWidth);
  }

  onRewardScroll(scroller: HTMLElement): void {
    const slideWidth = this.getRewardSlideStep(scroller);

    if (slideWidth === 0) {
      return;
    }

    this.activeRewardSlide = Math.round(scroller.scrollLeft / slideWidth);
  }

  showNextRewardVoucher(scroller: HTMLElement): void {
    const slideWidth = this.getRewardSlideStep(scroller);

    if (slideWidth === 0) {
      return;
    }

    const currentSlide = Math.round(scroller.scrollLeft / slideWidth);
    const slideCount = scroller.children.length;
    const nextSlide = (currentSlide + 1) % slideCount;

    scroller.scrollTo({
      left: slideWidth * nextSlide,
      behavior: 'smooth',
    });
  }

  showPreviousRewardVoucher(scroller: HTMLElement): void {
    const slideWidth = this.getRewardSlideStep(scroller);

    if (slideWidth === 0) {
      return;
    }

    const currentSlide = Math.round(scroller.scrollLeft / slideWidth);
    const slideCount = scroller.children.length;
    const previousSlide = (currentSlide - 1 + slideCount) % slideCount;

    scroller.scrollTo({
      left: slideWidth * previousSlide,
      behavior: 'smooth',
    });
  }

  setNewsSlide(index: number, scroller: HTMLElement) {
    this.activeNewsSlide = index;
    scroller.scrollTo({
      left: scroller.clientWidth * index,
      behavior: 'smooth',
    });
  }

  private getRewardSlideStep(scroller: HTMLElement): number {
    const firstSlide = scroller.children.item(0) as HTMLElement | null;

    if (!firstSlide) {
      return 0;
    }

    const styles = window.getComputedStyle(scroller);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || '0') || 0;

    return firstSlide.offsetWidth + gap;
  }
}
