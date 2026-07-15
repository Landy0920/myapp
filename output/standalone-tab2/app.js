const asset = "../../src/assets/";
const state = {
  searchTerm: "",
  selectedArea: "All",
  selectedOutlet: null,
  activeMapOutlet: null,
  activeOutletSection: "info",
  selectedMenuCategory: "All",
  isAreaFilterOpen: false,
  isMapPopupOpen: false,
  savedOutletNames: new Set(),
  newReview: { rating: 5, text: "" },
};

const areas = ["All", "Petaling Jaya", "Shah Alam", "Puchong", "Kuala Lumpur"];
const menuCategories = ["All", "Rice", "Noodle", "Side Dish", "Drinks"];
const menuItems = [
  ["Roasted Chicken Rice", "烧鸡饭", "RM 11.90", "Rice", "dish-roasted-chicken-rice.jpg"],
  ["Hakka Pork Rice", "客家猪肉饭", "RM 14.90", "Rice", "dish-hakka-pork-rice.jpg"],
  ["Sweet & Sour Pork Rice", "咕噜肉饭", "RM 12.90", "Rice", "dish-sweet-sour-pork-rice.jpg"],
  ["Salted Egg Chicken Rice", "咸蛋鸡饭", "RM 14.90", "Rice", "dish-salted-egg-chicken-rice.jpg"],
  ["Dong Po Pork Rice", "Traditional braised pork belly", "RM 12.90", "Rice", "new-dishes-ad.jpg"],
  ["Curry Chicken Rice", "咖喱鸡饭", "RM 11.90", "Rice", "dish-salted-egg-chicken-rice.jpg"],
].map(([name, chineseName, price, category, image]) => ({ name, chineseName, price, category, image: asset + image }));

const rankingItems = [
  ["1", "Roasted Chicken Rice", "烧鸡饭", "1.2k", "dish-roasted-chicken-rice.jpg"],
  ["2", "Sweet & Sour Pork Rice", "咕噜肉饭", "982", "dish-sweet-sour-pork-rice.jpg"],
  ["3", "Hakka Pork Rice", "客家猪肉饭", "874", "dish-hakka-pork-rice.jpg"],
  ["4", "Salted Egg Chicken Rice", "咸蛋鸡饭", "642", "dish-salted-egg-chicken-rice.jpg"],
].map(([rank, name, chineseName, likes, image]) => ({ rank: Number(rank), name, chineseName, likes, image: `url("${asset}${image}")` }));

const recommendedItems = [
  ["Signature Hakka Pork Belly", "招牌客家肉", "RM 14.90", "754", "new-dishes-ad.jpg"],
  ["Curry Chicken Rice", "咖喱鸡饭", "RM 9.90", "642", "dish-salted-egg-chicken-rice.jpg"],
  ["Sambal Pork Rice", "参巴猪肉饭", "RM 9.90", "348", "dish-hakka-pork-rice.jpg"],
  ["Roasted Chicken Rice", "烧鸡饭", "RM 10.90", "812", "dish-roasted-chicken-rice.jpg"],
  ["Sweet & Sour Pork Rice", "咕噜肉饭", "RM 11.90", "586", "dish-sweet-sour-pork-rice.jpg"],
  ["Salted Egg Chicken Rice", "咸蛋鸡饭", "RM 12.90", "469", "dish-salted-egg-chicken-rice.jpg"],
  ["Dong Po Pork Rice", "Braised pork belly", "RM 12.90", "703", "dong-po-pork-belly.jpg"],
].map(([name, chineseName, price, likes, image]) => ({ name, chineseName, price, likes, image: `url("${asset}${image}")` }));

const newArrival = {
  badge: "NEW",
  name: "东坡肉",
  description: "Stir-fried Green Beans with Minced Pork",
  price: "RM 7.90",
  image: `url("${asset}new-dishes-ad.jpg")`,
};

