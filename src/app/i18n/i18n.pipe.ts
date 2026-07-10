import { ChangeDetectorRef, OnDestroy, Pipe, PipeTransform } from '@angular/core';
import { Subscription } from 'rxjs';
import { I18nService } from './i18n.service';

@Pipe({
  name: 't',
  pure: false,
  standalone: false,
})
export class I18nPipe implements PipeTransform, OnDestroy {
  private readonly subscription: Subscription;

  constructor(
    private readonly i18n: I18nService,
    private readonly changeDetector: ChangeDetectorRef,
  ) {
    this.subscription = this.i18n.language$.subscribe(() => this.changeDetector.markForCheck());
  }

  transform(key: string): string {
    return this.i18n.translate(key);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
