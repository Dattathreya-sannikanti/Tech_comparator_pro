// ---------------------------------------------------------------------------
// TEXTBOOK TIP: CENTRALIZED DATA STORE
// We are moving all our hardware data here so it can be shared across multiple pages 
// (like the Library and the Sandbox) without writing the exact same code twice!
// ---------------------------------------------------------------------------

export const processors = [
  { "image": "https://i.pinimg.com/1200x/dd/fa/97/ddfa97584626e5e3eaa4e2224ef42c9b.jpg", "id": "snapdragon-8-elite-gen-5", "name": "Snapdragon 8 Elite Gen 5", "brand": "Qualcomm", "architecture": "3nm TSMC (3rd Gen Oryon)", "whyItWins": "Custom 3rd-Gen Oryon cores deliver a 20% CPU speed increase.", "gpu": "Adreno High Performance Memory (HPM)", "npuTops": 90, "price": 16000 },
  { "image": "https://i.pinimg.com/736x/bd/77/08/bd770882a30cfecca0fe0205d5f0e086.jpg", "id": "snapdragon-8s-gen-4", "name": "Snapdragon 8s Gen 4", "brand": "Qualcomm", "architecture": "3nm TSMC (Kryo)", "whyItWins": "Dominates the premium mid-tier.", "gpu": "Adreno 820", "npuTops": 55, "price": 11000 },
  { "image": "https://i.pinimg.com/736x/0c/e3/9d/0ce39d069166fcd3004100c6800eb749.jpg", "id": "snapdragon-8s-gen-3", "name": "Snapdragon 8s Gen 3", "brand": "Qualcomm", "architecture": "4nm TSMC", "whyItWins": "Generative AI and photography capabilities.", "gpu": "Adreno 735", "npuTops": 45, "price": 8500 },
  { "image": "https://i.pinimg.com/736x/fd/13/45/fd1345a781ab3915823f6c3b6aab3039.jpg", "id": "snapdragon-8-gen-3", "name": "Snapdragon 8 Gen 3", "brand": "Qualcomm", "architecture": "4nm TSMC", "whyItWins": "A legendary former flagship chip.", "gpu": "Adreno 750", "npuTops": 75, "price": 10000 },
  { "image": "https://i.pinimg.com/736x/cd/0f/ec/cd0fec9cd6da3a2df42beb2f1f072ba4.jpg", "id": "apple-a19-pro", "name": "Apple A19 Pro", "brand": "Apple", "architecture": "3nm TSMC N3P (6-Core CPU)", "whyItWins": "Unmatched single-core performance.", "gpu": "Apple 6-Core GPU", "npuTops": 45, "price": 18000 },
  { "image": "https://i.pinimg.com/1200x/f0/c5/c1/f0c5c1325586a12e3609504f1a56e168.jpg", "id": "apple-a18", "name": "Apple A18", "brand": "Apple", "architecture": "3nm TSMC N3E", "whyItWins": "Stellar power-to-performance ratio.", "gpu": "Apple 5-Core GPU", "npuTops": 35, "price": 13000 },
  {
    "image": "https://i.pinimg.com/1200x/f4/a2/44/f4a244f91604ef4bb07febfcb9cce1fd.jpg",
    "id": "samsung-exynos-2400e",
    "name": "Exynos 2400e",
    "brand": "Samsung",
    "architecture": "4nm LPP+",
    "whyItWins": "Efficient flagship performance with AMD RDNA 3 hardware ray tracing and enhanced on-device AI capabilities.",
    "gpu": "Samsung Xclipse 940",
    "npuTops": 44,
    "price": 12000
  },
  {
    "image": "https://i.pinimg.com/1200x/74/7c/41/747c414a2d472cfed2dc925f9b9d8792.jpg",
    "id": "snapdragon-7s-gen-2",
    "name": "Snapdragon 7s Gen 2",
    "brand": "Qualcomm",
    "architecture": "4nm Samsung",
    "whyItWins": "Reliable everyday performance suitable for multitask-heavy workflows with strong thermal control.",
    "gpu": "Adreno 710",
    "npuTops": 30,
    "price": 8000
  },
  {
    "image": "https://i.pinimg.com/736x/b6/63/3a/b6633a722c67e00bbc77baf792a15e14.jpg",
    "id": "mediatek-dimensity-7300",
    "name": "Dimensity 7300",
    "brand": "MediaTek",
    "architecture": "4nm TSMC",
    "whyItWins": "Best-in-class power efficiency and a 2X AI performance upgrade for extended daily use.",
    "gpu": "Mali-G615 MC2",
    "npuTops": 24,
    "price": 6500
  },
  { "image": "https://i.pinimg.com/736x/6c/eb/21/6ceb21514f51e13de6c8a8e6008d4e99.jpg", "id": "mediatek-dimensity-9500", "name": "MediaTek Dimensity 9500", "brand": "MediaTek", "architecture": "3nm TSMC (Cortex-X925)", "whyItWins": "Exceptional multi-core processing.", "gpu": "Immortalis-G925", "npuTops": 85, "price": 15000 },
  { "image": "https://i.pinimg.com/736x/3a/28/44/3a2844097c85e152730f55fdcf7384ed.jpg", "id": "mediatek-dimensity-9400", "name": "MediaTek Dimensity 9400", "brand": "MediaTek", "architecture": "3nm TSMC", "whyItWins": "Unrivaled premium-midrange multi-core speed.", "gpu": "Immortalis-G920", "npuTops": 70, "price": 12000 },
  { "image": "https://i.pinimg.com/1200x/4e/a4/8d/4ea48d971956115a7593225c03ac13f3.jpg", "id": "google-tensor-g5", "name": "Google Tensor G5", "brand": "Google", "architecture": "3nm TSMC (Cortex-X4)", "whyItWins": "First fully custom TSMC silicon.", "gpu": "IMG DXT", "npuTops": 100, "price": 14000 },
  { "image": "https://i.pinimg.com/236x/68/1c/81/681c81838f4faba5df47e19b91e9ef38.jpg", "id": "snapdragon-7-plus-gen-3", "name": "Snapdragon 7+ Gen 3", "brand": "Qualcomm", "architecture": "4nm TSMC", "whyItWins": "Offers 8-series architecture in the 7-series tier.", "gpu": "Adreno 732", "npuTops": 40, "price": 7000 },
  { "image": "https://i.pinimg.com/1200x/10/83/29/10832924e5b6de616df621e4fa8afb40.jpg", "id": "mediatek-dimensity-6300", "name": "MediaTek Dimensity 6300", "brand": "MediaTek", "architecture": "6nm TSMC", "whyItWins": "A fantastic entry-level 5G enabler.", "gpu": "Mali-G57 MC2", "npuTops": 10, "price": 3000 }
];

