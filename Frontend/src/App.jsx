import { Routes, Route } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import Account from "./pages/Account";
import Home from "./pages/Home";
import Collection from "./pages/Collection";
import Catalog from "./pages/Catalog";
import Sale from "./pages/Sale";
import Blog from "./pages/Blog";
import AboutUs from "./pages/AboutUs";
import Cartlayout from "./pages/Cartlayout";

import Header from "./components/Header";
import Footer from "./components/Footer";

import AddProduct from "./Admin/pages/Addproduct";

function App() {

  const products = {

    "clothing-and-accessories": [
      { id: 1, name: "Men's Fleece Pullover", price: 1499, description: "Warm half-zip fleece pullover for cool days.", image: "/images/collection/col-1.avif" },
      { id: 2, name: "Cotton Crew T-Shirt", price: 499, description: "Soft, breathable cotton tee for everyday wear.", image: "/images/collection/col-2.avif" },
      { id: 3, name: "Slim Fit Jeans", price: 1299, description: "Stretch denim with a slim, comfortable fit.", image: "/images/collection/col-3.avif" },
      { id: 4, name: "Formal Shirt", price: 999, description: "Wrinkle-resistant office shirt with a crisp finish.", image: "/images/collection/col-4.avif" },
      { id: 5, name: "Hooded Sweatshirt", price: 1199, description: "Cosy hoodie with a front pocket and drawstring hood.", image: "/images/collection/col-5.avif" },
      { id: 6, name: "Leather Belt", price: 599, description: "Genuine leather belt with a classic metal buckle.", image: "/images/collection/col-6.avif" },
      { id: 7, name: "Leather Wallet", price: 799, description: "Bi-fold wallet with card slots and a coin pocket.", image: "/images/collection/col-7.avif" },
      { id: 8, name: "Aviator Sunglasses", price: 899, description: "UV-protected metal-frame sunglasses for men and women.", image: "/images/collection/col-8.avif" },
      { id: 9, name: "Wool Scarf", price: 449, description: "Light and warm winter scarf in a soft wool blend.", image: "/images/collection/col-1.avif" },
      { id: 10, name: "Baseball Cap", price: 349, description: "Adjustable cotton cap with a curved brim.", image: "/images/collection/col-2.avif" }
    ],

    "computers-and-printers": [
      { id: 11, name: "Laptop 15.6 inch", price: 52999, description: "8GB RAM, 512GB SSD, full HD display for work and study.", image: "/images/collection/col-7.avif" },
      { id: 12, name: "Desktop PC", price: 38999, description: "Reliable tower for home and office use.", image: "/images/collection/col-8.avif" },
      { id: 13, name: "24 inch Monitor", price: 9499, description: "Full HD IPS display with slim bezels.", image: "/images/collection/col-5.avif" },
      { id: 14, name: "Inkjet Printer", price: 4999, description: "Colour print, scan and copy in one compact unit.", image: "/images/collection/col-6.avif" },
      { id: 15, name: "Laser Printer", price: 12999, description: "Fast monochrome printing with a high-capacity toner.", image: "/images/collection/col-1.avif" },
      { id: 16, name: "Wireless Mouse", price: 799, description: "Ergonomic 2.4GHz mouse with a long battery life.", image: "/images/collection/col-3.avif" },
      { id: 17, name: "Mechanical Keyboard", price: 2999, description: "Tactile blue-switch keyboard with backlit keys.", image: "/images/collection/col-4.avif" },
      { id: 18, name: "External Hard Drive 1TB", price: 4499, description: "Portable USB 3.0 drive for backups and file transfer.", image: "/images/collection/col-2.avif" },
      { id: 19, name: "Wi-Fi Router", price: 1999, description: "Dual-band router with stable coverage for the whole home.", image: "/images/collection/col-7.avif" },
      { id: 20, name: "Full HD Webcam", price: 1799, description: "1080p webcam with a built-in microphone for video calls.", image: "/images/collection/col-8.avif" }
    ],

    "food-and-gift-baskets": [
      { id: 21, name: "Assorted Chocolate Gift Basket", price: 1799, description: "Hand-packed basket of chocolates and candies.", image: "/images/collection/col-1.avif" },
      { id: 22, name: "Gourmet Snack Hamper", price: 1499, description: "Savoury and sweet snacks in a woven basket.", image: "/images/collection/col-2.avif" },
      { id: 23, name: "Dry Fruit Gift Box", price: 1299, description: "Almonds, cashews, raisins and pistachios in a gift box.", image: "/images/collection/col-3.avif" },
      { id: 24, name: "Premium Cookie Tin", price: 699, description: "Buttery assorted cookies in a reusable tin.", image: "/images/collection/col-4.avif" },
      { id: 25, name: "Chocolate Covered Pretzels", price: 549, description: "Crunchy pretzels coated in rich chocolate.", image: "/images/collection/col-5.avif" },
      { id: 26, name: "Roasted Mixed Nuts Jar", price: 799, description: "Lightly salted roasted nuts in a resealable jar.", image: "/images/collection/col-6.avif" },
      { id: 27, name: "Festive Sweets Hamper", price: 2199, description: "Traditional sweets packed for festivals and gifting.", image: "/images/collection/col-7.avif" },
      { id: 28, name: "Tea and Biscuit Set", price: 999, description: "Assorted teas with tea-time biscuits.", image: "/images/collection/col-8.avif" },
      { id: 29, name: "Fresh Fruit Basket", price: 1599, description: "Seasonal fresh fruits arranged in a basket.", image: "/images/collection/col-1.avif" }
    ],

    "furniture": [
      { id: 30, name: "Wooden Study Table", price: 5999, description: "Sturdy study table with a drawer and shelf.", image: "/images/collection/col-1.avif" },
      { id: 31, name: "Ergonomic Office Chair", price: 7499, description: "Adjustable chair with lumbar support and mesh back.", image: "/images/collection/col-2.avif" },
      { id: 32, name: "3-Seater Fabric Sofa", price: 24999, description: "Comfortable sofa with soft cushioning and wooden legs.", image: "/images/collection/col-3.avif" },
      { id: 33, name: "Queen Size Bed Frame", price: 18999, description: "Solid wood bed frame with a padded headboard.", image: "/images/collection/col-4.avif" },
      { id: 34, name: "4-Door Wardrobe", price: 15999, description: "Spacious wardrobe with hanging rail and shelves.", image: "/images/collection/col-5.avif" },
      { id: 35, name: "5-Tier Bookshelf", price: 3999, description: "Open bookshelf for books, decor and storage.", image: "/images/collection/col-6.avif" },
      { id: 36, name: "Coffee Table", price: 3499, description: "Modern centre table with a durable top.", image: "/images/collection/col-7.avif" },
      { id: 37, name: "TV Unit", price: 6999, description: "Entertainment unit with open shelves and cabinets.", image: "/images/collection/col-8.avif" },
      { id: 38, name: "Shoe Rack", price: 1999, description: "Multi-tier rack that holds up to 12 pairs.", image: "/images/collection/col-1.avif" },
      { id: 39, name: "6-Seater Dining Table", price: 21999, description: "Dining table set with matching cushioned chairs.", image: "/images/collection/col-2.avif" }
    ],

    "gift-cards-and-tickets": [
      { id: 40, name: "Shopping Gift Card ₹500", price: 500, description: "Redeemable on a wide range of products.", image: "/images/collection/col-1.avif" },
      { id: 41, name: "Shopping Gift Card ₹1000", price: 1000, description: "Flexible gift card valid for in-store and online use.", image: "/images/collection/col-2.avif" },
      { id: 42, name: "Shopping Gift Card ₹2000", price: 2000, description: "High-value gift card for any occasion.", image: "/images/collection/col-3.avif" },
      { id: 43, name: "Movie Ticket Voucher", price: 300, description: "Valid for one standard movie ticket.", image: "/images/collection/col-4.avif" },
      { id: 44, name: "Restaurant Dining Voucher", price: 1000, description: "Enjoy a meal at partner restaurants.", image: "/images/collection/col-5.avif" },
      { id: 45, name: "Spa Day Voucher", price: 2500, description: "Relaxing spa session at partner wellness centres.", image: "/images/collection/col-6.avif" },
      { id: 46, name: "Online Course Voucher", price: 1500, description: "Credit towards an online learning course.", image: "/images/collection/col-7.avif" },
      { id: 47, name: "Book Store Gift Card", price: 750, description: "Gift card for books and stationery.", image: "/images/collection/col-8.avif" },
      { id: 48, name: "Amusement Park Ticket", price: 1200, description: "Single-day entry to an amusement park.", image: "/images/collection/col-1.avif" },
      { id: 49, name: "Travel Voucher", price: 5000, description: "Credit towards bus, train or flight bookings.", image: "/images/collection/col-2.avif" }
    ],

    "goods-for-children": [
      { id: 50, name: "Baby Bodysuit Set", price: 899, description: "3-piece soft cotton bodysuit set for infants.", image: "/images/collection/col-1.avif" },
      { id: 51, name: "Soft Toy Teddy Bear", price: 599, description: "Cuddly plush teddy bear for kids.", image: "/images/collection/col-2.avif" },
      { id: 52, name: "Building Blocks Set", price: 799, description: "Colourful blocks that build creativity.", image: "/images/collection/col-3.avif" },
      { id: 53, name: "Kids Backpack", price: 699, description: "Lightweight school bag with padded straps.", image: "/images/collection/col-4.avif" },
      { id: 54, name: "Colouring Book and Crayons", price: 249, description: "Fun colouring set for young artists.", image: "/images/collection/col-5.avif" },
      { id: 55, name: "Baby Blanket", price: 549, description: "Soft, warm blanket for babies.", image: "/images/collection/col-6.avif" },
      { id: 56, name: "Kids Water Bottle", price: 299, description: "Leak-proof bottle with an easy-grip handle.", image: "/images/collection/col-7.avif" },
      { id: 57, name: "Remote Control Car", price: 1299, description: "Rechargeable RC car with a sturdy body.", image: "/images/collection/col-8.avif" },
      { id: 58, name: "Kids Story Book Set", price: 499, description: "Illustrated story books for early readers.", image: "/images/collection/col-1.avif" },
      { id: 59, name: "Wooden Puzzle", price: 399, description: "Colourful wooden puzzle for learning and play.", image: "/images/collection/col-2.avif" }
    ],

    "health-and-beauty": [
      { id: 60, name: "Baby Care Gift Set", price: 999, description: "Gentle baby lotion, wash and balm in a gift pack.", image: "/images/collection/col-1.avif" },
      { id: 61, name: "Herbal Face Wash", price: 249, description: "Mild daily face wash with natural extracts.", image: "/images/collection/col-2.avif" },
      { id: 62, name: "Moisturising Body Lotion", price: 399, description: "Non-greasy lotion for soft, smooth skin.", image: "/images/collection/col-3.avif" },
      { id: 63, name: "Sunscreen SPF 50", price: 449, description: "Broad-spectrum protection for daily use.", image: "/images/collection/col-4.avif" },
      { id: 64, name: "Nourishing Hair Oil", price: 299, description: "Light hair oil that strengthens and adds shine.", image: "/images/collection/col-5.avif" },
      { id: 65, name: "Lip Balm", price: 149, description: "Hydrating lip balm with a smooth finish.", image: "/images/collection/col-6.avif" },
      { id: 66, name: "Electric Trimmer", price: 1299, description: "Rechargeable grooming trimmer with multiple combs.", image: "/images/collection/col-7.avif" },
      { id: 67, name: "Vitamin C Face Serum", price: 599, description: "Brightening serum for fresher, even-looking skin.", image: "/images/collection/col-8.avif" },
      { id: 68, name: "Essential Oil Set", price: 899, description: "Set of aromatic oils for relaxation.", image: "/images/collection/col-1.avif" }
    ],

    "home-and-decor": [
      { id: 69, name: "Ceramic Flower Vase", price: 699, description: "Handcrafted vase for fresh or dried flowers.", image: "/images/collection/col-1.avif" },
      { id: 70, name: "Wall Clock", price: 899, description: "Silent-sweep wall clock with a modern dial.", image: "/images/collection/col-2.avif" },
      { id: 71, name: "Scented Candle Set", price: 499, description: "Set of long-burning candles in soothing fragrances.", image: "/images/collection/col-3.avif" },
      { id: 72, name: "Photo Frame Set", price: 799, description: "Set of 6 frames for wall or tabletop display.", image: "/images/collection/col-4.avif" },
      { id: 73, name: "Cushion Covers (Set of 5)", price: 599, description: "Soft printed covers that refresh any sofa.", image: "/images/collection/col-5.avif" },
      { id: 74, name: "Table Lamp", price: 1199, description: "Warm-light lamp for bedside or study table.", image: "/images/collection/col-6.avif" },
      { id: 75, name: "Decorative Wall Mirror", price: 1499, description: "Round mirror with a sleek metal frame.", image: "/images/collection/col-7.avif" },
      { id: 76, name: "Door Mat", price: 349, description: "Anti-slip mat that traps dust and dirt.", image: "/images/collection/col-8.avif" },
      { id: 77, name: "Wall Art Canvas", price: 1299, description: "Ready-to-hang canvas print for living spaces.", image: "/images/collection/col-1.avif" },
      { id: 78, name: "Curtains Pair", price: 1199, description: "Light-filtering curtains with eyelet tops.", image: "/images/collection/col-2.avif" }
    ],

    "jewelry": [
      { id: 79, name: "Silver Cufflinks", price: 1299, description: "Polished oval cufflinks with engraved text.", image: "/images/collection/col-1.avif" },
      { id: 80, name: "Gold-Plated Necklace", price: 1999, description: "Elegant necklace for festive and party wear.", image: "/images/collection/col-2.avif" },
      { id: 81, name: "Pearl Stud Earrings", price: 799, description: "Classic pearl studs with a lustrous finish.", image: "/images/collection/col-3.avif" },
      { id: 82, name: "Silver Bracelet", price: 1499, description: "Sleek sterling-style bracelet for everyday wear.", image: "/images/collection/col-4.avif" },
      { id: 83, name: "Diamond Cut Ring", price: 2499, description: "Sparkling cut ring with an adjustable fit.", image: "/images/collection/col-5.avif" },
      { id: 84, name: "Anklet Pair", price: 599, description: "Dainty anklets with tiny charms.", image: "/images/collection/col-6.avif" },
      { id: 85, name: "Pendant with Chain", price: 1199, description: "Simple pendant on a fine chain.", image: "/images/collection/col-7.avif" },
      { id: 86, name: "Charm Bracelet", price: 999, description: "Bracelet with interchangeable charms.", image: "/images/collection/col-8.avif" },
      { id: 87, name: "Men's Steel Chain", price: 899, description: "Durable stainless steel chain with a bold look.", image: "/images/collection/col-1.avif" },
      { id: 88, name: "Jhumka Earrings", price: 699, description: "Traditional jhumkas with intricate detailing.", image: "/images/collection/col-2.avif" }
    ],

    "office-products": [
      { id: 89, name: "A4 Paper Ream", price: 399, description: "500 sheets of bright white 75 GSM paper.", image: "/images/collection/col-1.avif" },
      { id: 90, name: "Ballpoint Pens Pack of 10", price: 149, description: "Smooth-writing pens in blue ink.", image: "/images/collection/col-2.avif" },
      { id: 91, name: "Stapler with Pins", price: 199, description: "Compact stapler with a box of pins.", image: "/images/collection/col-3.avif" },
      { id: 92, name: "Desk Organizer", price: 599, description: "Multi-compartment organizer for pens and notes.", image: "/images/collection/col-4.avif" },
      { id: 93, name: "Spiral Notebooks Set", price: 299, description: "Set of 4 ruled spiral notebooks.", image: "/images/collection/col-5.avif" },
      { id: 94, name: "Whiteboard with Markers", price: 899, description: "Magnetic whiteboard with 4 markers and eraser.", image: "/images/collection/col-6.avif" },
      { id: 95, name: "Office File Folders", price: 249, description: "Pack of 10 sturdy document folders.", image: "/images/collection/col-7.avif" },
      { id: 96, name: "Sticky Notes Pack", price: 99, description: "Colourful sticky notes for reminders.", image: "/images/collection/col-8.avif" },
      { id: 97, name: "LED Desk Lamp", price: 799, description: "Adjustable lamp with eye-care lighting.", image: "/images/collection/col-1.avif" }
    ],

    "pet-supplies": [
      { id: 98, name: "Dog Food 3kg", price: 1299, description: "Balanced dry food for adult dogs.", image: "/images/collection/col-1.avif" },
      { id: 99, name: "Cat Food 1kg", price: 499, description: "Tasty, nutritious dry food for cats.", image: "/images/collection/col-2.avif" },
      { id: 100, name: "Pet Bed", price: 899, description: "Soft, washable bed for dogs and cats.", image: "/images/collection/col-3.avif" },
      { id: 101, name: "Dog Leash and Collar", price: 399, description: "Adjustable collar with a strong matching leash.", image: "/images/collection/col-4.avif" },
      { id: 102, name: "Cat Scratching Post", price: 799, description: "Sisal-wrapped post that protects your furniture.", image: "/images/collection/col-5.avif" },
      { id: 103, name: "Pet Feeding Bowl Set", price: 349, description: "Stainless steel food and water bowls.", image: "/images/collection/col-6.avif" },
      { id: 104, name: "Chew Toy Pack", price: 299, description: "Durable chew toys for playful pups.", image: "/images/collection/col-7.avif" },
      { id: 105, name: "Pet Carrier", price: 1799, description: "Ventilated carrier for safe travel.", image: "/images/collection/col-8.avif" },
      { id: 106, name: "Fish Tank 20L", price: 1999, description: "Glass aquarium with a filter and LED light.", image: "/images/collection/col-1.avif" }
    ],

    "sale": [
      { id: 107, name: "Baby 3-Piece Layette Set", price: 499, description: "Soft bodysuit, cap and booties on sale.", image: "/images/collection/col-8.avif" },
      { id: 108, name: "Casual Sneakers", price: 999, description: "Lightweight everyday sneakers with cushioned soles.", image: "/images/collection/col-2.avif" },
      { id: 109, name: "Travel Backpack", price: 799, description: "Water-resistant backpack with a laptop sleeve.", image: "/images/collection/col-3.avif" },
      { id: 110, name: "Bluetooth Earbuds", price: 1299, description: "Wireless earbuds with a charging case.", image: "/images/collection/col-4.avif" },
      { id: 111, name: "Smart Watch", price: 1999, description: "Fitness tracking watch with a bright display.", image: "/images/collection/col-5.avif" },
      { id: 112, name: "Cotton Bedsheet", price: 699, description: "Double bedsheet with two pillow covers.", image: "/images/collection/col-6.avif" },
      { id: 113, name: "Steel Water Bottle", price: 349, description: "Insulated bottle that keeps drinks hot or cold.", image: "/images/collection/col-7.avif" },
      { id: 114, name: "Travel Mug", price: 399, description: "Spill-proof mug for tea and coffee on the go.", image: "/images/collection/col-8.avif" },
      { id: 115, name: "Sports Cap", price: 249, description: "Breathable quick-dry cap for outdoor activities.", image: "/images/collection/col-4.avif" },
      { id: 116, name: "Wired Headphones", price: 399, description: "Comfortable over-ear headphones with clear sound.", image: "/images/collection/col-2.avif" }
    ],

    "sport-and-fitness": [
      { id: 117, name: "Yoga Mat", price: 599, description: "Non-slip mat with comfortable cushioning.", image: "/images/collection/col-8.avif" },
      { id: 118, name: "Dumbbell Set", price: 2499, description: "Adjustable dumbbells for home workouts.", image: "/images/collection/col-2.avif" },
      { id: 119, name: "Skipping Rope", price: 199, description: "Tangle-free rope with foam grip handles.", image: "/images/collection/col-3.avif" },
      { id: 120, name: "Football", price: 699, description: "Size 5 football with a durable stitched cover.", image: "/images/collection/col-7.avif" },
      { id: 121, name: "Cricket Bat", price: 1999, description: "Kashmir willow bat for tennis and leather ball play.", image: "/images/collection/col-5.avif" },
      { id: 122, name: "Badminton Racket Set", price: 899, description: "Two rackets with shuttlecocks and a carry bag.", image: "/images/collection/col-4.avif" },
      { id: 123, name: "Resistance Bands", price: 499, description: "Set of 5 bands for strength and stretching.", image: "/images/collection/col-7.avif" },
      { id: 124, name: "Running Shoes", price: 1999, description: "Breathable shoes with extra cushioning.", image: "/images/collection/col-8.avif" },
      { id: 125, name: "Gym Gloves", price: 349, description: "Padded gloves for a firm, safe grip.", image: "/images/collection/col-1.avif" },
      { id: 126, name: "Sports Water Bottle", price: 299, description: "Leak-proof 1L bottle with a flip cap.", image: "/images/collection/col-2.avif" }
    ]

  };

  return (
    <>
      <Header />

      <Routes>
        <Route path="/account" element={<Account />} />

        <Route path="/" element={<Home />} />

        <Route path="/collection" element={<Collection />} />

         <Route path="/catalog" element={<Catalog/>} />


        <Route path="/sale" element={<Sale />} />

         <Route path="/blog" element={<Blog />} />
         <Route path="/admin/addproduct" element={<AddProduct />} />



         <Route path="/about" element={<AboutUs />} />



        {Object.entries(products).map(([category, data]) => (
          <Route
            key={category}
            path={`/collections/${category}`}
            element={
              <Cartlayout
                title={category}
                data={data}
              />
            }
          />
        ))}

      </Routes>

      <Footer />
    </>
  );
}

export default App;