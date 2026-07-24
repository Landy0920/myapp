import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { latestNews, NewsItem } from './latest-news.data';

@Component({
  selector: 'app-news-detail',
  templateUrl: './news-detail.page.html',
  styleUrls: ['./news-detail.page.scss'],
  standalone: false,
})
export class NewsDetailPage {
  item?: NewsItem;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
  ) {
    const id = this.route.snapshot.paramMap.get('id');
    this.item = latestNews.find(newsItem => newsItem.id === id);

    if (!this.item) {
      this.router.navigateByUrl('/tabs/latest-news', { replaceUrl: true });
    }
  }

  goBack() {
    this.location.back();
  }

  get heroBackgroundImage(): string {
    const image = this.item?.detailImage ?? this.item?.thumbnailImage ?? '/assets/new-outlet-banner-bg.png';

    return `url("${image}")`;
  }

  get isLogoHero(): boolean {
    return this.item?.id === 'setia-city-mall';
  }
}
