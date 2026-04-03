const products = [
  // 🧵 ACCESSORIES
  {
    id: 1,
    name: "Handmade Crochet Heart Keychain",
    price: 299,
    category: "Accessories",
    images: ["heart.jpg", "heart2.jpg", "heart3.jpg"],
    keywords: ["heart", "keychain", "love", "gift", "handmade", "crochet"]
  },
  {
    id: 2,
    name: "Mini Crochet Coin Pouch with Zipper",
    price: 499,
    category: "Accessories",
    images: ["zipper.jpg", "zipper2.jpg", "zipper3.jpg"],
    keywords: ["coin pouch", "zipper", "wallet", "small pouch", "crochet"]
  },
  {
    id: 3,
    name: "Boho Crochet Key Holder",
    price: 399,
    category: "Accessories",
    images: ["boho.jpg", "boho2.jpg", "boho3.jpg"],
    keywords: ["boho", "key holder", "rustic", "handmade", "crochet"]
  },
  {
    id: 4,
    name: "Crochet Phone Charm Strap",
    price: 349,
    category: "Accessories",
    images: ["phone.jpg", "phone2.jpg", "phone3.jpg"],
    keywords: ["phone charm", "strap", "mobile", "accessory", "crochet"]
  },
  {
    id: 5,
    name: "Crochet Button Wallet",
    price: 699,
    category: "Accessories",
    images: ["wallet.jpg", "wallet2.jpg", "wallet3.jpg"],
    keywords: ["wallet", "button", "pouch", "handmade", "crochet"]
  },
  {
    id: 6,
    name: "Crochet Sunglasses Pouch",
    price: 599,
    category: "Accessories",
    images: ["pouch.jpg", "pouch2.jpg", "pouch3.jpg"],
    keywords: ["sunglasses", "pouch", "case", "travel", "crochet"]
  },

  // 🧸 TOYS
  {
    id: 7,
    name: "Amigurumi Crochet Teddy Bear",
    price: 1299,
    category: "Toys",
    images: ["teddy.jpg", "teddy2.jpg", "teddy3.jpg"],
    keywords: ["teddy", "bear", "toy", "plush", "amigurumi", "crochet"]
  },
  {
    id: 8,
    name: "Crochet Bunny Plush Toy",
    price: 1099,
    category: "Toys",
    images: ["bunny.jpg", "bunny2.jpg", "bunny3.jpg"],
    keywords: ["bunny", "rabbit", "toy", "plush", "amigurumi"]
  },
  {
    id: 9,
    name: "Crochet Elephant Amigurumi",
    price: 1499,
    category: "Toys",
    images: ["ele.jpg", "ele2.jpg", "ele3.jpg"],
    keywords: ["elephant", "toy", "amigurumi", "plush", "kids"]
  },
  {
    id: 10,
    name: "Crochet Cat Plush Doll",
    price: 1199,
    category: "Toys",
    images: ["cat.jpg", "cat2.jpg", "cat3.jpg"],
    keywords: ["cat", "kitten", "toy", "plush", "crochet"]
  },
  {
    id: 11,
    name: "Crochet Dinosaur Toy",
    price: 1399,
    category: "Toys",
    images: ["dino.jpg", "dino2.jpg", "dino3.jpg"],
    keywords: ["dinosaur", "toy", "kids", "plush", "crochet"]
  },
  {
    id: 12,
    name: "Crochet Octopus Plush",
    price: 999,
    category: "Toys",
    images: ["octo.jpg", "octo2.jpg", "octo3.jpg"],
    keywords: ["octopus", "toy", "sea", "plush", "amigurumi"]
  },

  // 🏡 HOME DECOR
  {
    id: 13,
    name: "Crochet Storage Basket (Round)",
    price: 899,
    category: "Home Decor",
    images: ["basket.jpg", "basket2.jpg", "basket3.jpg"],
    keywords: ["basket", "storage", "home decor", "organizer", "crochet"]
  },
  {
    id: 14,
    name: "Crochet Hanging Plant Holder",
    price: 799,
    category: "Home Decor",
    images: ["plant.jpg", "plant2.jpg", "plant3.jpg"],
    keywords: ["plant holder", "hanging", "boho", "home decor"]
  },
  {
    id: 15,
    name: "Crochet Table Mat Set (4 pcs)",
    price: 999,
    category: "Home Decor",
    images: ["mat.jpg", "mat2.jpg", "mat3.jpg"],
    keywords: ["table mat", "dining", "home decor", "handmade"]
  },
  {
    id: 16,
    name: "Crochet Cushion Cover",
    price: 1099,
    category: "Home Decor",
    images: ["cushion.jpg", "cushion2.jpg", "cushion3.jpg"],
    keywords: ["cushion", "pillow", "sofa", "home decor"]
  },
  {
    id: 17,
    name: "Crochet Wall Hanging Decor",
    price: 1299,
    category: "Home Decor",
    images: ["wall.jpg", "wall2.jpg", "wall3.jpg"],
    keywords: ["wall hanging", "boho", "decor", "handmade"]
  },
  {
    id: 18,
    name: "Crochet Coaster Set",
    price: 499,
    category: "Home Decor",
    images: ["coaster.jpg", "coaster2.jpg", "coaster3.jpg"],
    keywords: ["coaster", "tableware", "home decor", "gift"]
  },

  // 🧣 WEARABLES
  {
    id: 19,
    name: "Crochet Beanie Hat",
    price: 799,
    category: "Wearables",
    images: ["hat.jpg", "hat2.jpg", "hat3.jpg"],
    keywords: ["beanie", "hat", "winter", "wearable"]
  },
  {
    id: 20,
    name: "Crochet Winter Scarf",
    price: 999,
    category: "Wearables",
    images: ["scarf.jpg", "scarf2.jpg", "scarf3.jpg"],
    keywords: ["scarf", "winter", "warm", "fashion"]
  },
  {
    id: 21,
    name: "Crochet Headband",
    price: 399,
    category: "Wearables",
    images: ["head.jpg", "head2.jpg", "head3.jpg"],
    keywords: ["headband", "hair accessory", "fashion"]
  },
  {
    id: 22,
    name: "Crochet Fingerless Gloves",
    price: 699,
    category: "Wearables",
    images: ["gloves.jpg", "gloves2.jpg", "gloves3.jpg"],
    keywords: ["gloves", "winter", "handmade", "warm"]
  },
  {
    id: 23,
    name: "Crochet Baby Booties",
    price: 599,
    category: "Wearables",
    images: ["booties.jpg", "booties2.jpg", "booties3.jpg"],
    keywords: ["baby", "booties", "newborn", "gift"]
  },
  {
    id: 24,
    name: "Crochet Shoulder Bag",
    price: 1599,
    category: "Wearables",
    images: ["baggy.jpg", "baggy2.jpg", "baggy3.jpg"],
    keywords: ["bag", "shoulder bag", "fashion", "handmade"]
  },

  // 🎁 GIFTS
  {
    id: 25,
    name: "Crochet Flower Bouquet",
    price: 899,
    category: "Gifts",
    images: ["flower.jpg", "flower2.jpg", "flower3.jpg"],
    keywords: ["flowers", "bouquet", "gift", "romantic"]
  },
  {
    id: 26,
    name: "Handmade Crochet Gift Box Set",
    price: 1999,
    category: "Gifts",
    images: ["gift.jpg", "gift2.jpg", "gift3.jpg"],
    keywords: ["gift box", "combo", "present", "handmade"]
  },
  {
    id: 27,
    name: "Personalized Name Crochet Keychain",
    price: 499,
    category: "Gifts",
    images: ["name.jpg", "name2.jpg", "name3.jpg"],
    keywords: ["personalized", "name", "keychain", "custom"]
  },
  {
    id: 28,
    name: "Crochet Anniversary Gift Doll",
    price: 1499,
    category: "Gifts",
    images: ["anni.jpg", "anni2.jpg", "anni3.jpg"],
    keywords: ["anniversary", "couple", "romantic", "gift", "doll"]
  },
  {
    id: 29,
    name: "Crochet Valentine Gift Set",
    price: 1799,
    category: "Gifts",
    images: ["valen.jpg", "valen2.jpg", "valen3.jpg"],
    keywords: ["valentine", "love", "romantic", "gift"]
  },
  
];

export default products;
