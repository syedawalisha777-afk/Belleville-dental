// Products array
var products = [
  { id: 1, category: "toothpaste", name: "Fresh Mint Toothpaste", price: 450, image: "assets/images/fresh-mint-toothpaste.jpeg", desc: "Fresh mint flavor for everyday brushing." },
  { id: 2, category: "toothpaste", name: "Whitening Toothpaste", price: 520, image: "assets/images/whitenting.jpeg", desc: "Helps remove surface stains for a brighter-looking smile." },
  { id: 3, category: "toothpaste", name: "Sensitive Care Toothpaste", price: 600, image: "assets/images/seneitive.jpeg", desc: "Gentle daily care for sensitive teeth." },
  { id: 4, category: "toothpaste", name: "Herbal Toothpaste", price: 480, image: "assets/images/herbal.jpeg", desc: "Herbal-inspired formula for daily oral care." },
  { id: 5, category: "toothpaste", name: "Kids Bubblegum Toothpaste", price: 390, image: "assets/images/bubblegum.jpeg", desc: "Mild bubblegum flavor for kids’ brushing time." },
  { id: 6, category: "toothpaste", name: "Enamel Care Toothpaste", price: 650, image: "assets/images/enamel-care.jpeg", desc: "Daily care formulated to support enamel protection." },
  { id: 7, category: "toothpaste", name: "Total Care Toothpaste", price: 550, image: "assets/images/total-care.jpeg", desc: "All-round daily oral hygiene care." },
  { id: 8, category: "toothpaste", name: "Charcoal Toothpaste", price: 580, image: "assets/images/charcoal.jpeg", desc: "Charcoal-inspired toothpaste for daily brushing." },
  { id: 9, category: "toothbrush", name: "Soft Bristle Toothbrush", price: 250, image: "assets/images/soft-bristle-toothbrush.jpeg", desc: "Soft bristles for comfortable everyday brushing." },
  { id: 10, category: "toothbrush", name: "Medium Bristle Toothbrush", price: 270, image: "assets/images/medium-bristle-toothbrush.jpeg", desc: "Medium bristles for a thorough clean." },
  { id: 11, category: "toothbrush", name: "Compact Head Toothbrush", price: 300, image: "assets/images/compect-head.jpeg", desc: "Compact head for reaching smaller areas." },
  { id: 12, category: "toothbrush", name: "Gum Care Toothbrush", price: 350, image: "assets/images/gum-care.jpeg", desc: "Gentle bristles designed for gum care." },
  { id: 13, category: "toothbrush", name: "Bamboo Toothbrush", price: 320, image: "assets/images/bambo.jpeg", desc: "Bamboo-style handle with soft bristles." },
  { id: 14, category: "toothbrush", name: "Travel Toothbrush", price: 280, image: "assets/images/travel-tooth.jpeg", desc: "Compact toothbrush for brushing on the go." },
  { id: 15, category: "toothbrush", name: "Kids Character Toothbrush", price: 260, image: "assets/images/kids-character.jpeg", desc: "Fun handle design for children." },
  { id: 16, category: "toothbrush", name: "Tongue Cleaner Brush", price: 330, image: "assets/images/tongue-cleaner.jpeg", desc: "Brush with tongue-cleaning feature." },
  { id: 17, category: "kids", name: "Happy Kids Toothpaste", price: 390, image: "assets/images/happy-kids-toothpaste.jpeg", desc: "Kid-friendly flavor for daily brushing." },
  { id: 18, category: "kids", name: "Kids Electric Brush", price: 1650, image: "assets/images/kids-electric-brush.jpeg", desc: "Small brush head for a child-friendly routine." },
  { id: 19, category: "kids", name: "Animal Print Toothbrush", price: 280, image: "assets/images/animal-print-toothbrushes.jpeg", desc: "Colorful animal-themed toothbrush." },
  { id: 20, category: "kids", name: "Kids Mouth Rinse", price: 450, image: "assets/images/kids-mouth-rise.jpeg", desc: "Mild mouth rinse for supervised use." },
  { id: 21, category: "kids", name: "Toothbrushing Timer", price: 520, image: "assets/images/toothbrushing-timer.jpeg", desc: "Helps children brush for the recommended time." },
  { id: 22, category: "kids", name: "Fun Floss Picks", price: 300, image: "assets/images/fun-floss-picks.jpeg", desc: "Easy-grip floss picks for supervised flossing." },
  { id: 23, category: "kids", name: "Dental Care Kit for Kids", price: 850, image: "assets/images/dental-carekit-forkids.jpeg", desc: "A handy set of children’s dental care essentials." },
  { id: 24, category: "kids", name: "Kids Travel Dental Set", price: 690, image: "assets/images/kids-travel-dental.jpeg", desc: "Compact dental care set for trips and sleepovers." },
  { id: 25, category: "electric", name: "Electric Toothbrush", price: 3500, image: "assets/images/electric-toothbrushes.jpeg", desc: "Powered brushing for a convenient daily routine." },
  { id: 26, category: "electric", name: "Electric Brush Replacement Heads", price: 1200, image: "assets/images/electric-brush-replace-heads.jpeg", desc: "Replacement heads compatible with selected brush models." },
  { id: 27, category: "electric", name: "Water Flosser", price: 4800, image: "assets/images/water-flosser.jpeg", desc: "Water stream cleaning between teeth and along the gumline." },
  { id: 28, category: "electric", name: "Rechargeable Toothbrush", price: 3200, image: "assets/images/rechargeable-toothbrushes.jpeg", desc: "Rechargeable powered toothbrush for daily use." },
  { id: 29, category: "electric", name: "Portable Water Flosser", price: 5200, image: "assets/images/portable-water-floss.jpeg", desc: "Compact water flosser for travel and home." },
  { id: 30, category: "electric", name: "UV Brush Sanitizer", price: 2400, image: "assets/images/uv-brush-sanitixer.jpeg", desc: "Brush storage accessory with sanitizing feature." },
  { id: 31, category: "electric", name: "Electric Brush Charger", price: 900, image: "assets/images/electric-brush-charger.jpeg", desc: "Charging accessory for compatible toothbrushes." },
  { id: 32, category: "electric", name: "Electric Dental Travel Case", price: 1100, image: "assets/images/electric-dental-travel-case.jpeg", desc: "Protective case for selected electric brush models." },
  { id: 33, category: "special", name: "Dental Floss", price: 280, image: "assets/images/dental-floss.jpeg", desc: "Floss for cleaning between teeth." },
  { id: 34, category: "special", name: "Interdental Brushes", price: 350, image: "assets/images/interdental-brushes.jpeg", desc: "Small brushes for cleaning between teeth." },
  { id: 35, category: "special", name: "Orthodontic Wax", price: 420, image: "assets/images/orthodontic-wax.jpeg", desc: "Wax for braces-related comfort; use as directed." },
  { id: 36, category: "special", name: "Denture Cleaning Tablets", price: 600, image: "assets/images/denture-cleaning.jpeg", desc: "Cleaning tablets for removable dentures." },
  { id: 37, category: "special", name: "Mouthwash", price: 500, image: "assets/images/mouthwash.jpeg", desc: "Mouth rinse for an added oral-care step." },
  { id: 38, category: "special", name: "Tongue Scraper", price: 250, image: "assets/images/tongue-scraper.jpeg", desc: "Tool for cleaning the tongue surface." },
  { id: 39, category: "special", name: "Dental Travel Kit", price: 750, image: "assets/images/dental-travel-kit.jpeg", desc: "Portable kit for oral care away from home." },
  { id: 40, category: "special", name: "Oral Care Storage Case", price: 650, image: "assets/images/oral-care-stronge.jpeg", desc: "Case to keep dental care essentials organized." }
];

