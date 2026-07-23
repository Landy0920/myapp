import { Component } from '@angular/core';

@Component({
  selector: 'app-outlet-reviews',
  templateUrl: './outlet-reviews.component.html',
  styleUrls: ['./outlet-reviews.component.scss'],
  standalone: false,
})
export class OutletReviewsComponent {
  isReviewFormOpen = false;
  activeReviewActionMenu: string | null = null;
  reviewStars = [1, 2, 3, 4, 5];
  newReview = this.createEmptyReview();

  ratingBreakdown = [
    { stars: 5, percent: 88 },
    { stars: 4, percent: 8 },
    { stars: 3, percent: 2 },
    { stars: 2, percent: 1 },
    { stars: 1, percent: 1 },
  ];

  outletReviews = [
    {
      badge: 'Fresh dishes',
      score: '4.9',
      text: 'The roasted chicken rice was still warm when I arrived, and the staff packed the sauce separately.',
      date: '28 Apr 2024',
      initials: 'AL',
      name: 'Aaron Lim',
      count: 8,
    },
    {
      badge: 'Fast pickup',
      score: '4.7',
      text: 'Ordered ahead before office lunch. Everything was ready in under ten minutes.',
      date: '16 Apr 2024',
      initials: 'SK',
      name: 'Siti Kamal',
      count: 19,
    },
  ];

  openReviewForm() {
    this.isReviewFormOpen = true;
  }

  closeReviewForm() {
    this.isReviewFormOpen = false;
  }

  toggleReviewActions(reviewId: string, event: Event) {
    event.stopPropagation();
    this.activeReviewActionMenu = this.activeReviewActionMenu === reviewId ? null : reviewId;
  }

  closeReviewActions() {
    this.activeReviewActionMenu = null;
  }

  handleReviewAction(action: string) {
    this.activeReviewActionMenu = null;
    console.info(`Review action selected: ${action}`);
  }

  setRating(rating: number) {
    this.newReview.rating = rating;
  }

  submitReview() {
    const text = this.newReview.text.trim();

    if (!text) {
      return;
    }

    const name = this.newReview.name.trim() || 'Guest Diner';

    this.outletReviews.unshift({
      badge: 'New review',
      score: this.newReview.rating.toFixed(1),
      text,
      date: 'Just now',
      initials: this.getInitials(name),
      name,
      count: 1,
    });

    this.newReview = this.createEmptyReview();
    this.closeReviewActions();
    this.closeReviewForm();
  }

  private createEmptyReview() {
    return {
      rating: 5,
      name: '',
      text: '',
    };
  }

  private getInitials(name: string) {
    return name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toUpperCase();
  }
}
