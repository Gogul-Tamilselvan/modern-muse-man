import sneaker1 from "@/assets/prod-sneaker-1.jpg";
import sneaker2 from "@/assets/prod-sneaker-2.jpg";
import hoodie1 from "@/assets/prod-hoodie-1.jpg";
import tee1 from "@/assets/prod-tee-1.jpg";
import cargo1 from "@/assets/prod-cargo-1.jpg";
import cap1 from "@/assets/prod-cap-1.jpg";
import jacket1 from "@/assets/prod-jacket-1.jpg";
import sun1 from "@/assets/prod-sun-1.jpg";

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  compareAt?: number;
  category: "Shoes" | "T-Shirts" | "Hoodies" | "Jackets" | "Pants" | "Caps" | "Sunglasses" | "Bags";
  sizes: string[];
  colors: { name: string; hex: string }[];
  image: string;
  rating: number;
  badge?: "NEW" | "SALE" | "TRENDING";
  description: string;
};

export const products: Product[] = [
  {
    id: "1", slug: "atlas-runner-white", name: "Atlas Runner — Bone",
    price: 168, compareAt: 220, category: "Shoes",
    sizes: ["40","41","42","43","44","45"],
    colors: [{name:"Bone",hex:"#efe8dc"},{name:"Black",hex:"#111"}],
    image: sneaker1, rating: 4.8, badge: "SALE",
    description: "A clean, low-profile runner with breathable mesh upper and cushioned EVA midsole. Engineered for everyday wear.",
  },
  {
    id: "2", slug: "void-trainer-black", name: "Void Trainer 02",
    price: 195, category: "Shoes",
    sizes: ["40","41","42","43","44"],
    colors: [{name:"Black",hex:"#111"}],
    image: sneaker2, rating: 4.7, badge: "NEW",
    description: "All-black chunky silhouette. Premium leather paneling on a sculpted rubber sole.",
  },
  {
    id: "3", slug: "ivory-cloud-hoodie", name: "Ivory Cloud Hoodie",
    price: 138, category: "Hoodies",
    sizes: ["S","M","L","XL","XXL"],
    colors: [{name:"Cream",hex:"#efe6d4"},{name:"Olive",hex:"#6b7a3a"},{name:"Black",hex:"#111"}],
    image: hoodie1, rating: 4.9, badge: "TRENDING",
    description: "Heavyweight 480gsm brushed fleece. Oversized fit with kangaroo pocket and dyed-to-match drawcords.",
  },
  {
    id: "4", slug: "obsidian-oversized-tee", name: "Obsidian Oversized Tee",
    price: 64, category: "T-Shirts",
    sizes: ["S","M","L","XL","XXL"],
    colors: [{name:"Black",hex:"#111"},{name:"Cream",hex:"#efe6d4"},{name:"Sand",hex:"#c9b48f"}],
    image: tee1, rating: 4.6,
    description: "Boxy oversized cut in 240gsm combed cotton. The everyday foundation.",
  },
  {
    id: "5", slug: "field-cargo-olive", name: "Field Cargo — Olive",
    price: 158, compareAt: 198, category: "Pants",
    sizes: ["28","30","32","34","36"],
    colors: [{name:"Olive",hex:"#6b7a3a"},{name:"Stone",hex:"#a89b82"}],
    image: cargo1, rating: 4.8, badge: "SALE",
    description: "Utility cargo cut from dry-touch cotton twill. Tapered leg, gusseted side pockets.",
  },
  {
    id: "6", slug: "monogram-cap-noir", name: "Monogram Cap — Noir",
    price: 48, category: "Caps",
    sizes: ["One Size"],
    colors: [{name:"Black",hex:"#111"},{name:"Sand",hex:"#c9b48f"}],
    image: cap1, rating: 4.5, badge: "NEW",
    description: "Six-panel structured cap with embroidered tonal monogram.",
  },
  {
    id: "7", slug: "rover-leather-bomber", name: "Rover Leather Bomber",
    price: 489, category: "Jackets",
    sizes: ["S","M","L","XL"],
    colors: [{name:"Cognac",hex:"#7b4a2b"},{name:"Black",hex:"#111"}],
    image: jacket1, rating: 4.9,
    description: "Full-grain lambskin bomber with ribbed cuffs and silk-touch lining.",
  },
  {
    id: "8", slug: "aviator-sun-titanium", name: "Aviator Sun — Titanium",
    price: 128, category: "Sunglasses",
    sizes: ["One Size"],
    colors: [{name:"Silver",hex:"#bdbdbd"},{name:"Gold",hex:"#c9a84c"}],
    image: sun1, rating: 4.7, badge: "TRENDING",
    description: "Lightweight titanium frame, polarized UV400 lenses.",
  },
];

export const featured = products.slice(0, 6);