// Category names object
var categoryNames = {
  all: "All Products",
  toothpaste: "Toothpastes",
  toothbrush: "Toothbrushes",
  kids: "Kids' Products",
  electric: "Electrical Accessories",
  special: "Special Products"
};

// Global variables
var currentCategory = "all";
var myRatings = loadSaved("ratings", {});
var cart = loadSaved("cart", []);

// localStorage getItem, JSON.parse, try...catch
function loadSaved(name, backup) {
  try {
    var text = localStorage.getItem(name);
    if (text) {
      return JSON.parse(text);
    }
  } catch (error) {
  }
  return backup;
}

// localStorage setItem, JSON.stringify, try...catch
function saveThing(name, thing) {
  try {
    localStorage.setItem(name, JSON.stringify(thing));
  } catch (error) {
  }
}

// toLocaleString
function formatMoney(number) {
  return "Rs. " + number.toLocaleString("en-US");
}

// Find product by id
function getProduct(id) {
  for (var i = 0; i < products.length; i++) {
    if (products[i].id == id) {
      return products[i];
    }
  }
  return null;
}

// DOM classList, window.scrollY
function checkNavbarColor() {
  var navbar = document.getElementById("mainNav");
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}

// Bootstrap Collapse
function closeMenuAfterClick() {
  var menu = document.getElementById("menu");
  if (menu.classList.contains("show")) {
    bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }
}

