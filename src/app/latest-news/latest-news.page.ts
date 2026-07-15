import { Component } from '@angular/core';
import { latestNews } from './latest-news.data';

@Component({
  selector: 'app-latest-news',
  templateUrl: './latest-news.page.html',
  styleUrls: ['./latest-news.page.scss'],
  standalone: false,
})
export class LatestNewsPage {
  newsItems = latestNews;
}
