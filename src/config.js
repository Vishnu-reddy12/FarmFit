export const fields = [
  ["N", "Nitrogen", 90, 0],
  ["P", "Phosphorus", 42, 0],
  ["K", "Potassium", 43, 0],
  ["ph", "Soil pH", 6.5, 0, 14],
  ["temperature", "Temperature (°C)", 20.88, -273.15],
  ["humidity", "Humidity (%)", 82, 0, 100],
  ["rainfall", "Rainfall (mm)", 202.94, 0],
];
export const entries = (sample) =>
  Object.fromEntries(fields.map(([k, , v]) => [k, sample ? String(v) : ""]));
export const api =
  import.meta.env.VITE_PREDICTION_API || "/api/predict/";
export const farmPhotos = [
  {
    src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85",
    alt: "Wide green farmland under a bright sky",
    title: "Room to grow",
  },
  {
    src: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1400&q=85",
    alt: "Freshly harvested vegetables ready for market",
    title: "Fresh from the field",
  },
  {
    src: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&w=1400&q=85",
    alt: "Fresh vegetables at a farmers market",
    title: "Fresh produce, ready for market",
  },
];
export const landingPhotos = [
  {
    src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=90",
    alt: "Green fields stretching across a farm",
    eyebrow: "GROW WITH CONFIDENCE",
    title: "A better season starts with a better plan.",
    text: "Make informed crop choices with practical tools made for the people who grow our food.",
  },
  {
    src: "https://images.unsplash.com/photo-1530267981375-f0de937f5f13?auto=format&fit=crop&w=1800&q=90",
    alt: "Harvester working across a ripe crop field",
    eyebrow: "FROM SEED TO HARVEST",
    title: "Bring your farm plans to life.",
    text: "Explore crops, modern harvesting equipment and helpful resources for every step in the season.",
  },
  {
    src: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1800&q=90",
    alt: "Freshly harvested produce from the farm",
    eyebrow: "MADE FOR FARMERS",
    title: "Good things grow with the right support.",
    text: "Discover useful market links, farm supplies and crop planning in one welcoming place.",
  },
];