// querySelectorAll, onclick
function setupMenu() {
  var links = document.querySelectorAll("#menu a");
  for (var i = 0; i < links.length; i++) {
    links[i].onclick = closeMenuAfterClick;
  }
}

// Read More toggle, textContent
function flipReadMoreWords() {
  if (this.textContent == "Read More") {
    this.textContent = "Show Less";
  } else {
    this.textContent = "Read More";
  }
}

function setupReadMoreButtons() {
  var buttons = document.querySelectorAll(".read-more");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].onclick = flipReadMoreWords;
  }
}

// AOS animation
function setupAnimations() {
  if (window.AOS) {
    AOS.init({ duration: 700, easing: "ease-out", once: true, offset: 80 });
  }
}

// Date object, addEventListener submit
function setupBookingForm() {
  var dateBox = document.getElementById("date");

  var today = new Date();
  var month = String(today.getMonth() + 1);
  var day = String(today.getDate());
  if (month.length == 1) { month = "0" + month; }
  if (day.length == 1) { day = "0" + day; }
  dateBox.min = today.getFullYear() + "-" + month + "-" + day;

  document.getElementById("bookingForm").addEventListener("submit", sendBookingForm);
}

// Form validation, preventDefault, checkValidity
function sendBookingForm(event) {
  event.preventDefault();
  var form = document.getElementById("bookingForm");

  if (form.checkValidity() == false) {
    form.classList.add("was-validated");
    return;
  }

  var thanks = document.getElementById("bookingSuccess");
  document.getElementById("bookingName").textContent = document.getElementById("fullName").value.trim();
  thanks.classList.remove("d-none");
  thanks.scrollIntoView({ behavior: "smooth", block: "center" });
  form.reset();
  form.classList.remove("was-validated");
}

// Form validation, Math.random
function sendSimpleForm(event, formId, thanksId, letter) {
  event.preventDefault();
  var form = document.getElementById(formId);
  var thanks = document.getElementById(thanksId);

  if (form.checkValidity() == false) {
    form.classList.add("was-validated");
    return;
  }

  var name = form.querySelector("[data-name-field]").value.trim();
  var number = Math.floor(1000 + Math.random() * 9000);
  thanks.querySelector(".form-name").textContent = name;
  thanks.querySelector(".form-ref").textContent = letter + "-" + number;
  thanks.classList.remove("d-none");
  thanks.scrollIntoView({ behavior: "smooth", block: "center" });
  form.reset();
  form.classList.remove("was-validated");
}

// addEventListener submit
function setupQueryAndContactForms() {
  document.getElementById("queryForm").addEventListener("submit", function (event) {
    sendSimpleForm(event, "queryForm", "querySuccess", "Q");
  });
  document.getElementById("contactForm").addEventListener("submit", function (event) {
    sendSimpleForm(event, "contactForm", "contactSuccess", "C");
  });
}

// Product rating
function getAverageRating(id) {
  var mine = myRatings[id];
  if (mine) {
    return (45 + mine) / 11;
  }
  return 4.5;
}

function getVotes(id) {
  if (myRatings[id]) {
    return 11;
  }
  return 10;
}

// Star rating
function makeStars(id) {
  var rounded = Math.round(getAverageRating(id));
  var html = '<div class="stars">';
  for (var star = 5; star >= 1; star--) {
    var colorClass = "star";
    if (star <= rounded) {
      colorClass = "star on";
    }
    html += '<button type="button" class="' + colorClass + '" data-value="' + star + '" onclick="rateProduct(' + id + ', ' + star + ')" aria-label="Rate ' + star + ' out of 5">&#9733;</button>';
  }
  html += "</div>";
  html += '<span class="rating-score">' + getAverageRating(id).toFixed(1) + "/5 (" + getVotes(id) + ")</span>";
  if (myRatings[id]) {
    html += '<span class="my-rating">You rated ' + myRatings[id] + " &#9733;</span>";
  } else {
    html += '<span class="rate-hint">Tap a star to rate</span>';
  }
  return html;
}

