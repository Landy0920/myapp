import { Component } from '@angular/core';

@Component({
  selector: 'app-my-qr',
  templateUrl: 'my-qr.page.html',
  styleUrls: ['my-qr.page.scss'],
  standalone: false,
})
export class MyQrPage {
  readonly memberCode = 'MY-1680-0250';
  readonly qrCells = Array.from({ length: 81 }, (_, index) => {
    const row = Math.floor(index / 9);
    const column = index % 9;
    const finder =
      (row < 3 && column < 3) ||
      (row < 3 && column > 5) ||
      (row > 5 && column < 3);

    return finder || (row * 3 + column * 5 + index) % 4 === 0;
  });

  constructor() {}
}
