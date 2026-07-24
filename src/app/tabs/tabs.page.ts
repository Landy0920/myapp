import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss'],
  standalone: false,
})
export class TabsPage {

  constructor(private router: Router) {}

  get showTabs(): boolean {
    return !this.router.url.startsWith('/tabs/tab3/claim/') && !this.router.url.startsWith('/tabs/live-chat');
  }

  openRewardsTab(event: Event): void {
    event.preventDefault();
    this.router.navigateByUrl('/tabs/tab3');
  }

}