// Product card HTML
function makeProductCard(p) {
  var html = "";
  html += '<article class="product-card">';
  html += '  <div class="product-visual">';
  html += '    <img class="product-image" src="' + p.image + '" alt="' + p.name + '" loading="lazy" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'">';
  html += '    <div class="image-placeholder">Add your image here</div>';
  html += '  </div>';
  html += '  <div class="product-body">';
  html += '    <h4 class="product-name">' + p.name + '</h4>';
  html += '    <div class="product-rating">' + makeStars(p.id) + '</div>';
  html += '    <p class="product-desc">' + p.desc + '</p>';
  html += '    <div class="product-price-row"><span class="product-price">' + formatMoney(p.price) + '</span></div>';
  html += '    <div class="product-actions">';
  html += '      <button class="view-btn view-outline" type="button" onclick="openProductPopup(' + p.id + ')">View</button>';
  html += '      <button class="view-btn cart-btn" type="button" onclick="addToCart(' + p.id + ', this)">Add to Cart</button>';
  html += '    </div>';
  html += '  </div>';
  html += '</article>';
  return html;
}

// Filter, search, sort, innerHTML
function showProducts() {
  var searchWords = document.getElementById("productSearch").value.trim().toLowerCase();
  var priceChoice = document.getElementById("priceFilter").value;
  var sortChoice = document.getElementById("productSort").value;

  var chosen = [];
  for (var i = 0; i < products.length; i++) {
    var p = products[i];
    var keep = true;

    if (currentCategory != "all" && p.category != currentCategory) {
      keep = false;
    }

    var text = (p.name + " " + p.desc).toLowerCase();
    if (searchWords != "" && text.indexOf(searchWords) == -1) {
      keep = false;
    }

    if (priceChoice == "under500" && p.price >= 500) { keep = false; }
    if (priceChoice == "500-1500" && (p.price < 500 || p.price > 1500)) { keep = false; }
    if (priceChoice == "over1500" && p.price <= 1500) { keep = false; }

    if (keep == true) {
      chosen.push(p);
    }
  }

  if (sortChoice == "low") { chosen.sort(lowPriceFirst); }
  if (sortChoice == "high") { chosen.sort(highPriceFirst); }
  if (sortChoice == "rating") { chosen.sort(bestRatedFirst); }
  if (sortChoice == "name") { chosen.sort(nameAtoZ); }

  document.getElementById("category-title").textContent = categoryNames[currentCategory];
  var countText = "Showing " + chosen.length + " products";
  if (chosen.length == 1) { countText = "Showing 1 product"; }
  document.getElementById("product-count").textContent = countText;

  var html = "";
  if (chosen.length == 0) {
    html = '<p class="no-products">No products match your filters. Try changing or resetting them.</p>';
  }
  for (var j = 0; j < chosen.length; j++) {
    html += makeProductCard(chosen[j]);
  }
  document.getElementById("product-list").innerHTML = html;
}

// Array sort
function lowPriceFirst(a, b) { return a.price - b.price; }
function highPriceFirst(a, b) { return b.price - a.price; }
function bestRatedFirst(a, b) { return getAverageRating(b.id) - getAverageRating(a.id); }
function nameAtoZ(a, b) {
  if (a.name < b.name) { return -1; }
  if (a.name > b.name) { return 1; }
  return 0;
}

// Category filter, setAttribute
function chooseCategory(category) {
  currentCategory = category;
  var buttons = document.querySelectorAll("#products .category-button");
  for (var i = 0; i < buttons.length; i++) {
    if (buttons[i].getAttribute("data-category") == category) {
      buttons[i].classList.add("active");
      buttons[i].setAttribute("aria-pressed", "true");
    } else {
      buttons[i].classList.remove("active");
      buttons[i].setAttribute("aria-pressed", "false");
    }
  }
  showProducts();
}

function categoryButtonClicked() {
  chooseCategory(this.getAttribute("data-category"));
}

// Reset filters
function resetFilters() {
  document.getElementById("productSearch").value = "";
  document.getElementById("priceFilter").value = "all";
  document.getElementById("productSort").value = "default";
  chooseCategory("all");
}

// Save rating
function rateProduct(id, stars) {
  myRatings[id] = stars;
  saveThing("ratings", myRatings);
  showProducts();
}

