import { Component } from '@angular/core';
import { Location } from '@angular/common';

interface FoodItem {
  name: string;
  chineseName: string;
  price: string;
  image: string;
}

@Component({
  selector: 'app-food-detail',
  templateUrl: './food-detail.page.html',
  styleUrls: ['./food-detail.page.scss'],
  standalone: false,
})
export class FoodDetailPage {
  quantity = 1;
  item: FoodItem = {
    name: 'Hakka Pork Belly',
    chineseName: '客家焖肉饭',
    price: 'RM 14.90',
    image: '/assets/dish-hakka-pork-rice.jpg',
  };

  addOns = [
    { name: 'Extra Egg', price: 'RM 1.50', selected: false },
    { name: 'Extra Vegetables', price: 'RM 1.50', selected: false },
  ];

  constructor(private location: Location) {
    const navigationItem = history.state?.item as FoodItem | undefined;

    if (navigationItem) {
      this.item = {
        ...navigationItem,
        name: navigationItem.name === 'Hakka Pork Rice' ? 'Hakka Pork Belly' : navigationItem.name,
        chineseName: navigationItem.name === 'Hakka Pork Rice' ? '客家焖肉饭' : navigationItem.chineseName,
      };
    }
  }

  goBack() {
    this.location.back();
  }

  decreaseQuantity() {
    this.quantity = Math.max(1, this.quantity - 1);
  }

  increaseQuantity() {
    this.quantity += 1;
  }
}
