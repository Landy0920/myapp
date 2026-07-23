import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { latestNews } from '../latest-news/latest-news.data';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page implements OnInit {
  searchTerm = '';
  selectedArea = 'All';
  selectedOutlet: any = null;
  activePageSection: 'outlets' | 'news' = 'outlets';
  activeMapOutlet: any = null;
  activeOutletSection: 'info' | 'menu' | 'promotion' | 'reviews' = 'info';
  isOutletInformationOpen = false;
  isMapView = false;
  isMapPopupOpen = false;
  isAreaFilterOpen = false;
  isLocating = false;
  locationMessage = 'Find your nearest MY dining spot.';
  savedOutletNames = new Set<string>();
  likedMealNames = new Set<string>();

  areas = ['All', 'Petaling Jaya', 'Shah Alam', 'Puchong', 'Kuala Lumpur'];
  menuCategories = ['All', 'Rice', 'Noodle', 'Side Dish', 'Drinks'];
  selectedMenuCategory = 'All';

  menuItems = [
    {
      name: 'Roasted Chicken Rice',
      chineseName: '烧鸡饭',
      price: 'RM 11.90',
      category: 'Rice',
      image: '/assets/dish-roasted-chicken-rice.jpg',
    },
    {
      name: 'Hakka Pork Rice',
      chineseName: '客家猪肉饭',
      price: 'RM 14.90',
      category: 'Rice',
      image: '/assets/dish-hakka-pork-rice.jpg',
    },
    {
      name: 'Sweet & Sour Pork Rice',
      chineseName: '咕噜肉饭',
      price: 'RM 12.90',
      category: 'Rice',
      image: '/assets/dish-sweet-sour-pork-rice.jpg',
    },
    {
      name: 'Salted Egg Chicken Rice',
      chineseName: '咸蛋鸡饭',
      price: 'RM 14.90',
      category: 'Rice',
      image: '/assets/dish-salted-egg-chicken-rice.jpg',
    },
    {
      name: 'Dong Po Pork Rice',
      chineseName: 'Traditional braised pork belly',
      price: 'RM 12.90',
      category: 'Rice',
      image: '/assets/new-dishes-ad.jpg',
    },
    {
      name: 'Curry Chicken Rice',
      chineseName: '咖喱鸡饭',
      price: 'RM 11.90',
      category: 'Rice',
      image: '/assets/dish-salted-egg-chicken-rice.jpg',
    },
  ];

  get filteredMenuItems() {
    if (this.selectedMenuCategory === 'All') {
      return this.menuItems;
    }

    return this.menuItems.filter((item) => item.category === this.selectedMenuCategory);
  }

  rankingItems = [
    {
      rank: 1,
      name: 'Roasted Chicken Rice',
      chineseName: '烧鸡饭',
      likes: '1.2k',
      image: 'url("/assets/dish-roasted-chicken-rice.jpg")',
    },
    {
      rank: 2,
      name: 'Sweet & Sour Pork Rice',
      chineseName: '咕噜肉饭',
      likes: '982',
      image: 'url("/assets/dish-sweet-sour-pork-rice.jpg")',
    },
    {
      rank: 3,
      name: 'Hakka Pork Rice',
      chineseName: '客家猪肉饭',
      likes: '874',
      image: 'url("/assets/dish-hakka-pork-rice.jpg")',
    },
    {
      rank: 4,
      name: 'Salted Egg Chicken Rice',
      chineseName: '咸蛋鸡饭',
      likes: '642',
      image: 'url("/assets/dish-salted-egg-chicken-rice.jpg")',
    },
  ];

  recommendedItems = [
    {
      name: 'Signature Hakka Pork Belly',
      chineseName: '招牌客家肉',
      price: 'RM 14.90',
      likes: '754',
      image: 'url("/assets/new-dishes-ad.jpg")',
    },
    {
      name: 'Curry Chicken Rice',
      chineseName: '咖喱鸡饭',
      price: 'RM 9.90',
      likes: '642',
      image: 'url("/assets/dish-salted-egg-chicken-rice.jpg")',
    },
    {
      name: 'Sambal Pork Rice',
      chineseName: '参巴猪肉饭',
      price: 'RM 9.90',
      likes: '348',
      image: 'url("/assets/dish-hakka-pork-rice.jpg")',
    },
    {
      name: 'Roasted Chicken Rice',
      chineseName: '烧鸡饭',
      price: 'RM 10.90',
      likes: '812',
      image: 'url("/assets/dish-roasted-chicken-rice.jpg")',
    },
    {
      name: 'Sweet & Sour Pork Rice',
      chineseName: '咕噜肉饭',
      price: 'RM 11.90',
      likes: '586',
      image: 'url("/assets/dish-sweet-sour-pork-rice.jpg")',
    },
    {
      name: 'Salted Egg Chicken Rice',
      chineseName: '咸蛋鸡饭',
      price: 'RM 12.90',
      likes: '469',
      image: 'url("/assets/dish-salted-egg-chicken-rice.jpg")',
    },
    {
      name: 'Dong Po Pork Rice',
      chineseName: 'Braised pork belly',
      price: 'RM 12.90',
      likes: '703',
      image: 'url("/assets/dong-po-pork-belly.jpg")',
    },
  ];

  get recommendedSliderItems() {
    return [...this.recommendedItems, ...this.recommendedItems];
  }

  newArrival = {
    badge: 'NEW',
    name: '东坡肉',
    description: 'Stir-fried Green Beans with Minced Pork',
    price: 'RM 7.90',
    image: 'url("/assets/new-dishes-ad.jpg")',
  };

  promotions = [
    {
      title: 'Member Lunch Set',
      description: 'Choose any economy rice combo with iced tea.',
      price: 'RM 12.90',
      badge: 'Today',
      badgeTone: 'standard',
      metaIcon: 'pricetag',
      metaLabel: 'Available at this outlet',
      image: '/assets/dish-roasted-chicken-rice.jpg',
    },
    {
      title: '2nd Bowl 50% Off',
      description: 'Available for dine-in orders after 6 PM.',
      price: 'Yesterday',
      badge: 'Limited',
      badgeTone: 'limited',
      metaIcon: 'time-outline',
      metaLabel: 'Available at this outlet',
      image: '/assets/dish-salted-egg-chicken-rice.jpg',
      discount: '50% OFF',
    },
    {
      title: 'Free Dessert',
      description: 'Redeem with orders above RM 35.',
      price: 'Rewards',
      badge: 'New',
      badgeTone: 'new',
      metaIcon: 'gift-outline',
      metaLabel: 'Available at this outlet',
      image: '/assets/new-dishes-ad.jpg',
    },
  ];

  newsItems = latestNews.slice(0, 2);

  outlets = [
    {
      name: 'My Mixed Rice',
      area: 'Puchong',
      address: 'IOI Boulevard, Puchong',
      distance: '0.1 m',
      coordinates: { latitude: 3.1188, longitude: 101.6228 },
      hours: 'Open until 10:00 PM',
      openingDays: 'Monday to Friday',
      status: 'Open now',
      phone: '+60 3-7728 1888',
      image: 'url("/assets/mixedricelogo.jpeg")',
      facilities: ['Dine-in', 'Takeaway', 'Parking'],
    },
    {
      name: 'MY Rice House',
      area: 'Shah Alam',
      address: 'Setia City Mall, Shah Alam',
      distance: '8.4 km',
      coordinates: { latitude: 3.1099, longitude: 101.4606 },
      hours: 'Open until 10:30 PM',
      openingDays: 'Monday to Friday',
      status: 'Open now',
      phone: '+60 3-3342 0911',
      image: 'linear-gradient(rgba(24, 7, 9, 0.12), rgba(24, 7, 9, 0.34)), url("https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=720&q=80")',
      facilities: ['Dine-in', 'Delivery', 'Family tables'],
      openingDate: '2 May 2025',
      informationTitle: 'MY Rice House Setia City Mall',
      informationStatus: 'Now Open!',
      informationAddress: 'Lot LG-38, Setia City Mall, Persiaran Setia Dagang, Setia Alam',
      outletSpot: 'Lower Ground, near Food Junction',
      informationHours: '10:00 AM - 10:00 PM daily',
      informationPhone: '+60 3-3341 8821',
      announcement: 'Our Setia City Mall outlet is ready for dine-in and takeaway with the MY Rice House signatures, family set meals, and opening rewards for members.',
    },
    {
      name: 'MY Bistro',
      area: 'Puchong',
      address: 'IOI Mall Puchong',
      distance: '12.2 km',
      coordinates: { latitude: 3.0469, longitude: 101.6164 },
      hours: 'Open until 11:00 PM',
      openingDays: 'Monday to Friday',
      status: 'Open now',
      phone: '+60 3-8076 2208',
      image: 'linear-gradient(rgba(24, 7, 9, 0.16), rgba(24, 7, 9, 0.38)), url("https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=720&q=80")',
      facilities: ['Dine-in', 'Takeaway', 'Wheelchair access'],
    },
    {
      name: 'MY Express',
      area: 'Petaling Jaya',
      address: 'KL Sentral',
      distance: '7.5 km',
      coordinates: { latitude: 3.1341, longitude: 101.6861 },
      hours: 'Open until 9:30 PM',
      openingDays: 'Monday to Friday',
      status: 'Open now',
      phone: '+60 3-7611 7022',
      image: 'linear-gradient(rgba(24, 7, 9, 0.14), rgba(24, 7, 9, 0.36)), url("https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=720&q=80")',
      facilities: ['Quick pickup', 'Delivery', 'Cashless'],
    },
    {
      name: 'MY Hotpot',
      area: 'Petaling Jaya',
      address: '1 Utama',
      distance: '4.7 km',
      coordinates: { latitude: 3.1478, longitude: 101.6153 },
      hours: 'Open until 10:00 PM',
      openingDays: 'Monday to Friday',
      status: 'Open now',
      phone: '+60 3-7728 1888',
      image: 'linear-gradient(rgba(24, 7, 9, 0.14), rgba(24, 7, 9, 0.36)), url("https://images.unsplash.com/photo-1564759224907-65b945ff0e84?auto=format&fit=crop&w=720&q=80")',
      facilities: ['Dine-in', 'Family tables', 'Parking'],
    },
    {
      name: 'MY Wok',
      area: 'Kuala Lumpur',
      address: 'Mid Valley Megamall',
      distance: '6.1 km',
      coordinates: { latitude: 3.1182, longitude: 101.6776 },
      hours: 'Open until 10:00 PM',
      openingDays: 'Monday to Friday',
      status: 'Open now',
      phone: '+60 3-2282 1888',
      image: 'linear-gradient(rgba(24, 7, 9, 0.14), rgba(24, 7, 9, 0.34)), url("https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=720&q=80")',
      facilities: ['Dine-in', 'Takeaway', 'Cashless'],
      openingDate: '15 Jun 2025',
      announcement: 'Coming soon to Mid Valley Megamall with signature rice bowls and convenient mall pickup.',
    },
    {
      name: 'MY Noodle Bar',
      area: 'Petaling Jaya',
      address: 'Sunway Pyramid',
      distance: '10.6 km',
      coordinates: { latitude: 3.0733, longitude: 101.6072 },
      hours: 'Open until 10:00 PM',
      openingDays: 'Monday to Friday',
      status: 'Open now',
      phone: '+60 3-5638 1888',
      image: 'linear-gradient(rgba(24, 7, 9, 0.14), rgba(24, 7, 9, 0.36)), url("https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=720&q=80")',
      facilities: ['Dine-in', 'Takeaway', 'Cashless'],
    },
    {
      name: 'MY Kopitiam',
      area: 'Kuala Lumpur',
      address: 'The Gardens Mall',
      distance: '6.8 km',
      coordinates: { latitude: 3.1188, longitude: 101.6767 },
      hours: 'Open until 10:00 PM',
      openingDays: 'Monday to Friday',
      status: 'Open now',
      phone: '+60 3-2201 1888',
      image: 'linear-gradient(rgba(24, 7, 9, 0.12), rgba(24, 7, 9, 0.32)), url("https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=720&q=80")',
      facilities: ['Dine-in', 'Takeaway', 'Breakfast'],
    },
    {
      name: 'MY Tea House',
      area: 'Kuala Lumpur',
      address: 'Pavilion KL',
      distance: '9.3 km',
      coordinates: { latitude: 3.1491, longitude: 101.7135 },
      hours: 'Open until 10:30 PM',
      openingDays: 'Monday to Friday',
      status: 'Open now',
      phone: '+60 3-2110 1888',
      image: 'linear-gradient(rgba(24, 7, 9, 0.16), rgba(24, 7, 9, 0.36)), url("https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=720&q=80")',
      facilities: ['Dine-in', 'Tea sets', 'Dessert'],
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

  get mapOutlets() {
    return this.outlets;
  }

  get mapBounds() {
    const latitudes = this.mapOutlets.map((outlet) => outlet.coordinates.latitude);
    const longitudes = this.mapOutlets.map((outlet) => outlet.coordinates.longitude);

    return {
      minLatitude: Math.min(...latitudes),
      maxLatitude: Math.max(...latitudes),
      minLongitude: Math.min(...longitudes),
      maxLongitude: Math.max(...longitudes),
    };
  }

  get googleMapEmbedUrl(): SafeResourceUrl {
    if (this.activeMapOutlet) {
      const { latitude, longitude } = this.activeMapOutlet.coordinates;
      const mapUrl = `https://www.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`;

      return this.sanitizer.bypassSecurityTrustResourceUrl(mapUrl);
    }

    const bounds = this.mapBounds;
    const centerLatitude = (bounds.minLatitude + bounds.maxLatitude) / 2;
    const centerLongitude = (bounds.minLongitude + bounds.maxLongitude) / 2;
    const mapUrl = `https://www.google.com/maps?q=${centerLatitude},${centerLongitude}&z=11&output=embed`;

    return this.sanitizer.bypassSecurityTrustResourceUrl(mapUrl);
  }

  selectArea(area: string) {
    this.selectedArea = area;
    this.isAreaFilterOpen = false;
  }

  toggleAreaFilter() {
    this.isAreaFilterOpen = !this.isAreaFilterOpen;
  }

  showMapView() {
    this.isMapView = true;
    this.isMapPopupOpen = true;
    this.activeMapOutlet = this.activeMapOutlet || this.mapOutlets[0];
  }

  showListView() {
    this.isMapView = false;
    this.isMapPopupOpen = false;
  }

  closeMapPopup() {
    this.isMapPopupOpen = false;
    this.isMapView = false;
  }

  selectMapOutlet(outlet: any) {
    this.activeMapOutlet = outlet;
  }

  isActiveMapOutlet(outlet: any) {
    return this.activeMapOutlet === outlet;
  }

  getOutletPinStyle(outlet: any) {
    const bounds = this.mapBounds;
    const latitudeRange = bounds.maxLatitude - bounds.minLatitude || 1;
    const longitudeRange = bounds.maxLongitude - bounds.minLongitude || 1;
    const x = ((outlet.coordinates.longitude - bounds.minLongitude) / longitudeRange) * 74 + 13;
    const y = (1 - (outlet.coordinates.latitude - bounds.minLatitude) / latitudeRange) * 66 + 15;

    return {
      left: `${x}%`,
      top: `${y}%`,
    };
  }

  getDirectionsUrl(outlet: any) {
    const { latitude, longitude } = outlet.coordinates;

    return `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
  }

  getOutletInformationHeroBackground(outlet: any) {
    return outlet.image;
  }

  openOutlet(outlet: any) {
    this.selectedOutlet = outlet;
    this.activeOutletSection = 'info';
    this.isOutletInformationOpen = false;
    this.isMapView = false;
    this.isMapPopupOpen = false;
  }

  openNewsOutlet(item: any) {
    this.router.navigate(['/tabs/latest-news', item.id]);
  }

  closeOutlet(event?: Event) {
    event?.stopPropagation();
    this.selectedOutlet = null;
    this.activeOutletSection = 'info';
    this.isOutletInformationOpen = false;
    this.isMapView = false;
    this.isMapPopupOpen = false;

    this.router.navigate(['/tabs/tab2'], {
      queryParams: { section: 'outlets' },
      replaceUrl: true,
    });
  }

  openOutletInformation() {
    this.isOutletInformationOpen = true;
  }

  closeOutletInformation() {
    this.isOutletInformationOpen = false;
  }

  selectOutletSection(section: 'info' | 'menu' | 'promotion' | 'reviews') {
    this.activeOutletSection = section;
  }

  selectMenuCategory(category: string) {
    this.selectedMenuCategory = category;
  }

  isMealLiked(item: any) {
    return !!item && this.likedMealNames.has(item.name);
  }

  toggleMealLike(item: any, event?: Event) {
    event?.stopPropagation();

    if (!item) {
      return;
    }

    if (this.likedMealNames.has(item.name)) {
      this.likedMealNames.delete(item.name);
      return;
    }

    this.likedMealNames.add(item.name);
  }

  isOutletSaved(outlet: any) {
    return !!outlet && this.savedOutletNames.has(outlet.name);
  }

  toggleSavedOutlet(outlet: any, event?: Event) {
    event?.stopPropagation();

    if (!outlet) {
      return;
    }

    if (this.savedOutletNames.has(outlet.name)) {
      this.savedOutletNames.delete(outlet.name);
      return;
    }

    this.savedOutletNames.add(outlet.name);
  }

  useCurrentLocation() {
    if (!navigator.geolocation) {
      this.locationMessage = 'Location is not available on this device.';
      return;
    }

    this.isLocating = true;
    this.locationMessage = 'Finding outlets near you...';

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        this.outlets = this.outlets
          .map((outlet) => {
            const distanceInKm = this.getDistanceInKm(
              coords.latitude,
              coords.longitude,
              outlet.coordinates.latitude,
              outlet.coordinates.longitude,
            );

            return {
              ...outlet,
              distance: `${distanceInKm.toFixed(1)} km`,
              distanceValue: distanceInKm,
            };
          })
          .sort((a, b) => a.distanceValue - b.distanceValue);

        this.selectedArea = 'All';
        this.searchTerm = '';
        this.locationMessage = 'Showing outlets nearest to you.';
        this.isLocating = false;
      },
      () => {
        this.locationMessage = 'Location permission was not granted.';
        this.isLocating = false;
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      },
    );
  }

  private getDistanceInKm(
    startLatitude: number,
    startLongitude: number,
    endLatitude: number,
    endLongitude: number,
  ) {
    const earthRadiusInKm = 6371;
    const latitudeDelta = this.toRadians(endLatitude - startLatitude);
    const longitudeDelta = this.toRadians(endLongitude - startLongitude);
    const startLatitudeRadians = this.toRadians(startLatitude);
    const endLatitudeRadians = this.toRadians(endLatitude);

    const haversine =
      Math.sin(latitudeDelta / 2) ** 2 +
      Math.cos(startLatitudeRadians) *
        Math.cos(endLatitudeRadians) *
        Math.sin(longitudeDelta / 2) ** 2;

    return earthRadiusInKm * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
  }

  private toRadians(degrees: number) {
    return degrees * (Math.PI / 180);
  }

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sanitizer: DomSanitizer,
  ) {}

  ngOnInit() {
    this.route.queryParamMap.subscribe((params) => {
      const section = params.get('section');
      const outletName = params.get('outlet');

      this.activePageSection = 'outlets';

      if (outletName) {
        const matchingOutlet = this.outlets.find(
          (outlet) => outlet.name.toLowerCase() === outletName.toLowerCase(),
        );

        if (matchingOutlet) {
          this.openOutlet(matchingOutlet);
          return;
        }
      }

      if (section === 'menu') {
        this.activePageSection = 'outlets';
        this.selectedOutlet = this.outlets[0];
        this.activeOutletSection = 'menu';
        return;
      }

      if (section === 'promotion') {
        this.activePageSection = 'outlets';
        this.selectedOutlet = this.outlets[0];
        this.activeOutletSection = 'promotion';
        return;
      }

      this.selectedOutlet = null;
      this.activeOutletSection = 'info';
    });
  }

}