// Product popup (modal)
function openProductPopup(id) {
  var p = getProduct(id);
  document.getElementById("popupImage").src = p.image;
  document.getElementById("popupImage").alt = p.name;
  document.getElementById("product-modal-title").textContent = p.name;
  document.getElementById("popupRating").textContent = getAverageRating(id).toFixed(1) + "/5 (" + getVotes(id) + " ratings)";
  document.getElementById("popupDesc").textContent = p.desc;
  document.getElementById("popupPrice").textContent = formatMoney(p.price);
  document.getElementById("popupCartButton").onclick = function () {
    addToCart(id, this);
  };
  document.getElementById("productPopup").classList.add("is-open");
  document.body.classList.add("product-modal-open");
}

function closeProductPopup() {
  document.getElementById("productPopup").classList.remove("is-open");
  document.body.classList.remove("product-modal-open");
}

// event.target
function clickOnPopup(event) {
  if (event.target == document.getElementById("productPopup")) {
    closeProductPopup();
  }
}

// keydown event, Escape key
function keyPressed(event) {
  if (event.key == "Escape") {
    closeProductPopup();
  }
}

// input and change events
function setupProducts() {
  var buttons = document.querySelectorAll("#products .category-button");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].onclick = categoryButtonClicked;
  }
  document.getElementById("productSearch").addEventListener("input", showProducts);
  document.getElementById("priceFilter").addEventListener("change", showProducts);
  document.getElementById("productSort").addEventListener("change", showProducts);
  document.getElementById("productReset").onclick = resetFilters;
  document.getElementById("productPopup").addEventListener("click", clickOnPopup);
  document.addEventListener("keydown", keyPressed);
  showProducts();
}

// Shopping cart, setTimeout
function addToCart(id, button) {
  var found = false;
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id == id) {
      cart[i].qty = cart[i].qty + 1;
      found = true;
    }
  }
  if (found == false) {
    cart.push({ id: id, qty: 1 });
  }
  showCart();

  if (button) {
    button.textContent = "Added \u2713";
    setTimeout(function () {
      button.textContent = "Add to Cart";
    }, 1000);
  }
}

// Cart quantity
function changeQty(id, amount) {
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id == id) {
      cart[i].qty = cart[i].qty + amount;
      if (cart[i].qty < 1) {
        removeFromCart(id);
        return;
      }
    }
  }
  showCart();
}

// Remove from cart
function removeFromCart(id) {
  var newCart = [];
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id != id) {
      newCart.push(cart[i]);
    }
  }
  cart = newCart;
  showCart();
}

function clearCart() {
  cart = [];
  showCart();
}

// Cart display, innerHTML
function showCart() {
  var html = "";
  var total = 0;
  var howMany = 0;

  for (var i = 0; i < cart.length; i++) {
    var p = getProduct(cart[i].id);
    var qty = cart[i].qty;
    total = total + p.price * qty;
    howMany = howMany + qty;

    html += '<div class="cart-row">';
    html += '  <img src="' + p.image + '" alt="" width="56" height="56">';
    html += '  <div class="cart-info">';
    html += '    <strong>' + p.name + '</strong>';
    html += '    <small>' + formatMoney(p.price) + ' each</small>';
    html += '    <div class="qty">';
    html += '      <button type="button" onclick="changeQty(' + p.id + ', -1)" aria-label="One less">&minus;</button>';
    html += '      <span>' + qty + '</span>';
    html += '      <button type="button" onclick="changeQty(' + p.id + ', 1)" aria-label="One more">+</button>';
    html += '    </div>';
    html += '  </div>';
    html += '  <div class="cart-line">';
    html += '    <strong>' + formatMoney(p.price * qty) + '</strong>';
    html += '    <button type="button" class="cart-remove" onclick="removeFromCart(' + p.id + ')">Remove</button>';
    html += '  </div>';
    html += '</div>';
  }

  document.getElementById("cartItems").innerHTML = html;
  document.getElementById("cartSubtotal").textContent = formatMoney(total);

  var badge = document.getElementById("cartCount");
  badge.textContent = howMany;
  if (howMany > 0) {
    badge.classList.add("has-items");
  } else {
    badge.classList.remove("has-items");
  }

  document.getElementById("cartEmpty").hidden = (cart.length > 0);
  document.getElementById("cartFooter").hidden = (cart.length == 0);

  saveThing("cart", cart);
  return total;
}

// Checkout
function checkout() {
  var total = showCart();
  var orderNumber = Math.floor(10000 + Math.random() * 90000);
  document.getElementById("orderNumber").textContent = "BD-" + orderNumber;
  document.getElementById("orderTotal").textContent = formatMoney(total);
  clearCart();
  document.getElementById("cartView").hidden = true;
  document.getElementById("cartDone").hidden = false;
}