const promotions = [
  ["Member Lunch Set", "Choose any economy rice combo with iced tea.", "RM 12.90", "Today", "pricetag", "Available at this outlet", "dish-roasted-chicken-rice.jpg", ""],
  ["2nd Bowl 50% Off", "Available for dine-in orders after 6 PM.", "Yesterday", "Limited", "time-outline", "Available at this outlet", "dish-salted-egg-chicken-rice.jpg", "50% OFF"],
  ["Free Dessert", "Redeem with orders above RM 35.", "Rewards", "New", "gift-outline", "Available at this outlet", "new-dishes-ad.jpg", ""],
].map(([title, description, price, badge, metaIcon, metaLabel, image, discount]) => ({ title, description, price, badge, metaIcon, metaLabel, image: asset + image, discount }));

let outlets = [
  { name: "My Mixed Rice", area: "Puchong", address: "IOI Boulevard, Puchong", distance: "0.1 m", coordinates: { latitude: 3.1188, longitude: 101.6228 }, hours: "Open until 10:00 PM", status: "Open now", phone: "+60 3-7728 1888", image: `url("${asset}mixedricelogo.jpeg")`, facilities: ["Dine-in", "Takeaway", "Parking"] },
  { name: "MY Rice House", area: "Shah Alam", address: "Setia City Mall, Shah Alam", distance: "8.4 km", coordinates: { latitude: 3.1099, longitude: 101.4606 }, hours: "Open until 10:30 PM", status: "Open now", phone: "+60 3-3342 0911", image: 'linear-gradient(rgba(24, 7, 9, 0.12), rgba(24, 7, 9, 0.34)), url("https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=720&q=80")', facilities: ["Dine-in", "Delivery", "Family tables"] },
  { name: "MY Bistro", area: "Puchong", address: "IOI Mall Puchong", distance: "12.2 km", coordinates: { latitude: 3.0469, longitude: 101.6164 }, hours: "Open until 11:00 PM", status: "Open now", phone: "+60 3-8076 2208", image: 'linear-gradient(rgba(24, 7, 9, 0.16), rgba(24, 7, 9, 0.38)), url("https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=720&q=80")', facilities: ["Dine-in", "Takeaway", "Wheelchair access"] },
  { name: "MY Express", area: "Petaling Jaya", address: "KL Sentral", distance: "7.5 km", coordinates: { latitude: 3.1341, longitude: 101.6861 }, hours: "Open until 9:30 PM", status: "Open now", phone: "+60 3-7611 7022", image: 'linear-gradient(rgba(24, 7, 9, 0.14), rgba(24, 7, 9, 0.36)), url("https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=720&q=80")', facilities: ["Quick pickup", "Delivery", "Cashless"] },
  { name: "MY Hotpot", area: "Petaling Jaya", address: "1 Utama", distance: "4.7 km", coordinates: { latitude: 3.1478, longitude: 101.6153 }, hours: "Open until 10:00 PM", status: "Open now", phone: "+60 3-7728 1888", image: 'linear-gradient(rgba(24, 7, 9, 0.14), rgba(24, 7, 9, 0.36)), url("https://images.unsplash.com/photo-1564759224907-65b945ff0e84?auto=format&fit=crop&w=720&q=80")', facilities: ["Dine-in", "Family tables", "Parking"] },
  { name: "MY Wok", area: "Kuala Lumpur", address: "Mid Valley Megamall", distance: "6.1 km", coordinates: { latitude: 3.1182, longitude: 101.6776 }, hours: "Open until 10:00 PM", status: "Open now", phone: "+60 3-2282 1888", image: 'linear-gradient(rgba(24, 7, 9, 0.14), rgba(24, 7, 9, 0.34)), url("https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=720&q=80")', facilities: ["Dine-in", "Takeaway", "Cashless"] },
  { name: "MY Noodle Bar", area: "Petaling Jaya", address: "Sunway Pyramid", distance: "10.6 km", coordinates: { latitude: 3.0733, longitude: 101.6072 }, hours: "Open until 10:00 PM", status: "Open now", phone: "+60 3-5638 1888", image: 'linear-gradient(rgba(24, 7, 9, 0.14), rgba(24, 7, 9, 0.36)), url("https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=720&q=80")', facilities: ["Dine-in", "Takeaway", "Cashless"] },
  { name: "MY Kopitiam", area: "Kuala Lumpur", address: "The Gardens Mall", distance: "6.8 km", coordinates: { latitude: 3.1188, longitude: 101.6767 }, hours: "Open until 10:00 PM", status: "Open now", phone: "+60 3-2201 1888", image: 'linear-gradient(rgba(24, 7, 9, 0.12), rgba(24, 7, 9, 0.32)), url("https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=720&q=80")', facilities: ["Dine-in", "Takeaway", "Breakfast"] },
  { name: "MY Tea House", area: "Kuala Lumpur", address: "Pavilion KL", distance: "9.3 km", coordinates: { latitude: 3.1491, longitude: 101.7135 }, hours: "Open until 10:30 PM", status: "Open now", phone: "+60 3-2110 1888", image: 'linear-gradient(rgba(24, 7, 9, 0.16), rgba(24, 7, 9, 0.36)), url("https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=720&q=80")', facilities: ["Dine-in", "Tea sets", "Dessert"] },
];

