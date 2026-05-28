import sneaker1 from "@/assets/prod-sneaker-1.jpg";
import sneaker2 from "@/assets/prod-sneaker-2.jpg";
import hoodie1 from "@/assets/prod-hoodie-1.jpg";
import tee1 from "@/assets/prod-tee-1.jpg";
import cargo1 from "@/assets/prod-cargo-1.jpg";
import cap1 from "@/assets/prod-cap-1.jpg";
import jacket1 from "@/assets/prod-jacket-1.jpg";
import sun1 from "@/assets/prod-sun-1.jpg";

// New product images
import sneaker3 from "@/assets/images/shoes/Men's_sneakers_on_beige_background_202605281818.jpeg";
import sneaker4 from "@/assets/images/shoes/Sneaker_fashion_photography_stud…_202605281819.jpeg";
import sneaker5 from "@/assets/images/shoes/Sneaker_fashion_photography_stud…_202605281820 (1).jpeg";
import sneaker6 from "@/assets/images/shoes/Sneaker_fashion_photography_stud…_202605281820.jpeg";
import cap2 from "@/assets/images/shoes/Men's_knitted_beanie_cap_202605281820.jpeg";
import hoodie2 from "@/assets/images/hoodies/Hoodie_photography_luxury_street…_202605281821.jpeg";
import hoodie3 from "@/assets/images/hoodies/Hoodie_photography_luxury_street…_202605281822.jpeg";
import tee2 from "@/assets/images/tshirt/Men's_t-shirt_product_photography_202605281820.jpeg";
import tee3 from "@/assets/images/tshirt/Men's_t-shirt_product_photography_202605281821.jpeg";
import bag1 from "@/assets/images/bags/Luxury_leather_messenger_bag_202605281822.jpeg";
import bag2 from "@/assets/images/bags/Luxury_leather_messenger_bag_202605281823.jpeg";
import watch1 from "@/assets/images/watches/Luxury_watch_in_sand_202605281823.jpeg";
import watch2 from "@/assets/images/watches/Luxury_watch_in_sand_202605281824.jpeg";
import sun2 from "@/assets/images/sun glasses/Sunglasses_fashion_photography_l…_202605281823 (1).jpeg";
import sun3 from "@/assets/images/sun glasses/Sunglasses_fashion_photography_l…_202605281823.jpeg";

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  compareAt?: number;
  category: "Shoes" | "T-Shirts" | "Hoodies" | "Jackets" | "Pants" | "Caps" | "Sunglasses" | "Bags" | "Watches";
  sizes: string[];
  colors: { name: string; hex: string }[];
  image: string;
  rating: number;
  badge?: "NEW" | "SALE" | "TRENDING";
  description: string;
};

