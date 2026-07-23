import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  private readonly profilePhotoStorageKey = 'myapp.profilePhotoUrl';
  private readonly profilePhotoUrlSubject = new BehaviorSubject<string>(this.getStoredProfilePhotoUrl());

  readonly profilePhotoUrl$ = this.profilePhotoUrlSubject.asObservable();

  get profilePhotoUrl(): string {
    return this.profilePhotoUrlSubject.value;
  }

  setProfilePhotoUrl(profilePhotoUrl: string): void {
    this.profilePhotoUrlSubject.next(profilePhotoUrl);

    if (profilePhotoUrl) {
      localStorage.setItem(this.profilePhotoStorageKey, profilePhotoUrl);
      return;
    }

    localStorage.removeItem(this.profilePhotoStorageKey);
  }

  private getStoredProfilePhotoUrl(): string {
    return localStorage.getItem(this.profilePhotoStorageKey) ?? '';
  }
}