function showCartView() {
  document.getElementById("cartView").hidden = false;
  document.getElementById("cartDone").hidden = true;
}

// Bootstrap offcanvas event
function setupCart() {
  document.getElementById("checkoutBtn").onclick = checkout;
  document.getElementById("clearCartBtn").onclick = clearCart;
  document.getElementById("cartPanel").addEventListener("hidden.bs.offcanvas", showCartView);
  showCart();
}

// Visitor counter, localStorage, sessionStorage
function setupVisitorCounter() {
  var startNumber = 1250;
  var visits = loadSaved("visits", startNumber);

  var alreadyCounted = false;
  try {
    alreadyCounted = sessionStorage.getItem("counted");
    sessionStorage.setItem("counted", "yes");
  } catch (error) { }

  if (!alreadyCounted) {
    visits = visits + 1;
    saveThing("visits", visits);
  }
  document.getElementById("visitorCount").textContent = visits.toLocaleString("en-US");
}

// Ticker
var placeText = "Waiting for location permission...";
var timeZoneName = "";

// Date and time, toLocaleDateString, toLocaleTimeString
function updateTicker() {
  var now = new Date();
  var dateText = now.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  var timeText = now.toLocaleTimeString();

  var html = "<b>DATE</b> " + dateText;
  html += '<span class="sep">&bull;</span><b>TIME</b> ' + timeText;
  html += '<span class="sep">&bull;</span><b>LOCATION</b> ' + placeText;
  html += '<span class="sep">&bull;</span>';

  document.getElementById("tickerA").innerHTML = html;
  document.getElementById("tickerB").innerHTML = html;
}

function zoneText() {
  if (timeZoneName == "") {
    return "";
  }
  return " (time zone: " + timeZoneName + ")";
}

// Geolocation success
function locationWorked(position) {
  placeText = "Lat " + position.coords.latitude.toFixed(2) + ", Lon " + position.coords.longitude.toFixed(2) + zoneText();
  updateTicker();
}

// Geolocation error
function locationFailed(error) {
  if (error.code == 1) {
    placeText = "Location permission denied" + zoneText();
  } else {
    placeText = "Location unavailable" + zoneText();
  }
  updateTicker();
}

// setInterval, navigator.geolocation, Intl time zone
function setupTicker() {
  try {
    timeZoneName = Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch (error) { }

  updateTicker();
  setInterval(updateTicker, 1000);

  if (!navigator.geolocation) {
    placeText = "Location not supported" + zoneText();
    updateTicker();
    return;
  }
  navigator.geolocation.getCurrentPosition(locationWorked, locationFailed, { timeout: 10000 });
}

// Gallery modal, getAttribute
function fillGalleryPopup() {
  var picture = this.getAttribute("data-src");
  var words = this.getAttribute("data-caption");
  document.getElementById("galleryModalImg").src = picture;
  document.getElementById("galleryModalImg").alt = words;
  document.getElementById("galleryModalCaption").textContent = words;
}

// Video modal, iframe
function fillVideoPopup() {
  var title = this.getAttribute("data-title");
  var link = this.getAttribute("data-video");
  document.getElementById("videoModalTitle").textContent = title;

  if (link != "") {
    document.getElementById("videoFrame").innerHTML = '<iframe src="' + link + '" title="' + title + '" allowfullscreen></iframe>';
  } else {
    document.getElementById("videoFrame").innerHTML = '<div class="video-soon"><div><span class="play-icon" aria-hidden="true"></span><p>Video coming soon</p></div></div>';
  }
}

function emptyVideoPopup() {
  document.getElementById("videoFrame").innerHTML = "";
}

// Bootstrap modal event
function setupPopups() {
  var pictures = document.querySelectorAll("[data-src]");
  for (var i = 0; i < pictures.length; i++) {
    pictures[i].addEventListener("click", fillGalleryPopup);
  }
  var videos = document.querySelectorAll("[data-video]");
  for (var j = 0; j < videos.length; j++) {
    videos[j].addEventListener("click", fillVideoPopup);
  }
  document.getElementById("videoModal").addEventListener("hidden.bs.modal", emptyVideoPopup);
}

// Media library filter
function mediaFilterClicked() {
  var wanted = this.getAttribute("data-filter");

  var buttons = document.querySelectorAll("#mediaFilters .media-filter");
  for (var i = 0; i < buttons.length; i++) {
    if (buttons[i] == this) {
      buttons[i].classList.add("active");
      buttons[i].setAttribute("aria-pressed", "true");
    } else {
      buttons[i].classList.remove("active");
      buttons[i].setAttribute("aria-pressed", "false");
    }
  }

  var tiles = document.querySelectorAll("#mediaGrid > [data-type]");
  for (var j = 0; j < tiles.length; j++) {
    if (wanted == "all" || tiles[j].getAttribute("data-type") == wanted) {
      tiles[j].classList.remove("d-none");
    } else {
      tiles[j].classList.add("d-none");
    }
  }
}

function setupMediaFilter() {
  var buttons = document.querySelectorAll("#mediaFilters .media-filter");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].onclick = mediaFilterClicked;
  }
}