export const products: Product[] = [
  // ── Original products ──────────────────────────────────────────────────────
  {
    id: "1", slug: "atlas-runner-white", name: "Atlas Runner — Bone",
    price: 13999, compareAt: 18499, category: "Shoes",
    sizes: ["40","41","42","43","44","45"],
    colors: [{name:"Bone",hex:"#efe8dc"},{name:"Black",hex:"#111"}],
    image: sneaker1, rating: 4.8, badge: "SALE",
    description: "A clean, low-profile runner with breathable mesh upper and cushioned EVA midsole. Engineered for everyday wear.",
  },
  {
    id: "2", slug: "void-trainer-black", name: "Void Trainer 02",
    price: 16499, category: "Shoes",
    sizes: ["40","41","42","43","44"],
    colors: [{name:"Black",hex:"#111"}],
    image: sneaker2, rating: 4.7, badge: "NEW",
    description: "All-black chunky silhouette. Premium leather paneling on a sculpted rubber sole.",
  },
  {
    id: "3", slug: "ivory-cloud-hoodie", name: "Ivory Cloud Hoodie",
    price: 11499, category: "Hoodies",
    sizes: ["S","M","L","XL","XXL"],
    colors: [{name:"Cream",hex:"#efe6d4"},{name:"Olive",hex:"#6b7a3a"},{name:"Black",hex:"#111"}],
    image: hoodie1, rating: 4.9, badge: "TRENDING",
    description: "Heavyweight 480gsm brushed fleece. Oversized fit with kangaroo pocket and dyed-to-match drawcords.",
  },
  {
    id: "4", slug: "obsidian-oversized-tee", name: "Obsidian Oversized Tee",
    price: 5299, category: "T-Shirts",
    sizes: ["S","M","L","XL","XXL"],
    colors: [{name:"Black",hex:"#111"},{name:"Cream",hex:"#efe6d4"},{name:"Sand",hex:"#c9b48f"}],
    image: tee1, rating: 4.6,
    description: "Boxy oversized cut in 240gsm combed cotton. The everyday foundation.",
  },
  {
    id: "5", slug: "field-cargo-olive", name: "Field Cargo — Olive",
    price: 13199, compareAt: 16499, category: "Pants",
    sizes: ["28","30","32","34","36"],
    colors: [{name:"Olive",hex:"#6b7a3a"},{name:"Stone",hex:"#a89b82"}],
    image: cargo1, rating: 4.8, badge: "SALE",
    description: "Utility cargo cut from dry-touch cotton twill. Tapered leg, gusseted side pockets.",
  },
  {
    id: "6", slug: "monogram-cap-noir", name: "Monogram Cap — Noir",
    price: 3999, category: "Caps",
    sizes: ["One Size"],
    colors: [{name:"Black",hex:"#111"},{name:"Sand",hex:"#c9b48f"}],
    image: cap1, rating: 4.5, badge: "NEW",
    description: "Six-panel structured cap with embroidered tonal monogram.",
  },
  {
    id: "7", slug: "rover-leather-bomber", name: "Rover Leather Bomber",
    price: 40999, category: "Jackets",
    sizes: ["S","M","L","XL"],
    colors: [{name:"Cognac",hex:"#7b4a2b"},{name:"Black",hex:"#111"}],
    image: jacket1, rating: 4.9,
    description: "Full-grain lambskin bomber with ribbed cuffs and silk-touch lining.",
  },
  {
    id: "8", slug: "aviator-sun-titanium", name: "Aviator Sun — Titanium",
    price: 10699, category: "Sunglasses",
    sizes: ["One Size"],
    colors: [{name:"Silver",hex:"#bdbdbd"},{name:"Gold",hex:"#c9a84c"}],
    image: sun1, rating: 4.7, badge: "TRENDING",
    description: "Lightweight titanium frame, polarized UV400 lenses.",
  },

  // ── New Shoes ──────────────────────────────────────────────────────────────
  {
    id: "9", slug: "beige-court-runner", name: "Beige Court Runner",
    price: 14899, category: "Shoes",
    sizes: ["40","41","42","43","44","45"],
    colors: [{name:"Beige",hex:"#e8dcc8"},{name:"White",hex:"#f5f5f5"}],
    image: sneaker3, rating: 4.7, badge: "NEW",
    description: "Clean court silhouette on a beige canvas upper. Vulcanised rubber sole with tonal stitching.",
  },
  {
    id: "10", slug: "studio-low-sand", name: "Studio Low — Sand",
    price: 12999, compareAt: 16299, category: "Shoes",
    sizes: ["40","41","42","43","44"],
    colors: [{name:"Sand",hex:"#c9b48f"},{name:"Black",hex:"#111"}],
    image: sneaker4, rating: 4.6, badge: "SALE",
    description: "Studio-shot minimal low-top. Suede toe cap, padded collar, and a cupsole built for all-day comfort.",
  },
  {
    id: "11", slug: "arc-runner-cream", name: "Arc Runner — Cream",
    price: 17499, category: "Shoes",
    sizes: ["41","42","43","44","45"],
    colors: [{name:"Cream",hex:"#efe6d4"},{name:"Grey",hex:"#9e9e9e"}],
    image: sneaker5, rating: 4.8, badge: "TRENDING",
    description: "Technical runner with a layered mesh upper and sculpted foam midsole. Engineered for the city.",
  },
  {
    id: "12", slug: "mono-trainer-white", name: "Mono Trainer — White",
    price: 15699, category: "Shoes",
    sizes: ["40","41","42","43","44","45"],
    colors: [{name:"White",hex:"#f5f5f5"},{name:"Black",hex:"#111"}],
    image: sneaker6, rating: 4.5,
    description: "All-white tonal trainer. Perforated leather upper, EVA midsole, and a clean rubber outsole.",
  },

  // ── New Cap ────────────────────────────────────────────────────────────────
  {
    id: "13", slug: "knit-beanie-charcoal", name: "Knit Beanie — Charcoal",
    price: 3499, category: "Caps",
    sizes: ["One Size"],
    colors: [{name:"Charcoal",hex:"#3a3a3a"},{name:"Cream",hex:"#efe6d4"},{name:"Olive",hex:"#6b7a3a"}],
    image: cap2, rating: 4.6, badge: "NEW",
    description: "Ribbed merino-blend beanie with a folded cuff. Warm, minimal, and season-proof.",
  },

  // ── New Hoodies ────────────────────────────────────────────────────────────
  {
    id: "14", slug: "street-fleece-hoodie-black", name: "Street Fleece Hoodie — Black",
    price: 12399, category: "Hoodies",
    sizes: ["S","M","L","XL","XXL"],
    colors: [{name:"Black",hex:"#111"},{name:"Charcoal",hex:"#3a3a3a"}],
    image: hoodie2, rating: 4.8, badge: "NEW",
    description: "Luxury streetwear fleece in a relaxed silhouette. Dropped shoulders, ribbed hem, and a deep kangaroo pocket.",
  },
  {
    id: "15", slug: "arch-pullover-stone", name: "Arch Pullover — Stone",
    price: 13499, compareAt: 16499, category: "Hoodies",
    sizes: ["S","M","L","XL","XXL"],
    colors: [{name:"Stone",hex:"#a89b82"},{name:"Cream",hex:"#efe6d4"}],
    image: hoodie3, rating: 4.7, badge: "SALE",
    description: "Heavyweight 500gsm pullover with tonal embroidery. The kind of hoodie you wear for years.",
  },

  // ── New T-Shirts ───────────────────────────────────────────────────────────
  {
    id: "16", slug: "essential-crew-tee-white", name: "Essential Crew Tee — White",
    price: 4799, category: "T-Shirts",
    sizes: ["S","M","L","XL","XXL"],
    colors: [{name:"White",hex:"#f5f5f5"},{name:"Black",hex:"#111"},{name:"Sand",hex:"#c9b48f"}],
    image: tee2, rating: 4.7, badge: "NEW",
    description: "220gsm combed cotton crew neck. A precise fit — not too boxy, not too slim.",
  },
  {
    id: "17", slug: "graphic-tee-editorial", name: "Editorial Graphic Tee",
    price: 5999, category: "T-Shirts",
    sizes: ["S","M","L","XL","XXL"],
    colors: [{name:"Cream",hex:"#efe6d4"},{name:"Black",hex:"#111"}],
    image: tee3, rating: 4.5, badge: "TRENDING",
    description: "Oversized drop-shoulder tee with a tonal editorial print. 240gsm ring-spun cotton.",
  },

  // ── New Bags ───────────────────────────────────────────────────────────────
  {
    id: "18", slug: "leather-messenger-cognac", name: "Leather Messenger — Cognac",
    price: 28999, category: "Bags",
    sizes: ["One Size"],
    colors: [{name:"Cognac",hex:"#7b4a2b"},{name:"Black",hex:"#111"}],
    image: bag1, rating: 4.9, badge: "NEW",
    description: "Full-grain vegetable-tanned leather messenger. Brass hardware, padded laptop sleeve, and an adjustable strap.",
  },
  {
    id: "19", slug: "leather-messenger-black", name: "Leather Messenger — Black",
    price: 28999, category: "Bags",
    sizes: ["One Size"],
    colors: [{name:"Black",hex:"#111"},{name:"Cognac",hex:"#7b4a2b"}],
    image: bag2, rating: 4.8,
    description: "The same luxury messenger in all-black. Matte hardware, full-grain leather, built to last a decade.",
  },

  // ── New Watches ────────────────────────────────────────────────────────────
  {
    id: "20", slug: "sand-dial-watch-i", name: "Sand Dial Watch I",
    price: 49999, category: "Watches",
    sizes: ["One Size"],
    colors: [{name:"Sand",hex:"#c9b48f"},{name:"Silver",hex:"#bdbdbd"}],
    image: watch1, rating: 4.9, badge: "NEW",
    description: "Minimalist 40mm case with a warm sand dial. Sapphire crystal, 50m water resistance, Italian leather strap.",
  },
  {
    id: "21", slug: "sand-dial-watch-ii", name: "Sand Dial Watch II",
    price: 54999, compareAt: 65999, category: "Watches",
    sizes: ["One Size"],
    colors: [{name:"Gold",hex:"#c9a84c"},{name:"Sand",hex:"#c9b48f"}],
    image: watch2, rating: 4.8, badge: "SALE",
    description: "A refined evolution — gold-tone case, sunray sand dial, and a mesh bracelet. Dress it up or down.",
  },

  // ── New Sunglasses ─────────────────────────────────────────────────────────
  {
    id: "22", slug: "luxury-square-sun-black", name: "Luxury Square — Black",
    price: 12399, category: "Sunglasses",
    sizes: ["One Size"],
    colors: [{name:"Black",hex:"#111"},{name:"Tortoise",hex:"#6b3a1f"}],
    image: sun2, rating: 4.7, badge: "NEW",
    description: "Oversized square frame in matte acetate. Polarized gradient lenses, spring hinges.",
  },
  {
    id: "23", slug: "luxury-round-sun-gold", name: "Luxury Round — Gold",
    price: 13799, category: "Sunglasses",
    sizes: ["One Size"],
    colors: [{name:"Gold",hex:"#c9a84c"},{name:"Silver",hex:"#bdbdbd"}],
    image: sun3, rating: 4.6, badge: "TRENDING",
    description: "Round metal frame with a thin gold bridge. UV400 polarized lenses in a warm amber tint.",
  },
];

export const featured = products.slice(0, 6);
