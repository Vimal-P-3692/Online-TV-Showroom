import type { Product } from "../types/Product";

/**
 * Static array of TV products
 * In a real app, this would come from a backend API
 * Images are from Unsplash (free to use)
 */
export const products: Product[] = [
  {
    id: 1,
    name: 'Samsung 55" Crystal 4K Smart TV',
    brand: "Samsung",
    price: 47990,
    image:
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&h=400&fit=crop",
    description: "Crystal Processor 4K, HDR 10+, Smart Hub, Alexa Built-in",
  },
  {
    id: 2,
    name: 'LG 65" OLED Evo Smart TV',
    brand: "LG",
    price: 139990,
    image:
      "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=600&h=400&fit=crop",
    description: "Self-Lit OLED Pixels, α9 Gen5 AI Processor, Dolby Vision IQ",
  },
  {
    id: 3,
    name: 'Sony 50" Bravia XR LED TV',
    brand: "Sony",
    price: 64990,
    image:
      "https://images.unsplash.com/photo-1558888401-3cc1de77652d?w=600&h=400&fit=crop",
    description:
      "Cognitive Processor XR, TRILUMINOS PRO, Google TV, HDMI 2.1",
  },
  {
    id: 4,
    name: 'TCL 43" 4K UHD Smart TV',
    brand: "TCL",
    price: 24990,
    image:
      "https://images.unsplash.com/photo-1461151304267-38535e780c79?w=600&h=400&fit=crop",
    description: "4K HDR, Dolby Audio, Android TV, Chromecast Built-in",
  },
  {
    id: 5,
    name: 'Hisense 75" QLED Premium TV',
    brand: "Hisense",
    price: 99990,
    image:
      "https://images.unsplash.com/photo-1571415060716-baff5f717c37?w=600&h=400&fit=crop",
    description: "Quantum Dot Color, Full Array Local Dimming, VIDAA Smart OS",
  },
  {
    id: 6,
    name: 'Panasonic 58" 4K HDR Smart TV',
    brand: "Panasonic",
    price: 52990,
    image:
      "https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?w=600&h=400&fit=crop",
    description: "HCX Processor, Dolby Atmos, HDR Cinema Display, My App",
  },
  {
    id: 7,
    name: 'Xiaomi 55" QLED Smart TV',
    brand: "Xiaomi",
    price: 37990,
    image:
      "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=600&h=400&fit=crop",
    description: "QLED Display, Dolby Vision, 30W Speakers, PatchWall",
  },
  {
    id: 8,
    name: 'OnePlus 50" U1S LED TV',
    brand: "OnePlus",
    price: 32990,
    image:
      "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=600&h=400&fit=crop",
    description: "4K UHD, Gamma Engine, Dolby Audio, OxygenPlay 2.0",
  },
];
