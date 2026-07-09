import { Component } from '@angular/core';
import { addIcons } from 'ionicons';
import {
  chevronDownOutline,
  eyeOffOutline,
  eyeOutline,
  lockClosedOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor() {
    addIcons({
      chevronDownOutline,
      eyeOffOutline,
      eyeOutline,
      lockClosedOutline,
    });
  }
}
