/* ==========================================================================
   SHARED DATA — Tour Packages
   给 booking.html 用来做"目的地→套餐"联动和价格计算。
   这份数据以后 tour-packages.html（成员B）也可以直接复用，保持两处套餐信息一致，
   不用两边各写一份容易对不上价格。

   PHOTOS:
   Each package's "image" line points to a real photo saved in
   assets/images/ (e.g. assets/images/bali-escape.jpg). To swap any
   photo out later: drop a new file into assets/images/ and change
   that one line — nothing else in the code needs to change.
   ========================================================================== */

const TOUR_PACKAGES = [
  {
    id: "bali-escape",
    destination: "Bali, Indonesia",
    name: "Bali Escape",
    duration: "5 Days 4 Nights",
    price: 899,
    image: "../assets/images/bali-escape.jpg",
    highlights: ["Beachfront resort stay", "Uluwatu Temple sunset tour", "Private snorkeling trip"],
  },
  {
    id: "japan-explorer",
    destination: "Japan",
    name: "Japan Explorer",
    duration: "7 Days 6 Nights",
    price: 1899,
    image: "../assets/images/japan-explorer.jpg",
    highlights: ["Tokyo & Kyoto rail pass", "Mt. Fuji day trip", "Traditional ryokan stay"],
  },
  {
    id: "korea-highlights",
    destination: "Korea",
    name: "Korea Highlights",
    duration: "6 Days 5 Nights",
    price: 1499,
    image: "../assets/images/korea-highlights.jpg",
    highlights: ["Seoul city tour", "DMZ excursion", "Hanbok experience"],
  },
  {
    id: "france-romance",
    destination: "France",
    name: "France Romance",
    duration: "8 Days 7 Nights",
    price: 2199,
    image: "../assets/images/france-romance.jpg",
    highlights: ["Eiffel Tower skip-the-line", "Loire Valley chateaux", "Seine river cruise"],
  },
  {
    id: "italy-classic",
    destination: "Italy",
    name: "Italy Classic",
    duration: "7 Days 6 Nights",
    price: 2099,
    image: "../assets/images/italy-classic.jpg",
    highlights: ["Rome, Florence & Venice", "Colosseum guided tour", "Tuscany wine tasting"],
  },
  {
    id: "thailand-getaway",
    destination: "Thailand",
    name: "Thailand Getaway",
    duration: "4 Days 3 Nights",
    price: 649,
    image: "../assets/images/thailand-getaway.jpg",
    highlights: ["Phuket island hopping", "Thai cooking class", "Night market food tour"],
  },
];


const PROMO_CODES = {
  WANDER10: 0.10,
  STUDENT15: 0.15,
};
