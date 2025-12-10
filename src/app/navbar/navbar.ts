import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../auth';

@Component({
  selector: 'app-navbar',
  standalone:false,
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar {

  // dropdown open/close
  dropdownOpen = false;

  // category states
  showVeg = false;
  showNonVeg = false;
  showDessert = false;

  // FOOD DATA
  vegFood = [
    { name: 'Paneer Butter Masala', price: 180 },
    { name: 'Veg Biryani', price: 150 },
    { name: 'Gobi 65', price: 120 }
  ];

  nonVegFood = [
    { name: 'Chicken Biryani', price: 220 },
    { name: 'Mutton Curry', price: 350 },
    { name: 'Fish Fry', price: 180 }
  ];

  dessertFood = [
    { name: 'Chocolate Cake', price: 90 },
    { name: 'Ice Cream', price: 60 },
    { name: 'Gulab Jamun', price: 70 }
  ];

  constructor(public auth: Auth, private router: Router) {}

  toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
  }

  toggleCategory(type: string) {
    if (type === 'veg') {
      this.showVeg = !this.showVeg;
      this.showNonVeg = false;
      this.showDessert = false;
    }
    if (type === 'nonveg') {
      this.showNonVeg = !this.showNonVeg;
      this.showVeg = false;
      this.showDessert = false;
    }
    if (type === 'dessert') {
      this.showDessert = !this.showDessert;
      this.showVeg = false;
      this.showNonVeg = false;
    }
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