// Bootstrap Collapse
function sitemapPanelLink() {
  var panel = document.getElementById(this.getAttribute("data-open-panel"));
  bootstrap.Collapse.getOrCreateInstance(panel, { toggle: false }).show();
}

// Bootstrap Tab
function sitemapTabLink() {
  var tab = document.getElementById(this.getAttribute("data-open-tab"));
  bootstrap.Tab.getOrCreateInstance(tab).show();
}

function sitemapProductLink() {
  chooseCategory(this.getAttribute("data-product-category"));
}

function setupSitemapLinks() {
  var panelLinks = document.querySelectorAll("[data-open-panel]");
  for (var i = 0; i < panelLinks.length; i++) {
    panelLinks[i].addEventListener("click", sitemapPanelLink);
  }
  var tabLinks = document.querySelectorAll("[data-open-tab]");
  for (var j = 0; j < tabLinks.length; j++) {
    tabLinks[j].addEventListener("click", sitemapTabLink);
  }
  var productLinks = document.querySelectorAll("[data-product-category]");
  for (var k = 0; k < productLinks.length; k++) {
    productLinks[k].addEventListener("click", sitemapProductLink);
  }
}

// Dental tip of the day
var tips = [
  "Brush for two minutes, twice a day, with fluoride toothpaste.",
  "Clean between your teeth once a day with floss or interdental brushes.",
  "Replace your toothbrush every three months, or sooner if the bristles are frayed.",
  "Sugary snacks hurt less when eaten with meals instead of all day long.",
  "Don't forget your tongue: gentle cleaning helps keep your breath fresh.",
  "Drink water after meals to help wash away food and acids.",
  "Don't rinse straight after brushing. Spit out the foam and let the fluoride stay on your teeth.",
  "Book a check-up even if nothing hurts. Many problems start without pain."
];
var tipNumber = 0;

function showTip() {
  document.getElementById("tipText").textContent = tips[tipNumber];
}

function nextTip() {
  tipNumber = tipNumber + 1;
  if (tipNumber >= tips.length) {
    tipNumber = 0;
  }
  showTip();
}

// Quiz questions array
var questions = [
  { q: "How long should you brush your teeth each time?", choices: ["30 seconds", "1 minute", "2 minutes", "5 minutes"], right: 2, why: "Two minutes, twice a day, gives time to clean every surface." },
  { q: "How often should you replace your toothbrush?", choices: ["Every month", "Every 3 months", "Once a year", "Only when it breaks"], right: 1, why: "Replace it about every 3 months, or sooner if the bristles are worn." },
  { q: "What cleans the spaces between your teeth?", choices: ["Floss or interdental brushes", "Mouthwash only", "A harder toothbrush", "Chewing gum"], right: 0, why: "A toothbrush can't reach between teeth. Floss or interdental brushes can." },
  { q: "Which drink is best for your teeth?", choices: ["Fizzy drinks", "Fruit juice", "Sports drinks", "Water"], right: 3, why: "Water has no sugar or acid, and it helps wash the mouth." },
  { q: "When should a child first visit the dentist?", choices: ["Around age one", "Age 5", "Age 10", "Only if there is pain"], right: 0, why: "An early visit, around age one, helps build healthy habits." },
  { q: "Which toothbrush is generally recommended for everyday brushing?", choices: ["Hard bristles", "Soft bristles", "Metal bristles", "Any brush with worn bristles"], right: 1, why: "A soft-bristled toothbrush helps clean teeth while being gentler on gums." },
  { q: "What should you do if your gums bleed regularly when brushing?", choices: ["Stop brushing", "Brush harder", "Speak to a dental professional", "Ignore it"], right: 2, why: "Regular bleeding can be a sign of gum inflammation and should be checked." },
  { q: "How often should you clean between your teeth?", choices: ["Once a week", "Once a day", "Once a month", "Only before a dental visit"], right: 1, why: "Daily cleaning between teeth removes plaque where a toothbrush may not reach." },
  { q: "Which habit can increase the risk of tooth decay?", choices: ["Drinking plain water", "Frequent sugary snacks", "Brushing with fluoride toothpaste", "Regular dental checkups"], right: 1, why: "Frequent sugar exposure gives cavity-causing bacteria more opportunities to produce acids." },
  { q: "What is the best first step after a knocked-out permanent tooth?", choices: ["Scrub the root", "Keep it dry", "Seek urgent dental care", "Wait a few days"], right: 2, why: "A knocked-out permanent tooth is a dental emergency. Get urgent professional advice immediately." }
];
var questionNumber = 0;
var score = 0;