let outletReviews = [
  { badge: "Fresh dishes", score: "4.9", text: "The roasted chicken rice was still warm when I arrived, and the staff packed the sauce separately.", date: "28 Apr 2024", initials: "AL", name: "Aaron Lim", count: 8 },
  { badge: "Fast pickup", score: "4.7", text: "Ordered ahead before office lunch. Everything was ready in under ten minutes.", date: "16 Apr 2024", initials: "SK", name: "Siti Kamal", count: 19 },
];

const $ = (selector) => document.querySelector(selector);
const filteredOutlets = () => {
  const term = state.searchTerm.trim().toLowerCase();
  return outlets.filter((outlet) => {
    const matchesArea = state.selectedArea === "All" || outlet.area === state.selectedArea;
    const matchesSearch = !term || outlet.name.toLowerCase().includes(term) || outlet.address.toLowerCase().includes(term) || outlet.area.toLowerCase().includes(term);
    return matchesArea && matchesSearch;
  });
};

const directionsUrl = (outlet) => `https://www.google.com/maps/search/?api=1&query=${outlet.coordinates.latitude},${outlet.coordinates.longitude}`;
const mapBounds = () => ({
  minLatitude: Math.min(...outlets.map((o) => o.coordinates.latitude)),
  maxLatitude: Math.max(...outlets.map((o) => o.coordinates.latitude)),
  minLongitude: Math.min(...outlets.map((o) => o.coordinates.longitude)),
  maxLongitude: Math.max(...outlets.map((o) => o.coordinates.longitude)),
});
const pinStyle = (outlet) => {
  const b = mapBounds();
  const x = ((outlet.coordinates.longitude - b.minLongitude) / (b.maxLongitude - b.minLongitude || 1)) * 74 + 13;
  const y = (1 - (outlet.coordinates.latitude - b.minLatitude) / (b.maxLatitude - b.minLatitude || 1)) * 66 + 15;
  return `left:${x}%;top:${y}%`;
};
const googleMapUrl = () => {
  const outlet = state.activeMapOutlet;
  if (outlet) return `https://www.google.com/maps?q=${outlet.coordinates.latitude},${outlet.coordinates.longitude}&z=15&output=embed`;
  const b = mapBounds();
  return `https://www.google.com/maps?q=${(b.minLatitude + b.maxLatitude) / 2},${(b.minLongitude + b.maxLongitude) / 2}&z=11&output=embed`;
};
const starIcons = () => Array.from({ length: 5 }, () => '<ion-icon name="star" aria-hidden="true"></ion-icon>').join("");

function renderAreas() {
  $("#areaMenu").innerHTML = areas.map((area) => `<button type="button" class="${state.selectedArea === area ? "active" : ""}" data-area="${area}">${area}</button>`).join("");
}