const cropVideo = (title, videoId) => ({ title, videoId });
const cropThumbnail = (videoId) =>
  `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

export const cropGuides = {
  rice: {
    name: "Rice",
    image: "/rice-paddy.jpg",
    description:
      "Rice is commonly grown in warm, humid conditions with regular water management.",
    fertilizers: ["NPK 12-32-16 at planting", "Urea in split doses", "Zinc sulfate if deficient"],
    organic: ["Composted cow manure", "Vermicompost", "Green manure or dhaincha"],
    fertilizerImages: [
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=700&q=85",
    ],
    organicImages: [
      "/cow-manure.jpg",
      "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=700&q=85",
      "/dhaincha.jpg",
    ],
    videos: [
      {
        ...cropVideo("Rice Farming: Complete Guide", "FW_bw9jdrlQ"),
      },
      {
        ...cropVideo("Rice Seedling Preparation", "HoS2kpPV3qo"),
      },
      {
        ...cropVideo("Fertilizer Management in Rice", "6h-pfEhVcdY"),
      },
    ],
  },
  maize: {
    name: "Maize",
    image: cropThumbnail("3kFUMKVzG9I"),
    description:
      "Maize grows well in fertile, well-drained soil and needs adequate moisture during flowering.",
    fertilizers: ["NPK 20-20-0 at planting", "Urea in 2-3 split doses", "Zinc sulfate if deficient"],
    organic: ["Well-rotted farmyard manure", "Compost", "Neem cake"],
    videos: [
      cropVideo("Growing Corn: Seed to Harvest", "3kFUMKVzG9I"),
      cropVideo("Maize Farming", "QG6NNJiEeW8"),
      cropVideo("High-Yield Maize Growing Guide", "nXZrY7_sXhk"),
    ],
  },
  wheat: {
    name: "Wheat",
    image: cropThumbnail("AonJkhqCRwk"),
    description:
      "Wheat prefers cooler growing weather, fertile soil and timely irrigation.",
    fertilizers: ["DAP or NPK at sowing", "Urea at crown-root stage", "Micronutrient foliar feed if needed"],
    organic: ["Compost", "Farmyard manure", "Vermicompost"],
    videos: [
      cropVideo("Wheat: Seed to Harvest", "AonJkhqCRwk"),
      cropVideo("Wheat Cultivation Stages", "M2zY6XmUwmI"),
      cropVideo("Wheat Cultivation (Telugu)", "swojd7FFUfg"),
    ],
  },
  cotton: {
    name: "Cotton",
    image: cropThumbnail("J29ozQMU5hQ"),
    description:
      "Cotton needs warm weather, deep soil and careful nutrient and pest management.",
    fertilizers: ["NPK 17-17-17 at planting", "Potassium during boll formation", "Micronutrients as advised"],
    organic: ["Compost", "Farmyard manure", "Neem cake"],
    videos: [
      cropVideo("Cotton: Seed to Harvest", "J29ozQMU5hQ"),
      cropVideo("Cotton Farming Guide", "eN-TqqBQOAk"),
    ],
  },
  chickpea: {
    name: "Chickpea",
    image: cropThumbnail("Xq-Ag3627oc"),
    description:
      "Chickpea is a cool-season pulse that performs best in well-drained soil.",
    fertilizers: ["DAP or SSP at sowing", "Avoid excess nitrogen", "Rhizobium seed inoculation"],
    organic: ["Farmyard manure", "Compost", "Rhizobium inoculant"],
    videos: [
      cropVideo("How to Grow Chickpeas", "Xq-Ag3627oc"),
      cropVideo("Chickpea Cultivation Method", "IogwRtNsGcA"),
      cropVideo("Growing Chickpeas at Home", "L6WvuoOa3mQ"),
    ],
  },
  kidneybeans: {
    name: "Kidney Beans",
    image: cropThumbnail("U9cq1IJIn5E"),
    videos: [
      cropVideo("Kidney Bean Farming (Telugu)", "U9cq1IJIn5E"),
      cropVideo("How to Grow Kidney Beans", "GKzD63NZ-kQ"),
      cropVideo("Growing Kidney Beans at Home", "g1CqF9Ltktc"),
    ],
  },
  pigeonpeas: {
    name: "Pigeon Peas",
    image: cropThumbnail("B35OGQbpDVw"),
    videos: [
      cropVideo("Pigeon Pea: Seed to Harvest", "B35OGQbpDVw"),
      cropVideo("Pigeon Pea Cultivation Guide", "xyug6ecojwA"),
      cropVideo("How Toor Dal Grows", "6QvR-o1Uv2s"),
    ],
  },
  mothbeans: {
    name: "Moth Beans",
    image: cropThumbnail("YnpQUW2foMY"),
    videos: [
      cropVideo("Moth Bean Farming Guide", "YnpQUW2foMY"),
      cropVideo("Moth Bean Cultivation (Hindi)", "3f7nWQvcNqU"),
    ],
  },
  mungbean: {
    name: "Mung Bean",
    image: cropThumbnail("W1hUVi_4U4I"),
    videos: [
      cropVideo("Mung Bean Crop Growing Guide", "W1hUVi_4U4I"),
      cropVideo("Mung Bean Growth", "ETHmHx6ro_Q"),
    ],
  },
  blackgram: {
    name: "Black Gram",
    image: cropThumbnail("n8MQjSdSbP4"),
    videos: [
      cropVideo("Black Gram Harvesting", "n8MQjSdSbP4"),
      cropVideo("Black Gram Farming (Telugu)", "PTxwE3D0rUo"),
    ],
  },
  lentil: {
    name: "Lentil",
    image: cropThumbnail("A_3iXA9OMFE"),
    videos: [
      cropVideo("Lentil Harvesting and Threshing", "A_3iXA9OMFE"),
      cropVideo("How to Grow Lentils", "lTDpT4zIJSM"),
    ],
  },
  pomegranate: {
    name: "Pomegranate",
    image: cropThumbnail("kGQJGOldifM"),
    videos: [
      cropVideo("Pomegranate Seedling Growing", "kGQJGOldifM"),
      cropVideo("How to Grow Pomegranates", "XWi7CccYs3o"),
    ],
  },
  banana: {
    name: "Banana",
    image: cropThumbnail("l8-dStZXFFY"),
    videos: [
      cropVideo("Banana Farming: Soil and Planting", "l8-dStZXFFY"),
      cropVideo("Banana Planting Techniques", "k9R0USMgH9U"),
    ],
  },
  mango: {
    name: "Mango",
    image: cropThumbnail("ij76JqXsZVo"),
    videos: [
      cropVideo("Growing a Mango Tree", "ij76JqXsZVo"),
      cropVideo("Growing a Mango Farm", "7cEStg9OA2Q"),
      cropVideo("Mango Farming", "YmkY8rrFT9o"),
    ],
  },
  grapes: {
    name: "Grapes",
    image: cropThumbnail("71s88Zv46L4"),
    videos: [
      cropVideo("Grape Farming (Telugu)", "71s88Zv46L4"),
      cropVideo("Growing Grapes from Cuttings", "D2VGX3QHu6M"),
    ],
  },
  watermelon: {
    name: "Watermelon",
    image: cropThumbnail("YbCxVzvgMQs"),
    videos: [
      cropVideo("Watermelon Farming Guide", "YbCxVzvgMQs"),
      cropVideo("Growing Sweet Watermelons", "KadFpRgjzaE"),
    ],
  },
  muskmelon: {
    name: "Muskmelon",
    image: cropThumbnail("7Uz50FE-9LY"),
    videos: [
      cropVideo("Muskmelon Cultivation", "dn4h9IDUuIQ"),
      cropVideo("Muskmelon Farming", "7Uz50FE-9LY"),
    ],
  },
  apple: {
    name: "Apple",
    image: cropThumbnail("HHaE00232pg"),
    videos: [
      cropVideo("Apple Cultivation (Telugu)", "HHaE00232pg"),
      cropVideo("Growing an Apple Plant", "lYvGEJDys_8"),
      cropVideo("How to Grow an Apple Tree", "5WNZJ8bMUcQ"),
    ],
  },
  orange: {
    name: "Orange",
    image: cropThumbnail("GzTMijipb_A"),
    videos: [
      cropVideo("Orange Farming", "GzTMijipb_A"),
      cropVideo("Growing an Orange Tree", "OrHTF62pv3g"),
    ],
  },
  papaya: {
    name: "Papaya",
    image: cropThumbnail("DO4MRbHitI8"),
    videos: [
      cropVideo("Papaya Cultivation Tips", "DO4MRbHitI8"),
      cropVideo("Papaya Farming Guide", "K17LNIJEfR0"),
      cropVideo("Papaya Growing Method", "F-YQ_f7fiN0"),
    ],
  },
  coconut: {
    name: "Coconut",
    image: cropThumbnail("w8XaMYX8iOk"),
    videos: [
      cropVideo("Coconut Farming and Care", "w8XaMYX8iOk"),
      cropVideo("Coconut Farming for Higher Yield", "J1sb-4gWZOY"),
    ],
  },
  jute: {
    name: "Jute",
    image: cropThumbnail("hdwjEH6e4ow"),
    videos: [
      cropVideo("Jute Cultivation Process", "hdwjEH6e4ow"),
      cropVideo("Jute Farming in India", "RHXjCBjvYlY"),
      cropVideo("Jute Growing Guide", "VySft7vX1J8"),
    ],
  },
  coffee: {
    name: "Coffee",
    image: cropThumbnail("nAM6nitMU2U"),
    videos: [
      cropVideo("Coffee Farming Guide", "nAM6nitMU2U"),
      cropVideo("Coffee Bean Harvesting", "oJURzfqcv08"),
    ],
  },
  default: {
    name: null,
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85",
    description:
      "Follow local soil-test recommendations and crop-specific extension guidance for best results.",
    fertilizers: ["Use a balanced fertilizer based on soil test", "Apply nitrogen in split doses", "Use micronutrients only if deficient"],
    organic: ["Compost", "Well-rotted farmyard manure", "Neem cake or green manure"],
    fertilizerImages: [
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=700&q=85",
    ],
    organicImages: [
      "https://images.unsplash.com/photo-1599909533730-f3a1f5c7e7e9?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1523345865757-7b6b9ec00a43?auto=format&fit=crop&w=700&q=85",
    ],
  },
};