export const mobileDisplays = [
  { "id": "display-ltpo-super-retina-6.9", "panel_type": "LTPO Super Retina XDR OLED", "size_inches": 6.9, "refresh_rate_hz": 120, "resolution_class": "FHD+ ProMotion", "features": ["Always-On Display", "Ceramic Shield 3", "2000 nits HBM"], "price": 12000 },
  { "id": "display-ltpo-amoled-2k-boe", "panel_type": "LTPO AMOLED (BOE X2)", "size_inches": 6.82, "refresh_rate_hz": 120, "resolution_class": "2K", "features": ["4500 nits Peak", "Dolby Vision"], "price": 10000 },
  { "id": "display-dynamic-amoled-2x-6.9", "panel_type": "Dynamic LTPO AMOLED 2X", "size_inches": 6.9, "refresh_rate_hz": 120, "resolution_class": "QHD+", "features": ["Gorilla Armor", "2600 nits Peak"], "price": 11000 },
  { "id": "display-fluid-amoled-1.5k", "panel_type": "Fluid AMOLED", "size_inches": 6.74, "refresh_rate_hz": 120, "resolution_class": "1.5K", "features": ["sRGB Support", "HDR10+"], "price": 6000 },
  {
    "id": "display-dynamic-amoled-2x-6.7-s24fe",
    "panel_type": "Dynamic AMOLED 2X",
    "size_inches": 6.7,
    "refresh_rate_hz": 120,
    "resolution_class": "FHD+",
    "features": [
      "1900 nits Peak Brightness",
      "Corning Gorilla Glass Victus+",
      "HDR10+"
    ],
    "price": 12500
  },
  {
    "id": "display-poled-curved-6.67-edge50",
    "panel_type": "pOLED (Curved)",
    "size_inches": 6.67,
    "refresh_rate_hz": 144,
    "resolution_class": "FHD+",
    "features": [
      "1600 nits Peak Brightness",
      "Corning Gorilla Glass 5",
      "100% DCI-P3"
    ],
    "price": 3990
  },
  {
    "id": "display-ips-lcd-6.72-z10x",
    "panel_type": "IPS LCD",
    "size_inches": 6.72,
    "refresh_rate_hz": 120,
    "resolution_class": "FHD+",
    "features": [
      "1050 nits Peak Brightness",
      "TÜV Rheinland Eye Protection",
      "Wet-Hand Touch"
    ],
    "price": 2500
  },
  { "id": "display-budget-ips-lcd-90hz", "panel_type": "IPS LCD", "size_inches": 6.88, "refresh_rate_hz": 90, "resolution_class": "HD+", "features": ["TÜV Rheinland Low Blue Light"], "price": 2000 }
];