function renderOutlets() {
  const list = filteredOutlets();
  $("#outletCount").textContent = `${list.length} outlets found`;
  $("#emptyState").classList.toggle("hidden", list.length !== 0);
  $("#outletCards").innerHTML = list.map((outlet, index) => `
    <article class="outlet-card" tabindex="0" role="button" data-open="${outlet.name}">
      <div class="outlet-image" style="background-image:${outlet.image}"></div>
      <div class="outlet-details">
        <div class="outlet-heading"><div><h3>${outlet.name}</h3><p>${outlet.address}</p></div><span>${outlet.distance}</span></div>
        <div class="outlet-meta"><span class="status-dot" aria-hidden="true"></span><strong>${outlet.status}</strong><span>${outlet.hours}</span></div>
        <div class="facility-row" aria-label="Facilities">${outlet.facilities.map((f) => `<span>${f}</span>`).join("")}</div>
        <div class="action-row">
          <a href="tel:${outlet.phone}" aria-label="Call outlet"><ion-icon name="call-outline" aria-hidden="true"></ion-icon>Call</a>
          <a href="${directionsUrl(outlet)}" target="_blank" rel="noopener noreferrer" aria-label="Get directions to ${outlet.name}"><ion-icon name="navigate-outline" aria-hidden="true"></ion-icon>Directions</a>
        </div>
      </div>
    </article>`).join("");
}

function renderMapPanel() {
  const active = state.activeMapOutlet || outlets[0];
  state.activeMapOutlet = active;
  $("#mapPanelMount").innerHTML = `
    <section class="outlet-map-panel" aria-label="All outlet locations">
      <div class="outlet-map" aria-label="Google Map showing every outlet pin">
        <iframe class="google-map-frame" title="Google Map of outlets" src="${googleMapUrl()}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        ${outlets.map((outlet, index) => `<button type="button" class="outlet-pin ${outlet === active ? "active" : ""}" style="${pinStyle(outlet)}" data-map="${outlet.name}" aria-label="Show ${outlet.name} on map"><span>${index + 1}</span></button>`).join("")}
        <article class="map-selected-card">
          <div class="map-selected-photo" style="background-image:${active.image}"></div>
          <div><h3>${active.name}</h3><p>${active.address}</p><span>${active.distance} · ${active.status}</span></div>
          <button type="button" data-open="${active.name}">View</button>
        </article>
      </div>
      <div class="map-outlet-list" aria-label="Outlet locations on map">
        ${outlets.map((outlet, index) => `<article class="map-outlet-item ${outlet === active ? "active" : ""}" tabindex="0" role="button" data-map="${outlet.name}" aria-label="Show ${outlet.name} on map"><span>${index + 1}</span><div><h3>${outlet.name}</h3><p>${outlet.address}</p></div><a href="${directionsUrl(outlet)}" target="_blank" rel="noopener noreferrer" aria-label="Get directions to ${outlet.name}"><ion-icon name="navigate-outline" aria-hidden="true"></ion-icon></a></article>`).join("")}
      </div>
    </section>`;
}

function renderDetail() {
  const outlet = state.selectedOutlet;
  $("#outletsPage").classList.toggle("hidden", !!outlet);
  $("#detailPage").classList.toggle("hidden", !outlet);
  if (!outlet) return;
  const saved = state.savedOutletNames.has(outlet.name);
  $("#detailPage").innerHTML = `
    <section class="detail-hero">
      <div class="detail-toolbar">
        <button type="button" aria-label="Back to outlets" id="backToOutlets"><ion-icon name="arrow-back-outline" aria-hidden="true"></ion-icon></button>
        <div class="detail-title"><h1>${outlet.name}</h1><p>${outlet.address}</p><strong>${outlet.hours}</strong></div>
        <button type="button" id="saveOutlet" aria-label="${saved ? "Unsave outlet" : "Save outlet"}"><ion-icon name="${saved ? "heart" : "heart-outline"}" aria-hidden="true"></ion-icon></button>
      </div>
      <div class="hero-photo" style="background-image:${outlet.image}"></div>
    </section>
    <nav class="detail-tabs" aria-label="Outlet sections">
      ${[["info","information-circle-outline","Info"],["menu","restaurant-outline","Menu"],["promotion","pricetag-outline","Promotion"],["reviews","chatbubble-ellipses-outline","Reviews"]].map(([key, icon, label]) => `<button type="button" class="${state.activeOutletSection === key ? "active" : ""}" data-section="${key}"><ion-icon name="${icon}" aria-hidden="true"></ion-icon><span>${label}</span></button>`).join("")}
    </nav>
    <div id="sectionMount">${renderSection()}</div>`;
}

