import { Location } from '@angular/common';
import { Component } from '@angular/core';
import { RewardTransaction, rewardTransactions } from '../transactions.data';

type TransactionCategory = 'all' | 'earn' | 'spend';
type DateField = 'start' | 'end';

@Component({
  selector: 'app-transactions',
  templateUrl: './transactions.page.html',
  styleUrls: ['./transactions.page.scss'],
  standalone: false,
})
export class TransactionsPage {
  readonly transactions: RewardTransaction[] = rewardTransactions;
  readonly categories: { label: string; value: TransactionCategory }[] = [
    { label: 'All', value: 'all' },
    { label: 'Earn', value: 'earn' },
    { label: 'Spent', value: 'spend' },
  ];
  selectedCategory: TransactionCategory = 'all';
  startDate = '';
  endDate = '';
  activeDateField: DateField = 'start';
  isDatePickerOpen = false;

  constructor(private location: Location) {}

  get filteredTransactions(): RewardTransaction[] {
    const startTime = this.startDate ? new Date(`${this.startDate}T00:00:00`).getTime() : null;
    const endTime = this.endDate ? new Date(`${this.endDate}T23:59:59`).getTime() : null;

    return this.transactions.filter((transaction) => {
      if (this.selectedCategory !== 'all' && transaction.direction !== this.selectedCategory) {
        return false;
      }

      const transactionTime = this.getTransactionTime(transaction.date);

      if (startTime !== null && transactionTime < startTime) {
        return false;
      }

      if (endTime !== null && transactionTime > endTime) {
        return false;
      }

      return true;
    });
  }

  goBack(): void {
    this.location.back();
  }

  selectCategory(category: TransactionCategory): void {
    this.selectedCategory = category;
  }

  clearDateFilter(): void {
    this.startDate = '';
    this.endDate = '';
  }

  get activeDateValue(): string {
    return this.activeDateField === 'start' ? this.startDate : this.endDate;
  }

  openDatePicker(field: DateField): void {
    this.activeDateField = field;
    this.isDatePickerOpen = true;
  }

  closeDatePicker(): void {
    this.isDatePickerOpen = false;
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }

  selectDate(event: CustomEvent): void {
    const value = typeof event.detail.value === 'string' ? event.detail.value.slice(0, 10) : '';

    if (!value) {
      return;
    }

    if (this.activeDateField === 'start') {
      this.startDate = value;
    } else {
      this.endDate = value;
    }
  }

  clearActiveDate(): void {
    if (this.activeDateField === 'start') {
      this.startDate = '';
    } else {
      this.endDate = '';
    }

    this.closeDatePicker();
  }

  formatDateLabel(value: string): string {
    if (!value) {
      return '';
    }

    const [year, month, day] = value.split('-');
    return `${day}/${month}/${year}`;
  }

  private getTransactionTime(date: string): number {
    return new Date(date).getTime();
  }
}
