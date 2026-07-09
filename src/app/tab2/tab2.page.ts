import { Component } from '@angular/core';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page {
  searchTerm = '';
  selectedArea = 'All';

  areas = ['All', 'Petaling Jaya', 'Shah Alam', 'Puchong'];

  outlets = [
    {
      name: 'MY Kitchen',
      area: 'Petaling Jaya',
      address: 'SS2, Petaling Jaya',
      distance: '1.8 km',
      hours: 'Open until 10:00 PM',
      status: 'Open now',
      phone: '+60 3-7728 1888',
      image: 'linear-gradient(rgba(24, 7, 9, 0.16), rgba(24, 7, 9, 0.38)), url("https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=720&q=80")',
      facilities: ['Dine-in', 'Takeaway', 'Parking'],
    },
    {
      name: 'MY Rice House',
      area: 'Shah Alam',
      address: 'Setia City Mall, Shah Alam',
      distance: '8.4 km',
      hours: 'Open until 10:30 PM',
      status: 'Open now',
      phone: '+60 3-3342 0911',
      image: 'linear-gradient(rgba(24, 7, 9, 0.12), rgba(24, 7, 9, 0.34)), url("https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=720&q=80")',
      facilities: ['Dine-in', 'Delivery', 'Family tables'],
    },
    {
      name: 'MY Bistro',
      area: 'Puchong',
      address: 'IOI Mall Puchong',
      distance: '12.2 km',
      hours: 'Open until 11:00 PM',
      status: 'Open now',
      phone: '+60 3-8076 2208',
      image: 'linear-gradient(rgba(24, 7, 9, 0.16), rgba(24, 7, 9, 0.38)), url("https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=720&q=80")',
      facilities: ['Dine-in', 'Takeaway', 'Wheelchair access'],
    },
    {
      name: 'MY Express',
      area: 'Petaling Jaya',
      address: 'Tropicana Gardens Mall',
      distance: '5.6 km',
      hours: 'Open until 9:30 PM',
      status: 'Open now',
      phone: '+60 3-7611 7022',
      image: 'linear-gradient(rgba(24, 7, 9, 0.14), rgba(24, 7, 9, 0.36)), url("https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=720&q=80")',
      facilities: ['Quick pickup', 'Delivery', 'Cashless'],
    },
  ];

  get filteredOutlets() {
    const term = this.searchTerm.trim().toLowerCase();

    return this.outlets.filter((outlet) => {
      const matchesArea = this.selectedArea === 'All' || outlet.area === this.selectedArea;
      const matchesSearch = !term ||
        outlet.name.toLowerCase().includes(term) ||
        outlet.address.toLowerCase().includes(term) ||
        outlet.area.toLowerCase().includes(term);

      return matchesArea && matchesSearch;
    });
  }

  selectArea(area: string) {
    this.selectedArea = area;
  }

  constructor() {}

}