function renderSection() {
  if (state.activeOutletSection === "menu") {
    const items = state.selectedMenuCategory === "All" ? menuItems : menuItems.filter((item) => item.category === state.selectedMenuCategory);
    return `<section class="menu-page" aria-label="Outlet menu"><nav class="menu-categories" aria-label="Menu categories">${menuCategories.map((c) => `<button type="button" class="${state.selectedMenuCategory === c ? "active" : ""}" data-category="${c}">${c}</button>`).join("")}</nav><div class="menu-list">${items.map((item) => `<article class="menu-item"><div class="menu-photo"><img src="${item.image}" alt="${item.name}"></div><div class="menu-copy"><h2>${item.name}</h2><p>${item.chineseName}</p><span>${item.price}</span></div></article>`).join("")}</div></section>`;
  }
  if (state.activeOutletSection === "promotion") {
    return `<section class="promotion-page" aria-label="Outlet promotions"><div class="promotion-title"><h2>Promotions</h2></div>${promotions.map((p) => `<article class="promo-card"><div class="promo-copy"><span class="promo-badge">${p.badge}</span><h3>${p.title}</h3><p>${p.description}</p><div class="promo-meta"><span class="promo-meta-lead"><ion-icon name="${p.metaIcon}" aria-hidden="true"></ion-icon><strong>${p.price}</strong></span><span class="promo-divider" aria-hidden="true"></span><span>${p.metaLabel}</span></div></div><div class="promo-visual"><span class="sparkle sparkle-one" aria-hidden="true"></span><span class="sparkle sparkle-two" aria-hidden="true"></span><img src="${p.image}" alt="${p.title}">${p.discount ? `<strong class="discount-burst">${p.discount}</strong>` : ""}</div></article>`).join("")}</section>`;
  }
  if (state.activeOutletSection === "reviews") return renderReviews();
  return `<section class="recommended-section recommended-section-top" aria-label="Recommended dishes"><div class="ranking-title"><h2>Recommended</h2></div><div class="recommended-row"><div class="recommended-track">${[...recommendedItems, ...recommendedItems].map((item) => `<article class="recommended-card"><div class="recommended-photo" style="background-image:${item.image}"></div><div class="recommended-copy"><h3>${item.name}</h3><p>${item.chineseName}</p><div><span>${item.price}</span><strong><ion-icon name="heart-outline" aria-hidden="true"></ion-icon>${item.likes}</strong></div></div></article>`).join("")}</div></div></section><section class="ranking-section" aria-label="Ranking Economy Rice"><div class="ranking-title"><h2>Ranking (Economy Rice)</h2></div>${rankingItems.map((item) => `<article class="ranking-item"><span class="rank-badge ${item.rank > 1 ? "rank-muted" : ""}">${item.rank}</span><div class="dish-photo" style="background-image:${item.image}"></div><div class="dish-copy"><h3>${item.name}</h3><p>${item.chineseName}</p></div><div class="likes"><ion-icon name="thumbs-up" aria-hidden="true"></ion-icon><strong>${item.likes}</strong></div></article>`).join("")}</section><section class="arrival-section" aria-label="New arrivals"><div class="ranking-title"><h2>New Arrivals</h2></div><article class="arrival-card"><div class="arrival-copy"><span>${newArrival.badge}</span><h3>${newArrival.name}</h3><p>${newArrival.description}</p><strong>${newArrival.price}</strong></div><div class="arrival-photo" style="background-image:${newArrival.image}"></div></article></section>`;
}