export const cameraSensor = [
  { "id": "sensor-samsung-hp9-200mp", "sensor_name": "Samsung ISOCELL HP9", "brand": "Samsung", "megapixels": 200, "sensor_size": "1/1.4-inch", "type": "Main / Periscope", "key_features": ["Tetra2pixel Technology", "4x In-sensor Zoom"], "price": 8000 },
  { "id": "sensor-sony-lyt900-1inch", "sensor_name": "Sony LYT-900 (1-inch Type)", "brand": "Sony", "megapixels": 50, "sensor_size": "1.0-inch", "type": "Main (Flagship)", "key_features": ["Stacked CMOS", "8K Video"], "price": 9500 },
  { "id": "sensor-apple-custom-48mp", "sensor_name": "Apple Custom 48MP Sensor", "brand": "Apple", "megapixels": 48, "sensor_size": "1/1.28-inch", "type": "Main", "key_features": ["Second-gen Sensor-shift OIS"], "price": 7500 },
  { "id": "sensor-sony-lyt700-midrange", "sensor_name": "Sony LYT-700", "brand": "Sony", "megapixels": 50, "sensor_size": "1/1.56-inch", "type": "Main (Midrange)", "key_features": ["All-pixel Omni-directional PDAF"], "price": 4000 },
  {
    "id": "sensor-samsung-gn3-50mp",
    "sensor_name": "Samsung ISOCELL GN3",
    "brand": "Samsung",
    "megapixels": 50,
    "sensor_size": "1/1.57-inch",
    "type": "Main (Galaxy S24 FE)",
    "key_features": [
      "Dual Pixel PDAF",
      "Smart-ISO Pro",
      "Optical Image Stabilization (OIS)"
    ],
    "price": 3500
  },
  {
    "id": "sensor-sony-lyt700c-50mp",
    "sensor_name": "Sony LYTIA LYT-700C",
    "brand": "Sony",
    "megapixels": 50,
    "sensor_size": "1/1.56-inch",
    "type": "Main (Motorola Edge 50 Fusion)",
    "key_features": [
      "Ultra Pixel Technology (2.0µm binning)",
      "All-Pixel Omni-directional PDAF",
      "Excellent Low-light Noise Reduction"
    ],
    "price": 3200
  },
  { "id": "sensor-samsung-jn1-budget", "sensor_name": "Samsung ISOCELL JN1", "brand": "Samsung", "megapixels": 50, "sensor_size": "1/2.76-inch", "type": "Main (Budget)", "key_features": ["ISOCELL 2.0", "Compact size"], "price": 1500 }
];

