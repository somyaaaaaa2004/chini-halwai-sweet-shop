import { Product } from "@workspace/api-client-react";

const CATEGORIES = ["Ladoo", "Barfi", "Kaju", "Namkeen", "Gift Box"];

const generateProducts = (): Product[] => {
  const products: Product[] = [];
  const baseNames = {
    "Ladoo": ["Motichoor Ladoo", "Besan Ladoo", "Atta Ladoo", "Boondi Ladoo", "Panjiri Ladoo", "Gond Ladoo", "Dry Fruit Ladoo", "Til Ladoo", "Mawa Ladoo", "Churma Ladoo"],
    "Barfi": ["Kaju Katli", "Besan Barfi", "Mawa Barfi", "Pista Barfi", "Badam Barfi", "Coconut Barfi", "Chocolate Barfi", "Milk Barfi", "Dodha Barfi", "Moong Dal Barfi"],
    "Kaju": ["Kaju Roll", "Kaju Apple", "Kaju Pista Roll", "Kaju Kesar", "Kaju Anjeer Roll", "Kaju Pan", "Kaju Watermelon", "Kaju Gujiya", "Kaju Samosa", "Kaju Kalash"],
    "Namkeen": ["Aloo Bhujia", "Navratan Mixture", "Moong Dal", "Khatta Meetha", "Tasty Peanuts", "Bhujia Sev", "Diet Mixture", "Cornflakes Mixture", "Mini Samosa", "Mathri"],
    "Gift Box": ["Royal Assorted Sweets", "Premium Dry Fruits Box", "Festive Special Box", "Corporate Gifting Box", "Wedding Special Box", "Diwali Dhamaka Box", "Golden Jubilee Box", "Silver Coin Assortment", "Classic Mithai Box", "Signature Collection"]
  };

  let idCounter = 1;

  for (let i = 0; i < 250; i++) {
    const category = CATEGORIES[i % CATEGORIES.length];
    const baseNameList = baseNames[category as keyof typeof baseNames];
    const baseName = baseNameList[i % baseNameList.length];
    const variant = i >= 50 ? ` Special ${Math.floor(i / 50)}` : "";
    const name = `${baseName}${variant}`;
    
    // image prompt parameter
    const promptCategory = encodeURIComponent(category.toLowerCase());
    const imageUrl = `https://image.pollinations.ai/prompt/premium%20indian%20${promptCategory}%20sweet%20glossy%20traditional%20handmade?width=400&height=400&seed=${idCounter}&nologo=true`;

    products.push({
      id: idCounter,
      name,
      description: `Delicious traditional ${name} crafted with the finest ingredients and pure ghee. A specialty of Chini Halwai since 1983.`,
      price: Math.floor(Math.random() * 800) + 200,
      category,
      imageUrl,
      weight: "500g",
      inStock: true,
      featured: i < 10,
      createdAt: new Date().toISOString()
    });

    idCounter++;
  }

  return products;
};

export const products = generateProducts();