function renderReviews() {
  const breakdown = [[5,88],[4,8],[3,2],[2,1],[1,1]];
  return `<section class="reviews-page" aria-label="Outlet reviews"><div class="reviews-heading"><div><h2>Reviews</h2><p>128 diners rated this outlet</p></div><button type="button" id="writeReview"><span>Write Review</span><ion-icon name="create-outline" aria-hidden="true"></ion-icon></button></div><section class="review-summary-card" aria-label="Rating summary"><div class="score-block"><strong>4.8</strong><div aria-label="Average rating 4.8 out of 5">${starIcons()}</div><span>Excellent overall</span></div><div class="rating-breakdown">${breakdown.map(([stars, percent]) => `<div class="rating-row"><span>${stars}</span><ion-icon name="star" aria-hidden="true"></ion-icon><div class="rating-track"><span style="width:${percent}%"></span></div><strong>${percent}%</strong></div>`).join("")}</div></section><div class="review-filter-row" aria-label="Review filters"><button type="button" class="active">All</button><button type="button">Food</button><button type="button">Service</button><button type="button">Pickup</button></div><section class="review-list" aria-label="Customer review list"><article class="review-card featured-review"><div class="review-card-head"><span><ion-icon name="star" aria-hidden="true"></ion-icon>Excellent</span><strong>4.8</strong></div><p>Friendly service, fresh dishes, and quick pickup during lunch hour.</p><div class="review-stars" aria-label="5 out of 5 stars">${starIcons()}<span>12 May 2024</span></div><div class="review-author-row"><div class="review-avatar">JW</div><div><h3>Jane Wong</h3><span>12 Reviews</span></div><button type="button" aria-label="More actions"><ion-icon name="ellipsis-vertical" aria-hidden="true"></ion-icon></button></div></article>${outletReviews.map((r) => `<article class="review-card"><div class="review-card-head"><span>${r.badge}</span><strong>${r.score}</strong></div><p>${r.text}</p><div class="review-stars" aria-label="${r.score} out of 5 stars">${starIcons()}<span>${r.date}</span></div><div class="review-author-row"><div class="review-avatar">${r.initials}</div><div><h3>${r.name}</h3><span>${r.count} Reviews</span></div><button type="button" aria-label="More actions"><ion-icon name="ellipsis-vertical" aria-hidden="true"></ion-icon></button></div></article>`).join("")}</section></section>`;
}

function openOutlet(name) {
  state.selectedOutlet = outlets.find((outlet) => outlet.name === name);
  state.activeOutletSection = "info";
  state.isMapPopupOpen = false;
  $("#mapPopupBackdrop").classList.add("hidden");
  renderDetail();
  window.scrollTo(0, 0);
}

function renderReviewModal(open = false) {
  $("#reviewModalMount").innerHTML = open ? `<div class="review-modal-backdrop" id="reviewBackdrop" aria-hidden="true"></div><section class="review-modal" role="dialog" aria-modal="true" aria-labelledby="reviewFormTitle"><header><div><h3 id="reviewFormTitle">Write Review</h3><p>Share your latest outlet experience</p></div><button type="button" id="closeReview" aria-label="Close review form"><ion-icon name="close" aria-hidden="true"></ion-icon></button></header><form id="reviewForm"><label><span>Rating</span><div class="review-rating-picker" aria-label="Select rating">${[1,2,3,4,5].map((n) => `<button type="button" class="${n <= state.newReview.rating ? "active" : ""}" data-rating="${n}" aria-label="${n} star rating"><ion-icon name="star" aria-hidden="true"></ion-icon></button>`).join("")}</div></label><label><span>Review</span><textarea id="reviewText" name="reviewText" placeholder="Tell us what stood out" rows="4" required>${state.newReview.text}</textarea></label><div class="review-form-actions"><button type="button" id="cancelReview">Cancel</button><button type="submit" ${state.newReview.text.trim() ? "" : "disabled"}>Submit</button></div></form></section>` : "";
}