// Quiz
function showQuestion() {
  var q = questions[questionNumber];
  document.getElementById("quizProgress").textContent = "Question " + (questionNumber + 1) + " of " + questions.length;

  var html = '<p class="quiz-q">' + q.q + '</p>';
  html += '<div class="quiz-options" id="quizOptions">';
  for (var i = 0; i < q.choices.length; i++) {
    html += '<button type="button" class="quiz-option" onclick="answerQuiz(' + i + ')">' + q.choices[i] + '</button>';
  }
  html += '</div>';
  html += '<div class="quiz-feedback" id="quizFeedback" aria-live="polite"></div>';
  document.getElementById("quizBody").innerHTML = html;
}

// Quiz answer check
function answerQuiz(chosen) {
  var q = questions[questionNumber];
  var buttons = document.querySelectorAll("#quizOptions .quiz-option");

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
    if (i == q.right) {
      buttons[i].classList.add("correct");
    } else if (i == chosen) {
      buttons[i].classList.add("wrong");
    }
  }

  var message = "Not quite.";
  if (chosen == q.right) {
    message = "Correct!";
    score = score + 1;
  }

  var nextWords = "Next question";
  if (questionNumber == questions.length - 1) {
    nextWords = "See my score";
  }
  document.getElementById("quizFeedback").innerHTML = "<p><strong>" + message + "</strong> " + q.why + '</p><button type="button" class="btn btn-primary btn-sm rounded-pill px-3" id="quizNext" onclick="nextQuestion()">' + nextWords + "</button>";
}

function nextQuestion() {
  questionNumber = questionNumber + 1;
  if (questionNumber < questions.length) {
    showQuestion();
  } else {
    showQuizResult();
  }
}

// Quiz score
function showQuizResult() {
  document.getElementById("quizProgress").textContent = "Finished";
  var words = "Good try! Browse our Patient Education cards and try again.";
  if (score >= 3) { words = "Well done! A little more reading and you'll be an expert."; }
  if (score == questions.length) { words = "Perfect! You are a dental expert."; }

  var html = '<p class="quiz-score">' + score + " / " + questions.length + "</p>";
  html += '<p class="text-center">' + words + "</p>";
  html += '<div class="text-center"><button type="button" class="btn btn-primary rounded-pill px-4" id="quizRestart" onclick="restartQuiz()">Try again</button></div>';
  document.getElementById("quizBody").innerHTML = html;
}

function restartQuiz() {
  questionNumber = 0;
  score = 0;
  showQuestion();
}

// Date.now
function setupTipAndQuiz() {
  tipNumber = Math.floor(Date.now() / 86400000) % tips.length;
  showTip();
  document.getElementById("tipNext").onclick = nextTip;
  showQuestion();
}

// Back to top button
function showOrHideBackToTop() {
  var button = document.getElementById("backToTop");
  if (window.scrollY > 700) {
    button.classList.add("show");
  } else {
    button.classList.remove("show");
  }
}

// scroll event
function whenScrolling() {
  checkNavbarColor();
  showOrHideBackToTop();
}

// Start
setupMenu();
setupReadMoreButtons();
setupAnimations();
setupBookingForm();
setupQueryAndContactForms();
setupProducts();
setupCart();
setupVisitorCounter();
setupTicker();
setupPopups();
setupMediaFilter();
setupSitemapLinks();
setupTipAndQuiz();

whenScrolling();
window.addEventListener("scroll", whenScrolling);
