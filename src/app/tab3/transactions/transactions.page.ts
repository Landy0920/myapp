import { Location } from '@angular/common';
import { Component } from '@angular/core';
import { RewardTransaction, rewardTransactions } from '../transactions.data';

@Component({
  selector: 'app-transactions',
  templateUrl: './transactions.page.html',
  styleUrls: ['./transactions.page.scss'],
  standalone: false,
})
export class TransactionsPage {
  readonly transactions: RewardTransaction[] = rewardTransactions;

  constructor(private location: Location) {}

  goBack(): void {
    this.location.back();
  }
}