export const ramTechnologies = [
  { "id": "ram-lpddr5t-ultra", "generation": "LPDDR5T / 5x Ultra", "max_speed_mbps": 9600, "description": "Bleeding-edge 'Turbo' variant.", "target_segment": "Ultra-Flagships (₹80,000+)", "price_per_gb": 1000 },
  { "id": "ram-lpddr5x", "generation": "LPDDR5x", "max_speed_mbps": 8533, "description": "Current mainstream flagship standard.", "target_segment": "Premium (₹30,000 - ₹80,000)", "price_per_gb": 600 },
  { "id": "ram-lpddr5", "generation": "LPDDR5", "max_speed_mbps": 6400, "description": "Baseline for smooth multitasking today.", "target_segment": "Mid-range (₹15,000 - ₹30,000)", "price_per_gb": 400 },
  { "id": "ram-lpddr4x", "generation": "LPDDR4x", "max_speed_mbps": 4266, "description": "Slower and consumes more power.", "target_segment": "Budget phones (Under ₹15,000)", "price_per_gb": 200 }
];

export const storageStandards = [
  { "id": "ufs-5-0", "version": "UFS 5.0", "max_read_speed_mbps": 8000, "description": "Next-generation standard designed for Agentic AI.", "target_segment": "Future Ultra-Flagships", "price_per_128gb": 4000 },
  { "id": "ufs-4-0", "version": "UFS 4.0", "max_read_speed_mbps": 4200, "description": "Essential for modern flagships to quickly load massive AI models.", "target_segment": "Premium & Flagship phones", "price_per_128gb": 2500 },
  { "id": "ufs-3-1", "version": "UFS 3.1", "max_read_speed_mbps": 2100, "description": "Handles 4K video recording with ease.", "target_segment": "Budget to Mid-range phones", "price_per_128gb": 1200 },
  { "id": "ufs-2-2", "version": "UFS 2.2", "max_read_speed_mbps": 1000, "description": "Good enough for basic apps and 1080p video.", "target_segment": "Entry-level Budget phones", "price_per_128gb": 600 }
];

export const ipRatings = [
  { "id": "ip-69", "rating": "IP69", "dust_resistance": "Dust Tight", "water_resistance": "High-Pressure Jets", "practical_meaning": "Ultimate rugged standard.", "price": 3000 },
  { "id": "ip-68", "rating": "IP68", "dust_resistance": "Dust Tight", "water_resistance": "Continuous Immersion", "practical_meaning": "The flagship standard.", "price": 2000 },
  { "id": "ip-65", "rating": "IP65", "dust_resistance": "Dust Tight", "water_resistance": "Water Jets", "practical_meaning": "Can survive a low-pressure stream.", "price": 1000 },
  { "id": "ip-54", "rating": "IP54", "dust_resistance": "Dust Protected", "water_resistance": "Splash Resistant", "practical_meaning": "Using it in a light drizzle is fine.", "price": 500 }
];

export const batteryTechnologies = [
  { "id": "solid-state", "name": "Solid-State", "density": "Ultra High", "charging_speed": "Instantaneous", "description": "The future of batteries.", "price_per_1000mah": 1200 },
  { "id": "silicon-carbon", "name": "Silicon-Carbon (Si/C)", "density": "Extremely High", "charging_speed": "Very Fast", "description": "Replaces graphite with silicon.", "price_per_1000mah": 800 },
  { "id": "li-po", "name": "Lithium-Polymer (Li-Po)", "density": "Moderate-High", "charging_speed": "Fast", "description": "Handles extreme fast-charging (100W+) better.", "price_per_1000mah": 500 },
  { "id": "li-ion", "name": "Lithium-Ion (Li-ion)", "density": "Moderate", "charging_speed": "Standard", "description": "The standard battery type.", "price_per_1000mah": 300 }
];