document.addEventListener("click", (event) => {
  const area = event.target.closest("[data-area]");
  if (area) { state.selectedArea = area.dataset.area; state.isAreaFilterOpen = false; $("#areaMenu").classList.add("hidden"); $("#filterToggle").classList.toggle("active", false); renderAreas(); renderOutlets(); return; }
  const open = event.target.closest("[data-open]");
  if (open) { if (!event.target.closest("a")) openOutlet(open.dataset.open); return; }
  const map = event.target.closest("[data-map]");
  if (map) { state.activeMapOutlet = outlets.find((o) => o.name === map.dataset.map); renderMapPanel(); return; }
  const section = event.target.closest("[data-section]");
  if (section) { state.activeOutletSection = section.dataset.section; renderDetail(); return; }
  const category = event.target.closest("[data-category]");
  if (category) { state.selectedMenuCategory = category.dataset.category; renderDetail(); return; }
  const rating = event.target.closest("[data-rating]");
  if (rating) { state.newReview.rating = Number(rating.dataset.rating); renderReviewModal(true); return; }
  if (event.target.closest("#backToOutlets")) { state.selectedOutlet = null; renderDetail(); return; }
  if (event.target.closest("#saveOutlet")) { const name = state.selectedOutlet.name; state.savedOutletNames.has(name) ? state.savedOutletNames.delete(name) : state.savedOutletNames.add(name); renderDetail(); return; }
  if (event.target.closest("#showMapButton")) { state.activeMapOutlet ||= outlets[0]; $("#mapPopupBackdrop").classList.remove("hidden"); renderMapPanel(); return; }
  if (event.target.closest("#closeMapButton") || event.target.id === "mapPopupBackdrop") { $("#mapPopupBackdrop").classList.add("hidden"); return; }
  if (event.target.closest("#filterToggle")) { state.isAreaFilterOpen = !state.isAreaFilterOpen; $("#areaMenu").classList.toggle("hidden", !state.isAreaFilterOpen); $("#filterToggle").classList.toggle("active", state.selectedArea !== "All"); $("#filterToggle").setAttribute("aria-expanded", String(state.isAreaFilterOpen)); return; }
  if (event.target.closest("#writeReview")) { renderReviewModal(true); return; }
  if (event.target.closest("#closeReview") || event.target.closest("#cancelReview") || event.target.id === "reviewBackdrop") { renderReviewModal(false); return; }
});

document.addEventListener("input", (event) => {
  if (event.target.id === "searchInput") { state.searchTerm = event.target.value; renderOutlets(); }
  if (event.target.id === "reviewText") { state.newReview.text = event.target.value; renderReviewModal(true); $("#reviewText").focus(); $("#reviewText").setSelectionRange(state.newReview.text.length, state.newReview.text.length); }
});

document.addEventListener("submit", (event) => {
  if (event.target.id !== "reviewForm") return;
  event.preventDefault();
  const text = state.newReview.text.trim();
  if (!text) return;
  outletReviews.unshift({ badge: "New review", score: state.newReview.rating.toFixed(1), text, date: "Just now", initials: "GD", name: "Guest Diner", count: 1 });
  state.newReview = { rating: 5, text: "" };
  renderReviewModal(false);
  renderDetail();
});

$("#locateButton").addEventListener("click", () => {
  const label = $("#locationMessage");
  const icon = $("#locateButton ion-icon");
  if (!navigator.geolocation) { label.textContent = "Location is not available on this device."; return; }
  label.textContent = "Finding outlets near you...";
  icon.setAttribute("name", "sync-outline");
  navigator.geolocation.getCurrentPosition(({ coords }) => {
    outlets = outlets.map((outlet) => {
      const km = getDistanceInKm(coords.latitude, coords.longitude, outlet.coordinates.latitude, outlet.coordinates.longitude);
      return { ...outlet, distance: `${km.toFixed(1)} km`, distanceValue: km };
    }).sort((a, b) => a.distanceValue - b.distanceValue);
    state.selectedArea = "All";
    state.searchTerm = "";
    $("#searchInput").value = "";
    label.textContent = "Showing outlets nearest to you.";
    icon.setAttribute("name", "locate-outline");
    renderAreas();
    renderOutlets();
  }, () => {
    label.textContent = "Location permission was not granted.";
    icon.setAttribute("name", "locate-outline");
  }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
});

function getDistanceInKm(startLatitude, startLongitude, endLatitude, endLongitude) {
  const earthRadiusInKm = 6371;
  const latitudeDelta = toRadians(endLatitude - startLatitude);
  const longitudeDelta = toRadians(endLongitude - startLongitude);
  const startLatitudeRadians = toRadians(startLatitude);
  const endLatitudeRadians = toRadians(endLatitude);
  const haversine = Math.sin(latitudeDelta / 2) ** 2 + Math.cos(startLatitudeRadians) * Math.cos(endLatitudeRadians) * Math.sin(longitudeDelta / 2) ** 2;
  return earthRadiusInKm * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
}
function toRadians(degrees) { return degrees * (Math.PI / 180); }

renderAreas();
renderOutlets();
